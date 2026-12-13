app_name = "instacertify"
app_title = "Instacertify"
app_publisher = "Instacertify"
app_description = "Instacertify ERP customizations on ERPNext for certification, compliance, consulting and testing"
app_email = "admin@instacertify.com"
app_license = "mit"
app_version = "1.2.7"

# Apps
required_apps = ["erpnext", "india_compliance", "hrms"]

# Includes in <head>
# The web server tells browsers to keep /assets files for a year. Without a version in
# the address, a browser that has opened the desk once keeps showing the old CSS / JS
# after every deploy. The file's own modified time is used so it changes by itself.
import os as _os


def _asset(path):
	full = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "public", path)
	try:
		version = int(_os.path.getmtime(full))
	except OSError:
		version = app_version
	return f"/assets/instacertify/{path}?v={version}"


app_include_css = [
	_asset("css/instacertify.css"),
	_asset("css/desk_saas.css"),
	# Sizes, spacing, action colour and status colours for every desk page. Keep last.
	_asset("css/ic_design_system.css"),
]
app_include_js = [
	_asset("js/instacertify.js"),
	_asset("js/ic_experience.js"),
]
web_include_css = _asset("css/instacertify.css")
website_include_css = _asset("css/instacertify.css")
web_include_js = [_asset("js/ic_login.js")]

doctype_list_js = {
	"Lead": "public/js/lead_list.js",
	"Quotation": "public/js/quotation_list.js",
	"Sales Invoice": "public/js/sales_invoice_list.js",
}

doctype_js = {
	"User": "public/js/user.js",
}

# Website / portal
website_route_rules = [
	{"from_route": "/ic-quotation/<path:name>", "to_route": "ic_quotation"},
	{"from_route": "/ic-contract/<path:name>", "to_route": "ic_contract"},
	{"from_route": "/ic-documents/<path:name>", "to_route": "ic_documents"},
	{"from_route": "/ic-dispatch/<path:name>", "to_route": "ic_dispatch"},
	{"from_route": "/ic-trf/<path:name>", "to_route": "ic_trf"},
	{"from_route": "/ic-report/<path:name>", "to_route": "ic_report"},
	{"from_route": "/ic-verify/sample/<path:name>", "to_route": "ic_verify"},
	{"from_route": "/ic-verify/<path:doctype>/<path:name>", "to_route": "ic_verify"},
	{"from_route": "/ic-app", "to_route": "ic_app"},
	{"from_route": "/ic-app/<path:app_path>", "to_route": "ic_app"},
]

# Frappe 16 Desk is /desk — legacy /desktop and /workspace bookmarks must not 404
website_redirects = [
	{"source": r"/desktop/?$", "target": "/desk/instacertify-home", "redirect_http_status": 302},
	{"source": r"/Desktop/?$", "target": "/desk/instacertify-home", "redirect_http_status": 302},
	{"source": r"/workspace/?$", "target": "/desk/instacertify-home", "redirect_http_status": 302},
	{"source": r"/workspaces/?$", "target": "/desk/instacertify-home", "redirect_http_status": 302},
	{"source": r"/app/home/?$", "target": "/desk/instacertify-home", "redirect_http_status": 302},
	{"source": r"/app/instacertify-home/?$", "target": "/desk/instacertify-home", "redirect_http_status": 302},
	{"source": r"/app/workspace/?$", "target": "/desk/instacertify-home", "redirect_http_status": 302},
]

# Document Events
doc_events = {
	"Sales Invoice": {
		"before_insert": "instacertify.accounting.events.before_insert_sales_invoice",
		"validate": "instacertify.accounting.events.validate_sales_invoice",
		"on_update": "instacertify.access.assigned.share_with_assignees",
	},
	"Purchase Invoice": {
		"validate": "instacertify.accounting.events.validate_purchase_invoice",
	},
	"Quotation": {
		"before_insert": "instacertify.quotation.events.before_insert_quotation",
		"before_validate": "instacertify.quotation.events.before_validate_quotation",
		"after_insert": "instacertify.quotation.events.after_insert_quotation",
		"on_update": [
			"instacertify.quotation.events.on_update_quotation",
			"instacertify.access.assigned.share_with_assignees",
		],
		"validate": "instacertify.quotation.events.validate_quotation",
		"on_update_after_submit": "instacertify.quotation.events.on_update_after_submit",
		"on_submit": "instacertify.quotation.events.on_submit_quotation",
	},
	"Customer": {
		"validate": "instacertify.accounting.events.validate_customer",
		"on_update": "instacertify.crm.customer_permissions.on_update_customer",
	},
	"Project": {
		"validate": "instacertify.project.events.validate_project",
		"on_update": [
			"instacertify.project.events.on_update_project",
			"instacertify.access.assigned.share_with_assignees",
		],
	},
	"IC Project Update": {
		"on_update": "instacertify.project.progress.sync_project_from_update",
		"after_insert": "instacertify.project.progress.sync_project_from_update",
	},
	"Lead": {
		"validate": "instacertify.crm.events.validate_lead",
		"before_validate": "instacertify.crm.events.before_validate_lead",
		"before_insert": "instacertify.crm.events.before_validate_lead",
		"on_update": "instacertify.access.assigned.share_with_assignees",
	},
	"IC Sample Tracking": {
		"before_insert": "instacertify.testing.events.before_insert_sample",
		"validate": "instacertify.testing.events.validate_sample",
	},
	"IC Testing Request": {
		"validate": "instacertify.testing.events.validate_testing_request",
		"after_insert": "instacertify.testing.events.after_insert_testing_request",
		"on_update": "instacertify.testing.events.on_update_testing_request",
	},
	"Task": {
		"validate": "instacertify.project.task_events.validate_task",
		"on_update": [
			"instacertify.project.task_events.on_update_task",
			"instacertify.access.assigned.share_with_assignees",
		],
	},
	"Payment Entry": {
		"on_submit": "instacertify.accounting.payments.on_submit_payment_entry",
	},
	"Event": {
		"validate": "instacertify.calendar.events.validate_event",
		"on_update": "instacertify.calendar.events.on_update_event",
		"after_insert": "instacertify.calendar.events.after_insert_event",
	},
}

permission_query_conditions = {
	"Customer": "instacertify.crm.customer_permissions.get_permission_query_conditions",
}

has_permission = {
	"Customer": "instacertify.crm.customer_permissions.has_permission",
}

# Scheduled Tasks
scheduler_events = {
	"daily": [
		"instacertify.notifications.tasks.deadline_reminders",
	],
	"cron": {
		# Every 15 minutes — 30-min prior calendar session alerts
		"*/15 * * * *": [
			"instacertify.notifications.tasks.event_start_reminders",
			"instacertify.crm.website_leads.sync_website_leads_scheduled",
		],
	},
}

# Fixtures
fixtures = [
	{
		"dt": "Role",
		"filters": [["name", "in", [
			"IC Admin",
			"IC Senior Operations",
			"IC Sales Person",
			"IC Operations Manager",
			"IC Ops Executive",
			"IC Sales Manager",
			"IC Sales Executive",
			"IC Projects Manager",
			"IC Projects Executive",
			"IC HR Manager",
			"IC HR Executive",
			"IC Finance Manager",
			"IC Finance Executive",
		]]],
	},
	{
		"dt": "Role Profile",
		"filters": [["name", "like", "IC %"]],
	},
	{
		"dt": "Custom Field",
		"filters": [["module", "=", "Instacertify"]],
	},
	{
		"dt": "Property Setter",
		"filters": [["module", "=", "Instacertify"]],
	},
	{
		"dt": "Workspace",
		"filters": [["module", "=", "Instacertify"]],
	},
	{
		"dt": "Workflow",
		"filters": [["name", "like", "IC %"]],
	},
	{
		"dt": "Workflow State",
		"filters": [["name", "like", "IC %"]],
	},
	{
		"dt": "Workflow Action Master",
		"filters": [["name", "like", "IC %"]],
	},
	{
		"dt": "Print Format",
		"filters": [["module", "=", "Instacertify"]],
	},
	{
		"dt": "Notification",
		"filters": [["module", "=", "Instacertify"]],
	},
	{
		"dt": "Client Script",
		"filters": [["module", "=", "Instacertify"]],
	},
	{
		"dt": "Server Script",
		"filters": [["module", "=", "Instacertify"]],
	},
	{
		"dt": "Number Card",
		"filters": [["module", "=", "Instacertify"]],
	},
	{
		"dt": "Dashboard Chart",
		"filters": [["module", "=", "Instacertify"]],
	},
]

# Jinja
jinja = {
	"methods": [
		"instacertify.utils.qr.get_qr_code_data_uri",
		"instacertify.utils.print_images.quote_image_data_uri",
		"instacertify.accounting.banking.bank_for_document",
		"instacertify.quotation.print_sections.quote_section_on",
		"instacertify.quotation.print_sections.quote_section_text",
		"instacertify.quotation.print_sections.quote_about_text",
		"instacertify.quotation.print_sections.quote_standards_text",
		"instacertify.quotation.print_sections.quote_joined_text",
		"instacertify.quotation.print_sections.quote_totals_on",
		"instacertify.quotation.print_sections.quote_section_order",
		"instacertify.quotation.print_sections.quote_line_currency",
		"instacertify.quotation.print_sections.quote_money",
		"instacertify.quotation.print_sections.quote_totals_by_currency",
		"instacertify.quotation.print_sections.quote_cost_line_ref",
		"instacertify.quotation.print_sections.quote_cost_charge_display",
		"instacertify.quotation.print_sections.quote_cost_line_sums",
	],
}

# Bootinfo / branding
boot_session = "instacertify.boot.boot_session"

# Form Connections dashboards
override_doctype_dashboards = {
	"Customer": "instacertify.overrides.customer.get_dashboard_data",
	"Quotation": "instacertify.overrides.quotation.get_dashboard_data",
	"Project": "instacertify.overrides.project.get_dashboard_data",
	"Lead": "instacertify.overrides.lead.get_dashboard_data",
	"Helpdesk Ticket": "instacertify.overrides.helpdesk_ticket.get_dashboard_data",
}

override_doctype_class = {
	"Lead": "instacertify.crm.lead.ICLead",
	"User": "instacertify.overrides.user.ICUser",
}

# Quotation print page: allow a draft quote and do not die on a bad template.
before_request = ["instacertify.utils.print_page.install_printview_guard"]

# After migrate
after_migrate = [
	"instacertify.setup.install.after_migrate",
]

after_install = "instacertify.setup.install.after_install"

# Desk / login logo (circular favicon mark for navbar + home)
app_logo_url = "/assets/instacertify/images/favicon-48.png"

# Website context extras
website_context = {
	"favicon": "/assets/instacertify/images/favicon-32.png",
	"splash_image": "/assets/instacertify/images/instacertify_logo.png",
}

# Reliable Quotation PDF (Chrome + inlined-asset fallback; no HostNotFound server error)
# Also wrap party lookups so missing Address.tax_category / Contact.is_billing_contact
# never 1054 when creating Quotation (ERPNext get_party_details).
override_whitelisted_methods = {
	"frappe.utils.print_format.download_pdf": "instacertify.utils.pdf.download_pdf",
	"frappe.desk.reportview.export_query": "instacertify.setup.role_profiles.export_query",
	"erpnext.accounts.party.get_party_details": "instacertify.setup.contact_billing.get_party_details",
	"erpnext.accounts.party.get_address_tax_category": "instacertify.setup.contact_billing.get_address_tax_category",
}
