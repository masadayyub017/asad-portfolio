// A small MT940 reader driven by a format setup, the same idea as the
// connector: banks differ in setup rows, never in code.
// Positions are 1-based and count from the first character after the tag.

const FILE_A = `:20:STMT0001
:25:000011112222
:28C:00001/001
:60F:C261130MYR10000,00
:61:261201C4250,00NTRF
:86:INV-1042/Northgate Trading/Invoice payment
:61:261202D1180,50NTRF
:86:PO-2207/Selat Supplies/Vendor payment
:61:261203C760,25NTRF
:86:INV-1047/Harbour Foods/Invoice payment
:61:261203D95,00NCHG
:86:FEE-12/Bank charges/December
:62F:C261203MYR13734,75`;

const FILE_B = `:20:B-STATEMENT
:25:999988887777
:28C:00412/001
:60F:C261130EUR5200,00
:61:2612011201C1840,00NTRF
:86:RE-7781   Adler Machines      Invoice
:61:2612021202D612,40NTRF
:86:BE-3310   Lindner Parts       Order
:61:2612021202D35,00NCHG
:86:GEB-120   Account fee         Monthly
:61:2612031203C2300,75NTRF
:86:RE-7790   Van Dijk Projects   Invoice
:62F:C261203EUR8693,35`;

export const FIELDS = [
  { id: "date", label: "Transaction Date" },
  { id: "documentNo", label: "Document No." },
  { id: "description", label: "Description" },
  { id: "sign", label: "Debit/Credit" },
  { id: "amount", label: "Statement Amount" },
];

export const BANKS = {
  a: {
    label: "Bank A",
    file: FILE_A,
    setup: {
      date: { tag: "61", mode: "fixed", start: 1, length: 6 },
      documentNo: { tag: "86", mode: "split", separator: "/", parts: "1" },
      description: { tag: "86", mode: "split", separator: "/", parts: "2,3" },
      sign: { tag: "61", mode: "fixed", start: 7, length: 1 },
      amount: { tag: "61", mode: "until", start: 8, end: "N" },
    },
  },
  b: {
    label: "Bank B",
    file: FILE_B,
    setup: {
      date: { tag: "61", mode: "fixed", start: 1, length: 6 },
      documentNo: { tag: "86", mode: "fixed", start: 1, length: 10 },
      description: { tag: "86", mode: "fixed", start: 11, length: 20 },
      sign: { tag: "61", mode: "fixed", start: 11, length: 1 },
      amount: { tag: "61", mode: "until", start: 12, end: "N" },
    },
  },
};

export function tokenize(file) {
  return file.split("\n").map((raw) => {
    const match = raw.match(/^:(\w+):(.*)$/);
    return { raw, tag: match[1], prefix: match[1].length + 2, body: match[2] };
  });
}

// Returns the text a rule selects and where it sits in the tag's body.
export function applyRule(rule, body) {
  if (rule.mode === "fixed" || rule.mode === "until") {
    const from = rule.start - 1;
    if (!(from >= 0)) return { text: "", ranges: [] };
    let to = from + (rule.length || 0);
    if (rule.mode === "until") {
      const found = rule.end ? body.indexOf(rule.end, from) : -1;
      to = found === -1 ? body.length : found;
    }
    to = Math.min(to, body.length);
    return to > from
      ? { text: body.slice(from, to).trim(), ranges: [[from, to]] }
      : { text: "", ranges: [] };
  }

  const wanted = rule.parts.split(",").map(Number).filter((n) => n > 0);
  const pieces = [];
  let position = 0;
  const chunks = rule.separator ? body.split(rule.separator) : [body];
  for (const chunk of chunks) {
    pieces.push({ text: chunk.trim(), range: [position, position + chunk.length] });
    position += chunk.length + rule.separator.length;
  }
  const chosen = wanted.map((n) => pieces[n - 1]).filter(Boolean);
  return {
    text: chosen.map((p) => p.text).join(", "),
    ranges: chosen.map((p) => p.range),
  };
}

export function parseAmount(text) {
  // Work in cents so totals compare exactly.
  if (!/^\d+,\d{0,2}$/.test(text)) return null;
  const [whole, cents] = text.split(",");
  return Number(whole) * 100 + Number(cents.padEnd(2, "0"));
}

function parseDate(text) {
  if (!/^\d{6}$/.test(text)) return null;
  const iso = `20${text.slice(0, 2)}-${text.slice(2, 4)}-${text.slice(4, 6)}`;
  const date = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(iso) ? iso : null;
}

function parseBalance(body) {
  const [, sign, , currency, amount] = body.match(/^([CD])(\d{6})([A-Z]{3})(.+)$/);
  return { currency, amount: parseAmount(amount) * (sign === "D" ? -1 : 1) };
}

export function readStatement(file, setup) {
  const lines = tokenize(file);
  const highlights = lines.map(() => []);
  const entries = [];

  lines.forEach((line, index) => {
    if (line.tag !== "61") return;
    const source = { 61: index, 86: index + 1 };
    const text = {};
    for (const { id } of FIELDS) {
      const at = source[setup[id].tag];
      const result = applyRule(setup[id], lines[at].body);
      text[id] = result.text;
      for (const [from, to] of result.ranges) {
        highlights[at].push({
          field: id,
          from: from + lines[at].prefix,
          to: to + lines[at].prefix,
        });
      }
    }
    const amount = parseAmount(text.amount);
    const sign = { C: 1, D: -1 }[text.sign];
    entries.push({
      date: parseDate(text.date),
      documentNo: text.documentNo || null,
      description: text.description || null,
      sign: sign ? text.sign : null,
      amount: amount === null || !sign ? null : amount * sign,
    });
  });

  const opening = parseBalance(lines.find((l) => l.tag === "60F").body);
  const closing = parseBalance(lines.find((l) => l.tag === "62F").body);
  const total = entries.reduce((sum, e) => sum + (e.amount ?? 0), 0);
  return {
    lines,
    highlights,
    entries,
    currency: opening.currency,
    opening: opening.amount,
    closing: closing.amount,
    total,
    difference: closing.amount - opening.amount - total,
    errors: entries.filter((e) => Object.values(e).includes(null)).length,
  };
}

export const money = (cents) =>
  (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
