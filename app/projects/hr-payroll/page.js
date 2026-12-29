import { CaseHero, CaseSection, Facts, Flow, MoreCases } from "@/components/CaseStudy";
import PayrollDemo from "@/components/PayrollDemo";

export const metadata = {
  title: "360 HR & Payroll for Business Central",
  description:
    "A full HR and payroll extension inside Dynamics 365 Business Central, with attendance, leave, loans, GOSI, end-of-service benefits and ledger posting.",
};

const roles = [
  {
    name: "HR Admin",
    text: "Sets the rules and looks after people.",
    items: ["Employee records, groups and departments", "Work hours and weekends", "Leave types, policies and balances", "Approving leave, loan and document requests"],
  },
  {
    name: "Payroll Processor",
    text: "Runs pay from setup to bank file.",
    items: ["Pay codes, salary templates and tax slabs", "GOSI and end-of-service setup", "Earning statements and variable pay", "Loans, batch posting and payment"],
  },
  {
    name: "Employee",
    text: "Serves themselves, without an HR ticket.",
    items: ["Leave requests with a live balance", "Early return from leave", "Loan and document requests", "Own details and attendance history"],
  },
];

export default function HrPage() {
  return (
    <>
      <CaseHero
        title="360 HR & Payroll"
        lead="A complete HR and payroll product inside Business Central, with regional rules for Saudi Arabia. No second system, and no export to finance."
      >
        <p>
          I developed this extension at Dynamics 360. It covers employees, attendance, leave, loans,
          social insurance (GOSI), end-of-service benefits and payment, and it posts straight to the
          general ledger.
        </p>
      </CaseHero>

      <CaseSection
        raised title="The pay cycle, start to finish"
        text="Every step happens in Business Central, so payroll and finance look at the same numbers."
      >
        <Flow mark={2} steps={[
          ["Templates", "Permanent, contract or part-time staff"],
          ["Calendars", "Hourly, daily, weekly or monthly periods"],
          ["Earning statements", "Pay, allowances and deductions"],
          ["Post", "Salaries booked as liabilities"],
          ["Pay", "Bank file and payment journal"],
        ]} />
      </CaseSection>

      <CaseSection
        id="demo" title="From attendance to ledger entries"
        text="A small model of the real rules, with a made-up employee and a sample GOSI rate. Turn on the separate absence entry to see the same pay, shown another way."
      >
        <PayrollDemo />
      </CaseSection>

      <CaseSection
        raised title="Three people, three Role Centers"
        text="Each role opens to its own work, and permissions keep the rest out of reach."
      >
        <div className="roles">
          {roles.map((r) => (
            <article key={r.name}>
              <h3>{r.name}</h3>
              <p>{r.text}</p>
              <ul>{r.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </CaseSection>

      <CaseSection title="Payroll is all exceptions" text="Normal months are easy. The product earns its place on the others.">
        <Facts items={[
          ["Pay codes decide", "Each code says whether it adds or subtracts, which G/L account it uses, and whether it counts for tax, GOSI, end of service or overtime."],
          ["Loans that change", "Partial, extra and missed payments update the installment plan instead of breaking it."],
          ["End of service", "Resignation and termination use their own gratuity rates, with provision and earning accounts kept apart."],
          ["Back early from leave", "One approved request corrects the attendance register, the leave register and the balance."],
          ["Bonuses in bulk", "Variable pay comes in from Excel, applies to everyone in one action, and can be reversed."],
          ["Salaries stay private", "Entries can be shown and posted as a summary, so the person posting doesn’t see who earns what."],
        ]} />
        <p className="note">360 HR & Payroll is a product of Dynamics 360 (Private) Limited.</p>
      </CaseSection>
      <MoreCases current="hr" />
    </>
  );
}
