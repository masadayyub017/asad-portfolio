// A small model of the pay cycle. Amounts are in whole cents.
export const DAYS = 30;

export function runPayroll(input) {
  const cents = (value) => Math.round((Number(value) || 0) * 100);
  const days = Math.min(DAYS, Math.max(0, Number(input.days) || 0));
  const basic = cents(input.basic);
  const absence = input.byAttendance ? Math.round((basic * (DAYS - days)) / DAYS) : 0;
  const housing = cents(input.housing);
  const transport = cents(input.transport);
  const earnedBasic = basic - absence;

  const base =
    earnedBasic + (input.housingInGosi ? housing : 0) + (input.transportInGosi ? transport : 0);
  const gosi = Math.round((base * (Number(input.gosi) || 0)) / 100);
  const loan = cents(input.loan);

  const lines = input.separate && absence
    ? [["Basic salary", basic], ["Absence deduction", -absence]]
    : [["Basic salary", earnedBasic]];
  lines.push(["Housing allowance", housing], ["Transport allowance", transport]);
  lines.push(["GOSI, employee share", -gosi], ["Loan installment", -loan]);

  const net = lines.reduce((sum, [, amount]) => sum + amount, 0);
  const entries = [
    ["Salary expense", earnedBasic],
    ["Allowance expense", housing + transport],
    ["GOSI payable", -gosi],
    ["Employee loans", -loan],
    ["Salaries payable", -net],
  ];
  return {
    lines: lines.filter(([, amount]) => amount !== 0),
    net,
    entries: entries.filter(([, amount]) => amount !== 0),
    difference: entries.reduce((sum, [, amount]) => sum + amount, 0),
  };
}
