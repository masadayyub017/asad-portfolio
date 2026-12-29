export const ENTITIES = 15;

export const stages = [
  {
    name: "Scope",
    functional: "Agree with each entity what moves, what stays behind and who signs it off.",
    technical: "List the Sage 300 companies, their modules and the data each one holds.",
    proof: "A signed scope per entity",
  },
  {
    name: "Extract",
    functional: "Take the data out of Sage 300 without interrupting daily work.",
    technical: "Pull master data, balances and open documents with SQL and Excel.",
    proof: "Record counts match the source",
  },
  {
    name: "Map",
    functional: "Decide where every account, customer, vendor and item belongs in Business Central.",
    technical: "Translate Sage 300 structures into G/L accounts, dimensions and posting groups.",
    proof: "No value left unmapped",
  },
  {
    name: "Cleanse",
    functional: "Business owners settle duplicates, inactive records and missing details.",
    technical: "Transform the extracts and fix formats, lengths and codes before loading.",
    proof: "Clean files, approved by their owners",
  },
  {
    name: "Load",
    functional: "Users see their own data in a test company before anything is final.",
    technical: "Import with configuration packages and RapidStart, masters first and then balances.",
    proof: "Packages applied without errors",
  },
  {
    name: "Validate",
    functional: "Key users run real tasks on migrated data and report what looks wrong.",
    technical: "Compare source and target, correct the mapping and load again.",
    proof: "User acceptance per entity",
  },
  {
    name: "Reconcile",
    functional: "Finance compares both systems at cutover and signs off the opening position.",
    technical: "Match the trial balance, receivables, payables and bank, to the last cent.",
    proof: "A difference of 0.00",
  },
];

export const mapping = [
  ["A company in Sage 300", "A company in Business Central"],
  ["Segmented account number", "G/L account plus dimensions"],
  ["Customers and vendors", "Customer and vendor cards with posting groups"],
  ["Open receivables and payables", "Opening customer and vendor ledger entries"],
  ["Items and stock on hand", "Items, units of measure and opening item entries"],
  ["Bank accounts", "Bank account cards with opening balances"],
  ["Trial balance", "Opening general ledger entries"],
];

// Segment order for the account mapper. Sample codes, not client data.
export const segments = {
  department: { 10: "SALES", 20: "OPS", 30: "ADMIN" },
  location: { 100: "NORTH", 200: "SOUTH", 300: "EXPORT" },
};
