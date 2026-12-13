export const areas = [
  {
    group: "CRM",
    name: "leads",
    title: "Leads",
    doctype: "Lead",
    titleField: "lead_name",
    fields: ["name", "lead_name", "status", "email_id", "mobile_no"],
    labels: ["ID", "Name", "Status", "Email", "Mobile"],
    create: [{ fieldname: "lead_name", label: "Person name", reqd: true }],
  },
  {
    group: "CRM",
    name: "customers",
    title: "Customers",
    doctype: "Customer",
    titleField: "customer_name",
    fields: ["name", "customer_name", "customer_group", "territory"],
    labels: ["ID", "Name", "Group", "Territory"],
    create: [
      { fieldname: "customer_name", label: "Customer name", reqd: true },
      { fieldname: "customer_group", label: "Customer group", reqd: true },
    ],
  },
  {
    group: "CRM",
    name: "quotations",
    title: "Quotations",
    doctype: "Quotation",
    titleField: "party_name",
    fields: ["name", "party_name", "status", "transaction_date", "currency", "grand_total"],
    labels: ["Number", "Party", "Status", "Date", "Currency", "Total"],
  },
  {
    group: "CRM",
    name: "opportunities",
    title: "Opportunities",
    doctype: "Opportunity",
    titleField: "party_name",
    fields: ["name", "party_name", "status", "opportunity_amount"],
    labels: ["ID", "Party", "Status", "Amount"],
  },
  {
    group: "Delivery",
    name: "projects",
    title: "Projects",
    doctype: "Project",
    titleField: "project_name",
    fields: ["name", "project_name", "status", "expected_end_date"],
    labels: ["ID", "Project", "Status", "End"],
  },
  {
    group: "Delivery",
    name: "tasks",
    title: "Tasks",
    doctype: "Task",
    titleField: "subject",
    fields: ["name", "subject", "status", "exp_end_date"],
    labels: ["ID", "Subject", "Status", "Due"],
  },
  {
    group: "Delivery",
    name: "calendar",
    title: "Calendar",
    doctype: "Event",
    titleField: "subject",
    fields: ["name", "subject", "starts_on", "status"],
    labels: ["ID", "Subject", "Starts", "Status"],
  },
  {
    group: "Testing",
    name: "testing",
    title: "Testing requests",
    doctype: "IC Testing Request",
    titleField: "name",
    fields: ["name", "title", "status", "customer", "expected_completion"],
    labels: ["Request", "Title", "Status", "Customer", "Due"],
  },
  {
    group: "Testing",
    name: "samples",
    title: "Samples",
    doctype: "IC Sample Tracking",
    titleField: "tracking_number",
    fields: ["name", "tracking_number", "status", "customer", "sample_location"],
    labels: ["Sample", "Tracking", "Status", "Customer", "Location"],
  },
  {
    group: "Testing",
    name: "labs",
    title: "Laboratories",
    doctype: "IC Laboratory",
    titleField: "laboratory_name",
    fields: ["name", "laboratory_name", "status", "location"],
    labels: ["ID", "Laboratory", "Status", "Location"],
  },
  {
    group: "Documents",
    name: "documents",
    title: "Document requests",
    doctype: "IC Document Request",
    titleField: "name",
    fields: ["name", "title", "status", "customer"],
    labels: ["Sheet", "Title", "Status", "Customer"],
  },
  {
    group: "Documents",
    name: "dispatch",
    title: "Sample dispatch",
    doctype: "IC Sample Dispatch Collection",
    titleField: "title",
    fields: ["name", "title", "status", "customer", "tracking_number"],
    labels: ["Sheet", "Title", "Status", "Customer", "Tracking"],
  },
  {
    group: "Support",
    name: "helpdesk",
    title: "Helpdesk",
    doctype: "Helpdesk Ticket",
    titleField: "subject",
    fields: ["name", "subject", "status", "modified"],
    labels: ["Ticket", "Subject", "Status", "Updated"],
  },
  {
    group: "Finance",
    name: "sales-invoices",
    title: "Sales invoices",
    doctype: "Sales Invoice",
    titleField: "customer_name",
    fields: ["name", "customer_name", "status", "grand_total", "posting_date"],
    labels: ["Invoice", "Customer", "Status", "Total", "Date"],
  },
  {
    group: "Finance",
    name: "purchase-invoices",
    title: "Purchase invoices",
    doctype: "Purchase Invoice",
    titleField: "supplier_name",
    fields: ["name", "supplier_name", "status", "grand_total", "posting_date"],
    labels: ["Invoice", "Supplier", "Status", "Total", "Date"],
  },
  {
    group: "Finance",
    name: "payments",
    title: "Payments",
    doctype: "Payment Entry",
    titleField: "party_name",
    fields: ["name", "party_name", "payment_type", "paid_amount", "posting_date"],
    labels: ["Payment", "Party", "Type", "Amount", "Date"],
  },
  {
    group: "Finance",
    name: "expenses",
    title: "Expenses",
    doctype: "IC Expense Claim",
    titleField: "name",
    fields: ["name", "title", "employee_name", "status", "amount"],
    labels: ["Claim", "Title", "Employee", "Status", "Amount"],
  },
  {
    group: "People",
    name: "employees",
    title: "Employees",
    doctype: "Employee",
    titleField: "employee_name",
    fields: ["name", "employee_name", "status", "department"],
    labels: ["ID", "Name", "Status", "Department"],
  },
  {
    group: "People",
    name: "leave",
    title: "Leave",
    doctype: "Leave Application",
    titleField: "employee_name",
    fields: ["name", "employee_name", "status", "from_date", "to_date"],
    labels: ["ID", "Employee", "Status", "From", "To"],
  },
  {
    group: "People",
    name: "salary",
    title: "Salary slips",
    doctype: "Salary Slip",
    titleField: "employee_name",
    fields: ["name", "employee_name", "status", "start_date", "end_date"],
    labels: ["Slip", "Employee", "Status", "Start", "End"],
  },
];

export function findArea(name) {
  return areas.find((area) => area.name === name);
}

export function groups() {
  const order = [];
  const map = {};
  areas.forEach((area) => {
    if (!map[area.group]) {
      map[area.group] = [];
      order.push(area.group);
    }
    map[area.group].push(area);
  });
  return order.map((label) => ({ label, items: map[label] }));
}
