export const crmNav = [
  { label: "Notifications", icon: "bell", area: "notifications" },
  { label: "Leads", icon: "users", area: "leads" },
  { label: "Deals", icon: "briefcase", area: "opportunities" },
  { label: "Contacts", icon: "user", area: "contacts" },
  { label: "Organizations", icon: "home", area: "customers" },
  { label: "Notes", icon: "book", area: "notes" },
  { label: "Tasks", icon: "check-square", area: "tasks" },
];

export const moreNav = [
  { label: "Quotations", icon: "file-text", area: "quotations" },
  { label: "Sales invoices", icon: "file", area: "sales-invoices" },
  { label: "Payments", icon: "credit-card", area: "payments" },
];

export const boards = {
  leads: {
    doctype: "Lead",
    fields: ["name", "lead_name", "company_name", "status", "email_id", "source", "lead_owner"],
    title: (row) => row.lead_name || row.name,
    subtitle: (row) => row.company_name || row.email_id || "",
    value: () => "",
    owner: (row) => row.lead_owner || "",
    due: () => "",
    tag: (row) => row.source || "",
    columns: [
      { status: "Lead", theme: "gray" },
      { status: "Open", theme: "blue" },
      { status: "Replied", theme: "amber" },
      { status: "Opportunity", theme: "blue" },
      { status: "Converted", theme: "green" },
      { status: "Do Not Contact", theme: "red" },
    ],
  },
  opportunities: {
    doctype: "Opportunity",
    fields: ["name", "party_name", "title", "status", "opportunity_amount", "currency", "opportunity_owner", "expected_closing", "source"],
    title: (row) => row.party_name || row.title || row.name,
    subtitle: (row) => row.title && row.title !== row.party_name ? row.title : "",
    value: (row) => {
      if (row.opportunity_amount == null || row.opportunity_amount === "") return "";
      return `${row.currency || ""} ${row.opportunity_amount}`.trim();
    },
    owner: (row) => row.opportunity_owner || "",
    due: (row) => (row.expected_closing ? String(row.expected_closing).slice(0, 10) : ""),
    tag: (row) => row.source || "",
    columns: [
      { status: "Open", theme: "gray" },
      { status: "Replied", theme: "amber" },
      { status: "Quotation", theme: "blue" },
      { status: "Converted", theme: "green" },
      { status: "Lost", theme: "red" },
      { status: "Closed", theme: "gray" },
    ],
  },
};

export function pageTitle(area) {
  return [...crmNav, ...moreNav].find((item) => item.area === area)?.label || "Sales";
}
