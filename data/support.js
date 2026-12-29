// Typical Business Central issues and how they get solved. General examples,
// not client tickets.
export const promises = {
  functional: [
    "Answering how-to questions from finance, sales, purchasing and warehouse users",
    "Correcting setup, posting groups, dimensions and approval workflows",
    "Helping with period close and reconciliation problems",
    "Refresher training and updated user guides",
  ],
  technical: [
    "Debugging extensions, reports and posting errors",
    "Restoring failed integrations and job queues",
    "Tuning slow pages, reports and processes",
    "Checking extensions against new release waves before they arrive",
  ],
};

export const tickets = [
  {
    issue: "“Select a Dimension Value Code” stops a posting",
    lane: "functional",
    check: "The default dimensions and value posting rules on the account, customer or vendor.",
    fix: "Correct the rule or add the missing value, then post again.",
    prevent: "Set default dimensions on master data, so users don’t have to remember them.",
  },
  {
    issue: "A user can’t post to last month",
    lane: "functional",
    check: "Allowed posting dates in General Ledger Setup and in User Setup.",
    fix: "Open the period for the right people only, then close it again.",
    prevent: "Add posting dates to the month-end checklist.",
  },
  {
    issue: "The bank reconciliation won’t balance",
    lane: "both",
    check: "The ending balance, unmatched lines and anything posted directly to the bank’s G/L account.",
    fix: "Match or correct the entries, and repair the import if lines are missing.",
    prevent: "Switch off direct posting on the bank’s G/L account.",
  },
  {
    issue: "An integration stopped overnight",
    lane: "technical",
    check: "Job queue log entries, telemetry and whether a client secret has expired.",
    fix: "Renew the credential or correct the payload, then rerun what failed.",
    prevent: "Alert on failed jobs, and track secret expiry dates.",
  },
  {
    issue: "A page has become slow",
    lane: "technical",
    check: "Long-running queries in telemetry, then the filters, keys and FlowFields behind the page.",
    fix: "Filter earlier, add the right key and load only the fields in use.",
    prevent: "Test with production-sized data before release.",
  },
  {
    issue: "Something changed after an update",
    lane: "technical",
    check: "Which events or objects changed, and which extension relies on them.",
    fix: "Update the subscriber and prove it in a sandbox first.",
    prevent: "Test extensions on the next version while it is still in preview.",
  },
];
