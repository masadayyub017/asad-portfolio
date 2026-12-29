import { CaseHero, CaseSection, Facts, Flow, MoreCases } from "@/components/CaseStudy";
import StatementDemo from "@/components/StatementDemo";
import { profile } from "@/data/profile";

export const metadata = {
  title: "MT940 Bank Statement Connector",
  description:
    "A Business Central extension on Microsoft AppSource that imports MT940 bank statements and maps them for reconciliation.",
};

// Each sample is [text, highlighted?] runs. Sample data is made up.
const rules = [
  {
    title: "Tag and position rules",
    text: "Point a field at a tag and a character position.",
    sample: [[":61:"], ["261201", true], ["C4250,00NTRF"]],
    result: "Transaction Date: 2026-12-01",
  },
  {
    title: "Fixed and variable-length fields",
    text: "Read a set number of characters, or read until the value ends.",
    sample: [[":61:261201C"], ["4250,00", true], ["NTRF"]],
    result: "Statement Amount: 4,250.00",
  },
  {
    title: "Field splitting",
    text: "Break one tag into several Business Central fields.",
    sample: [[":86:"], ["INV-1042", true], ["/Northgate Trading/Invoice payment"]],
    result: "Document No.: INV-1042",
  },
  {
    title: "Multiple-to-one mapping",
    text: "Join several pieces of bank text into a single field.",
    sample: [[":86:INV-1042/"], ["Northgate Trading", true], ["/"], ["Invoice payment", true]],
    result: "Description: Northgate Trading, Invoice payment",
  },
  {
    title: "Debit and credit",
    text: "Tell the setup where the bank puts its sign.",
    sample: [[":61:261202"], ["D", true], ["1180,50NTRF"]],
    result: "Statement Amount: -1,180.50",
  },
];

export default function Mt940Page() {
  return (
    <>
      <CaseHero
        title="MT940 Bank Statement Connector"
        lead="A Business Central extension that turns a bank’s statement file into lines you can reconcile. Published on Microsoft AppSource."
        actions={profile.appSourceUrl && (
          <a className="button secondary" href={profile.appSourceUrl} target="_blank" rel="noreferrer">View on AppSource</a>
        )}
      >
        <p>
          Built for a client in Malaysia, with support for all Public Bank formats. I developed it
          and delivered the QA, user guide, demo, versioned releases and support.
        </p>
      </CaseHero>

      <CaseSection
        raised title="One standard, many dialects"
        text="MT940 defines the tags in a statement, but banks fill them in differently. Writing code for each bank means a new release for each bank. So the connector is bank-agnostic: a new layout is a new set of setup rows."
      >
        <Flow mark={2} steps={[
          ["MT940 file", "The statement as the bank exports it"],
          ["Staging tables", "Imported lines land here first"],
          ["Format Setup", "Rules decide which text becomes which field"],
          ["Reconciliation", "Bank Account Reconciliation or Payment Reconciliation Journal"],
        ]} />
      </CaseSection>

      <CaseSection
        id="demo" title="Try the format setup"
        text="A small working model with made-up statements. Change a value and watch the lines reconcile, or stop reconciling."
      >
        <StatementDemo />
      </CaseSection>

      <CaseSection
        raised title="What Format Setup can express"
        text="The highlighted text is what each rule picks up. The samples are illustrative."
      >
        <ul className="rules">
          {rules.map((rule) => (
            <li key={rule.title}>
              <div>
                <h3>{rule.title}</h3>
                <p>{rule.text}</p>
              </div>
              <div className="rule-sample">
                <code>
                  {rule.sample.map(([text, on], i) =>
                    on ? <mark key={i}>{text}</mark> : <span key={i}>{text}</span>,
                  )}
                </code>
                <p>{rule.result}</p>
              </div>
            </li>
          ))}
        </ul>
      </CaseSection>

      <CaseSection title="Built for real statement files">
        <Facts items={[
          ["Multi-statement files", "One file can carry several statements, and the import handles them together."],
          ["Multi-currency", "Statements in different currencies are supported."],
          ["Repeat imports", "Importing again is handled, using temporary tables during processing."],
        ]} />
      </CaseSection>
      <MoreCases current="mt940" />
    </>
  );
}
