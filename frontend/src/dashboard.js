export const sections = [
  {
    id: "sales",
    title: "Sales",
    to: "/sales",
    insights: [
      { key: "open-leads", label: "Open leads", area: "leads", doctype: "Lead", attention: true, filters: { status: ["in", ["Lead", "Open", "Replied", "Opportunity"]] } },
      { key: "customers", label: "Customers", area: "customers", doctype: "Customer" },
      { key: "open-opportunities", label: "Open opportunities", area: "opportunities", doctype: "Opportunity", attention: true, filters: { status: "Open" } },
      { key: "quotes-with-customer", label: "Quotes with customer", area: "quotations", doctype: "Quotation", attention: true, filters: { ic_workflow_status: ["in", ["Shared with Customer", "Customer Review"]] } },
      { key: "quotes-accepted", label: "Quotes accepted", area: "quotations", doctype: "Quotation", filters: { ic_workflow_status: "Accepted" } },
      { key: "unpaid-invoices", label: "Unpaid invoices", area: "sales-invoices", doctype: "Sales Invoice", attention: true, filters: { status: ["in", ["Unpaid", "Overdue", "Partly Paid"]] } },
      { key: "money-received", label: "Money received", area: "payments", doctype: "Payment Entry", filters: { payment_type: "Receive" } },
    ],
  },
  {
    id: "testing-labs",
    title: "Testing and labs",
    to: "/testing-labs",
    insights: [
      { key: "open-tests", label: "Tests still open", area: "testing", doctype: "IC Testing Request", attention: true, filters: { status: ["not in", ["Report Shared with Customer"]] } },
      { key: "samples-moving", label: "Samples in transit", area: "samples", doctype: "IC Sample Tracking", attention: true, filters: { sample_location: ["in", ["In Transit to Office", "In Transit to Lab", "In Transit to Client"]] } },
      { key: "samples-at-lab", label: "Samples at laboratory", area: "samples", doctype: "IC Sample Tracking", filters: { sample_location: "At Laboratory" } },
      { key: "active-labs", label: "Active laboratories", area: "labs", doctype: "IC Laboratory", filters: { status: "Active" } },
      { key: "docs-waiting", label: "Documents waiting", area: "documents", doctype: "IC Document Request", attention: true, filters: { status: ["in", ["Sent to Customer", "Partially Uploaded"]] } },
      { key: "dispatch-open", label: "Dispatch in progress", area: "dispatch", doctype: "IC Sample Dispatch Collection", attention: true, filters: { status: ["in", ["Draft", "Sent to Customer", "Submitted by Customer", "Under Review"]] } },
    ],
  },
  {
    id: "hrms",
    title: "HRMS",
    to: "/hrms",
    insights: [
      { key: "active-employees", label: "Active employees", area: "employees", doctype: "Employee", filters: { status: "Active" } },
      { key: "leave-open", label: "Leave to decide", area: "leave", doctype: "Leave Application", attention: true, filters: { status: "Open" } },
      { key: "salary-draft", label: "Salary slips in draft", area: "salary", doctype: "Salary Slip", attention: true, filters: { status: "Draft" } },
      { key: "expenses-submitted", label: "Expenses to approve", area: "expenses", doctype: "IC Expense Claim", attention: true, filters: { status: "Submitted" } },
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    to: "/delivery/tasks",
    insights: [
      { key: "active-projects", label: "Active projects", area: "projects", doctype: "Project", filters: { status: ["not in", ["Completed", "Cancelled"]] } },
      { key: "open-tasks", label: "Open tasks", area: "tasks", doctype: "Task", attention: true, filters: { status: ["in", ["Open", "Working", "Pending Review"]] } },
      { key: "open-events", label: "Open events", area: "calendar", doctype: "Event", filters: { status: "Open" } },
    ],
  },
  {
    id: "support",
    title: "Support",
    to: "/list/helpdesk",
    insights: [
      { key: "open-tickets", label: "Open tickets", area: "helpdesk", doctype: "Helpdesk Ticket", attention: true, filters: { status: ["in", ["Open", "In Progress", "Waiting on Customer"]] } },
    ],
  },
  {
    id: "purchase",
    title: "Purchase",
    to: "/list/purchase-invoices",
    insights: [
      { key: "unpaid-bills", label: "Unpaid bills", area: "purchase-invoices", doctype: "Purchase Invoice", attention: true, filters: { status: ["in", ["Unpaid", "Overdue", "Partly Paid"]] } },
      { key: "money-paid", label: "Money paid", area: "payments", doctype: "Payment Entry", filters: { payment_type: "Pay" } },
    ],
  },
];

export function allInsights() {
  return sections.flatMap((section) => section.insights);
}
