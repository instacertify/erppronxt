<template>
  <div class="flex h-screen bg-surface-gray-1 text-ink-gray-9">
    <button v-if="menuOpen" type="button" class="fixed inset-0 z-20 bg-black/30 md:hidden" aria-label="Close menu" @click="menuOpen = false"></button>
    <Sidebar v-model:collapsed="collapsed" :class="{ 'ic-app-side-open': menuOpen }" @click="menuOpen = false">
      <SidebarHeader :subtitle="user || 'Finance'" :logo="brandLogo" :menu-items="workspaceMenu" />
      <div class="flex min-h-0 flex-1 flex-col overflow-y-auto px-1.5 py-1">
        <template v-for="group in nav" :key="group.label">
          <SidebarLabel divider>{{ group.label }}</SidebarLabel>
          <SidebarItem
            v-for="item in group.items"
            :key="item.key"
            :label="item.label"
            :icon="item.icon"
            :route="item.to"
            :active="page === item.key"
          />
        </template>
      </div>
      <SidebarCard class="mx-2 mb-1 mt-auto" v-bind="deskCard" />
      <div class="px-1.5 pb-2">
        <SidebarCollapseToggle />
      </div>
    </Sidebar>

    <div class="flex min-w-0 flex-1 flex-col">
      <div class="border-b border-outline-gray-1 bg-surface-gray-1 px-3 py-2">
        <button type="button" class="ic-menu mb-2 md:hidden" @click="menuOpen = !menuOpen">Menu</button>
        <ActionBar
          eyebrow="Finance"
          :title="title"
          quiet-label="Refresh"
          quiet-icon="refresh-cw"
          :quiet-loading="loading"
          :menu="deskMenu"
          @quiet="load"
        >
          <TabButtons
            v-if="page === 'cashflow' && !recordName"
            v-model="flowTab"
            :buttons="[{ label: 'Incomings', value: 'incomings' }, { label: 'Outgoings', value: 'outgoings' }]"
          />
        </ActionBar>
      </div>

      <p v-if="error" class="ic-alert mx-4 mt-3">{{ error }}</p>

      <div v-if="recordName" class="min-h-0 flex-1 overflow-auto">
        <DocForm :area="recordArea" :name="recordName" />
      </div>

      <div v-else-if="page === 'cashflow'" class="min-h-0 flex-1 overflow-auto p-4">
        <div class="mx-auto max-w-4xl space-y-6">
          <div class="ic-raise rounded-lg">
          <div class="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-outline-gray-2 bg-outline-gray-2 md:grid-cols-4">
            <div v-for="stat in stats" :key="stat.label" class="bg-surface-white px-4 py-3">
              <div class="text-xs text-ink-gray-5">{{ stat.label }}</div>
              <div class="mt-1 text-2xl font-semibold text-ink-gray-9">
                <span v-if="stat.value == null" class="inline-block h-7 w-10 animate-pulse rounded bg-surface-gray-2"></span>
                <span v-else>{{ stat.value }}</span>
              </div>
            </div>
          </div>
          </div>

          <section v-if="monthlyBars.length" class="ic-raise h-80 rounded-lg border border-outline-gray-1 bg-surface-white p-3">
            <BarChart v-bind="moneyBars" />
          </section>

          <section>
            <h2 class="mb-2 text-sm font-semibold text-ink-gray-8">Recent {{ flowTab }}</h2>
            <div v-if="loading" class="space-y-2">
              <div v-for="n in 4" :key="n" class="h-10 animate-pulse rounded-lg bg-surface-gray-2"></div>
            </div>
            <div v-else class="ic-raise divide-y divide-outline-gray-1 rounded-lg border border-outline-gray-1 bg-surface-white">
              <button
                v-for="row in flowRows"
                :key="row.name"
                type="button"
                class="flex w-full items-center gap-3 px-3 py-2 text-left text-sm hover:bg-surface-gray-1"
                @click="openPayment(row)"
              >
                <span class="w-24 shrink-0 text-ink-gray-5">{{ shortDate(row.posting_date || row.expense_date) }}</span>
                <span class="min-w-0 flex-1 truncate">{{ row.party_name || row.title || row.name }}</span>
                <span class="shrink-0">{{ money(row.paid_amount ?? row.amount, row.currency) }}</span>
              </button>
              <p v-if="!flowRows.length && !error" class="px-3 py-8 text-center text-sm text-ink-gray-5">No transactions in this view.</p>
            </div>
          </section>

          <section v-if="flowSlices.length" class="ic-raise h-80 rounded-lg border border-outline-gray-1 bg-surface-white p-3">
            <DonutChart
              :data="flowSlices"
              category="label"
              value="count"
              center-label="items"
              title="Cashflow mix"
              subtitle="Invoices, bills, payments, and expenses"
            />
          </section>

          <section v-if="spend.length" class="ic-raise h-80 rounded-lg border border-outline-gray-1 bg-surface-white p-3">
            <DonutChart
              :data="spend"
              category="category"
              value="count"
              center-label="claims"
              title="Expenses by category"
              subtitle="Expense claims in this view"
            />
          </section>
        </div>
      </div>

      <div v-else class="min-h-0 flex-1 overflow-auto p-4">
        <div v-if="loading" class="space-y-2">
          <div v-for="n in 6" :key="n" class="h-10 animate-pulse rounded-lg bg-surface-gray-2"></div>
        </div>
        <div v-else class="ic-raise overflow-hidden rounded-lg border border-outline-gray-1 bg-surface-white">
          <div class="grid grid-cols-[8rem_minmax(0,1fr)_8rem_8rem] gap-2 bg-surface-gray-1 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-ink-gray-5">
            <span>Date</span>
            <span>Name</span>
            <span>Status</span>
            <span class="text-right">Amount</span>
          </div>
          <button
            v-for="row in pageRows"
            :key="row.name"
            type="button"
            class="grid w-full grid-cols-[8rem_minmax(0,1fr)_8rem_8rem] items-center gap-2 border-t border-outline-gray-1 px-3 py-2 text-left text-sm hover:bg-surface-gray-1"
            @click="router.push(`/finance/${page}/${encodeURIComponent(row.name)}`)"
          >
            <span class="text-ink-gray-5">{{ shortDate(row.posting_date || row.expense_date || row.start_date) }}</span>
            <span class="truncate">{{ row.customer_name || row.supplier_name || row.party_name || row.employee_name || row.title || row.name }}</span>
            <span class="truncate text-ink-gray-6">{{ row.status || row.payment_type || "—" }}</span>
            <span class="text-right">{{ money(row.grand_total ?? row.paid_amount ?? row.amount ?? row.net_pay, row.currency) }}</span>
          </button>
          <p v-if="!pageRows.length && !error" class="px-3 py-10 text-center text-sm text-ink-gray-5">Nothing in this list yet.</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import TabButtons from "frappe-ui/src/components/TabButtons/TabButtons.vue";
import DocForm from "../pages/DocForm.vue";
import ActionBar from "../components/ActionBar.vue";
import { deskPath } from "../areas";
import { countDocs, listDocs, sessionUser } from "../api";
import DonutChart from "../components/DonutChart.vue";
import BarChart from "../components/BarChart.vue";
import Sidebar from "../components/sidebar/Sidebar.vue";
import SidebarHeader from "../components/sidebar/SidebarHeader.vue";
import SidebarItem from "../components/sidebar/SidebarItem.vue";
import SidebarLabel from "../components/sidebar/SidebarLabel.vue";
import SidebarCard from "../components/sidebar/SidebarCard.vue";
import SidebarCollapseToggle from "../components/sidebar/SidebarCollapseToggle.vue";
import { brandLogo, deskCard, workspaceMenu } from "../components/sidebar/context";

const props = defineProps({ page: String, name: String });
const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);
const collapsed = ref(false);
const loading = ref(false);
const error = ref("");
const user = ref("");
const flowTab = ref("incomings");
const stats = ref([
  { key: "unpaid-invoices", label: "Unpaid invoices", value: null },
  { key: "unpaid-bills", label: "Unpaid bills", value: null },
  { key: "received", label: "Payments received", value: null },
  { key: "expenses", label: "Expenses to approve", value: null },
]);
const received = ref([]);
const paid = ref([]);
const claims = ref([]);
const pageRows = ref([]);

const nav = [
  { label: "Overview", items: [{ key: "cashflow", label: "Cashflow", icon: "activity", to: "/finance" }] },
  {
    label: "Sales",
    items: [
      { key: "invoices", label: "Invoices", icon: "file-text", to: "/finance/invoices" },
      { key: "payments", label: "Payments", icon: "credit-card", to: "/finance/payments" },
      { key: "customers", label: "Customers", icon: "users", to: "/sales/customers" },
    ],
  },
  {
    label: "Purchases",
    items: [
      { key: "bills", label: "Bills", icon: "file", to: "/finance/bills" },
      { key: "expenses", label: "Expenses", icon: "clipboard", to: "/finance/expenses" },
    ],
  },
  { label: "Accounting", items: [{ key: "payroll", label: "Payroll", icon: "users", to: "/finance/payroll" }] },
];

const pageArea = {
  invoices: "sales-invoices",
  payments: "payments",
  bills: "purchase-invoices",
  expenses: "expenses",
  payroll: "salary",
};
const titles = {
  cashflow: "Cashflow",
  invoices: "Invoices",
  payments: "Payments",
  bills: "Bills",
  expenses: "Expenses",
  payroll: "Payroll",
};

const page = computed(() => props.page || "cashflow");
const recordName = computed(() => props.name || "");
const recordArea = computed(() => pageArea[page.value] || "");
const title = computed(() => titles[page.value] || "Finance");
const deskMenu = computed(() => {
  const doctype = recordArea.value ? "" : {
    cashflow: "",
    invoices: "Sales Invoice",
    payments: "Payment Entry",
    bills: "Purchase Invoice",
    expenses: "IC Expense Claim",
    payroll: "Salary Slip",
  }[page.value];
  if (!doctype || recordName.value) return [];
  return [{ label: "Open in desk", icon: "external-link", onClick: () => window.location.assign(deskPath(doctype)) }];
});
const flowRows = computed(() => (flowTab.value === "incomings" ? received.value : [...paid.value, ...claims.value]));
const flowSlices = computed(() =>
  stats.value
    .filter((stat) => typeof stat.value === "number" && stat.value > 0)
    .map((stat) => ({ label: stat.label, count: stat.value })),
);

function monthStart(value) {
  const text = String(value || "").slice(0, 7);
  return /^\d{4}-\d{2}$/.test(text) ? `${text}-01` : "";
}

const monthlyBars = computed(() => {
  const totals = new Map();
  function add(date, field, amount) {
    const month = monthStart(date);
    const number = Number(amount);
    if (!month || !Number.isFinite(number)) return;
    const row = totals.get(month) || { month, received: 0, paid: 0 };
    row[field] += number;
    totals.set(month, row);
  }
  received.value.forEach((row) => add(row.posting_date, "received", row.paid_amount));
  paid.value.forEach((row) => add(row.posting_date, "paid", row.paid_amount));
  claims.value.forEach((row) => add(row.expense_date, "paid", row.amount));
  return [...totals.values()].sort((a, b) => a.month.localeCompare(b.month));
});

const moneyUnit = computed(() => {
  const codes = new Set(
    [...received.value, ...paid.value, ...claims.value].map((row) => row.currency).filter(Boolean),
  );
  return codes.size === 1 ? [...codes][0] : "";
});

const moneyBars = computed(() => ({
  data: monthlyBars.value,
  x: "month",
  y: ["received", "paid"],
  xAxis: { type: "time", timeGrain: "month" },
  yAxis: {
    title: moneyUnit.value ? `Amount (${moneyUnit.value})` : "Amount",
    format: (value) => {
      const number = Number(value) || 0;
      const shown = number >= 100000 ? `${Math.round(number / 1000)}k` : number.toLocaleString("en-IN", { maximumFractionDigits: 0 });
      return moneyUnit.value ? `${moneyUnit.value} ${shown}` : shown;
    },
  },
  seriesConfig: {
    received: { label: "Money in" },
    paid: { label: "Money out" },
  },
  title: "Money in and money out",
  subtitle: "Latest payments and expense claims, by month",
}));

const spend = computed(() => {
  const counts = {};
  claims.value.forEach((row) => {
    const key = row.category || "Uncategorised";
    counts[key] = (counts[key] || 0) + 1;
  });
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = entries[0]?.[1] || 1;
  return entries.map(([category, count]) => ({ category, count, pct: Math.round((count / max) * 100) }));
});

function shortDate(value) {
  if (!value) return "—";
  return String(value).slice(0, 10);
}
function money(amount, currency) {
  if (amount == null || amount === "") return "—";
  const number = Number(amount);
  const shown = Number.isFinite(number) ? number.toLocaleString("en-IN", { maximumFractionDigits: 2 }) : String(amount);
  return `${currency || ""} ${shown}`.trim();
}
function openPayment(row) {
  const target = row.doctype === "IC Expense Claim" ? "expenses" : "payments";
  router.push(`/finance/${target}/${encodeURIComponent(row.name)}`);
}

async function load() {
  if (recordName.value) return;
  error.value = "";
  loading.value = true;
  try {
    if (!user.value) {
      try {
        user.value = await sessionUser();
      } catch (err) {
        if (err.status === 401 || err.status === 403 || err.status === 0) {
          error.value = err.message;
        }
      }
    }
    if (page.value === "cashflow") {
      const [unpaidInvoices, unpaidBills, receivedCount, expenseCount, inRows, outRows, expenseRows] = await Promise.all([
        countDocs("Sales Invoice", { status: ["in", ["Unpaid", "Overdue", "Partly Paid"]] }).catch(() => "—"),
        countDocs("Purchase Invoice", { status: ["in", ["Unpaid", "Overdue", "Partly Paid"]] }).catch(() => "—"),
        countDocs("Payment Entry", { payment_type: "Receive" }).catch(() => "—"),
        countDocs("IC Expense Claim", { status: "Submitted" }).catch(() => "—"),
        listDocs("Payment Entry", ["name", "party_name", "paid_amount", "currency", "posting_date", "payment_type"], 0, 20, { payment_type: "Receive" }).catch(() => []),
        listDocs("Payment Entry", ["name", "party_name", "paid_amount", "currency", "posting_date", "payment_type"], 0, 20, { payment_type: "Pay" }).catch(() => []),
        listDocs("IC Expense Claim", ["name", "title", "amount", "currency", "expense_date", "category", "status"], 0, 40).catch(() => []),
      ]);
      stats.value = [
        { label: "Unpaid invoices", value: unpaidInvoices },
        { label: "Unpaid bills", value: unpaidBills },
        { label: "Payments received", value: receivedCount },
        { label: "Expenses to approve", value: expenseCount },
      ];
      received.value = inRows;
      paid.value = outRows;
      claims.value = expenseRows.map((row) => ({ ...row, doctype: "IC Expense Claim" }));
    } else if (page.value === "invoices") {
      pageRows.value = await listDocs("Sales Invoice", ["name", "customer_name", "status", "grand_total", "currency", "posting_date"], 0, 50);
    } else if (page.value === "bills") {
      pageRows.value = await listDocs("Purchase Invoice", ["name", "supplier_name", "status", "grand_total", "currency", "posting_date"], 0, 50);
    } else if (page.value === "payments") {
      pageRows.value = await listDocs("Payment Entry", ["name", "party_name", "payment_type", "paid_amount", "currency", "posting_date"], 0, 50);
    } else if (page.value === "expenses") {
      pageRows.value = await listDocs("IC Expense Claim", ["name", "title", "status", "amount", "currency", "expense_date", "employee_name"], 0, 50);
    } else if (page.value === "payroll") {
      pageRows.value = await listDocs("Salary Slip", ["name", "employee_name", "status", "start_date", "gross_pay", "net_pay"], 0, 50).catch(() =>
        listDocs("Salary Slip", ["name", "employee_name", "status", "start_date"], 0, 50)
      );
    } else {
      error.value = "That finance page is not available.";
      pageRows.value = [];
    }
  } catch (err) {
    pageRows.value = [];
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

watch(() => [page.value, recordName.value], load, { immediate: true });
sessionUser().then((name) => { user.value = name || ""; }).catch(() => {});
</script>

