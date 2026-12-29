import { CaseHero, CaseSection, Facts, MoreCases } from "@/components/CaseStudy";
import { AccountMapper, MigrationBoard } from "@/components/SageDemo";
import { mapping } from "@/data/sage";

export const metadata = {
  title: "Sage 300 to Business Central migration",
  description:
    "An end-to-end migration of 15 entities from Sage 300 to Dynamics 365 Business Central: extraction, mapping, cleansing, loading and reconciliation.",
};

export default function SagePage() {
  return (
    <>
      <CaseHero
        title="Sage 300 to Business Central, 15 entities"
        lead="An end-to-end ERP migration: 15 entities moved off Sage 300 and onto Dynamics 365 Business Central."
      >
        <p>
          I handled it from extraction and mapping through loading, validation and reconciliation at
          cutover. The project ran in 2025 and took about six months.
        </p>
      </CaseHero>

      <CaseSection
        id="demo" raised title="Seven steps, repeated 15 times"
        text="One entity is a project. Fifteen need a method. Every entity goes through the same steps and has to pass the same checks."
      >
        <MigrationBoard />
      </CaseSection>

      <CaseSection
        title="One account number becomes three answers"
        text="Sage 300 packs department and location into the account number. Business Central keeps the account short and puts the rest in dimensions. Try it with sample codes."
      >
        <AccountMapper />
      </CaseSection>

      <CaseSection
        raised title="What moves, and where it lands"
        text="The two systems organize the same business differently, so the mapping is agreed before any data is loaded."
      >
        <table className="map-table">
          <thead><tr><th scope="col">In Sage 300</th><th scope="col">In Business Central</th></tr></thead>
          <tbody>
            {mapping.map(([from, to]) => <tr key={from}><td>{from}</td><td>{to}</td></tr>)}
          </tbody>
        </table>
      </CaseSection>

      <CaseSection title="What makes 15 entities different">
        <Facts items={[
          ["The start is the hard part", "The early entities raise most of the questions. Settling the mapping rules there makes every later one more predictable."],
          ["One set of rules", "Shared templates keep accounts, dimensions and posting groups consistent, so entities can be compared after go-live."],
          ["Loads you can repeat", "Trial loads into a test company come first. By cutover, the same packages have already been run and corrected."],
          ["Finance decides when it’s done", "An entity is finished when finance has compared both systems and agreed the opening position."],
          ["People move too", "Users see their own data early, get trained on it, and know who to ask in the first weeks."],
          ["Support after cutover", "Questions after go-live are part of the migration, not a separate project."],
        ]} />
      </CaseSection>
      <MoreCases current="sage" />
    </>
  );
}
