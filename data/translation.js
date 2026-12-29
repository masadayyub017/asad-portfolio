// A worked example of one requirement, written for this site.
// "refs" ties each line of AL to the requirement it answers.

export const requirements = [
  { id: "mark", text: "Sales can mark which customers must give us a purchase order number." },
  { id: "block", text: "An order or invoice for a marked customer can’t be posted without one." },
  { id: "scope", text: "Everyone else, and every other document, posts exactly as before." },
  { id: "update", text: "It has to survive Microsoft’s updates." },
  { id: "speed", text: "Posting must not get slower." },
];

const file = (name, refs) => ({ name, lines: refs.map(([ref, text]) => ({ ref, text })) });

export const files = [
  file("PORuleSubscribers.Codeunit.al", [
    [null, `codeunit 50101 "PO Rule Subscribers"`],
    [null, `{`],
    ["update", `    [EventSubscriber(ObjectType::Codeunit, Codeunit::"Sales-Post",`],
    ["update", `        OnBeforePostSalesDoc, '', false, false)]`],
    [null, `    local procedure CheckCustomerPO(var SalesHeader: Record "Sales Header")`],
    [null, `    var`],
    [null, `        Customer: Record Customer;`],
    [null, `    begin`],
    ["scope", `        if not (SalesHeader."Document Type" in`],
    ["scope", `            [SalesHeader."Document Type"::Order,`],
    ["scope", `             SalesHeader."Document Type"::Invoice])`],
    ["scope", `        then`],
    ["scope", `            exit;`],
    [null, ``],
    ["speed", `        Customer.SetLoadFields("PO Required");`],
    [null, `        if not Customer.Get(SalesHeader."Sell-to Customer No.") then`],
    [null, `            exit;`],
    [null, ``],
    ["block", `        if Customer."PO Required" then`],
    ["block", `            SalesHeader.TestField("External Document No.");`],
    [null, `    end;`],
    [null, `}`],
  ]),
  file("CustomerPO.TableExt.al", [
    ["mark", `tableextension 50100 "Customer PO" extends Customer`],
    [null, `{`],
    [null, `    fields`],
    [null, `    {`],
    ["mark", `        field(50100; "PO Required"; Boolean)`],
    ["mark", `        {`],
    ["mark", `            Caption = 'PO Required';`],
    ["mark", `            DataClassification = CustomerContent;`],
    ["mark", `        }`],
    [null, `    }`],
    [null, `}`],
  ]),
  file("CustomerCardPO.PageExt.al", [
    ["mark", `pageextension 50102 "Customer Card PO" extends "Customer Card"`],
    [null, `{`],
    [null, `    layout`],
    [null, `    {`],
    [null, `        addlast(General)`],
    [null, `        {`],
    ["mark", `            field("PO Required"; Rec."PO Required")`],
    ["mark", `            {`],
    ["mark", `                ApplicationArea = All;`],
    ["mark", `                ToolTip = 'Specifies if sales orders and invoices need an external document number before posting.';`],
    ["mark", `            }`],
    [null, `        }`],
    [null, `    }`],
    [null, `}`],
  ]),
];
