<template>
  <div class="flex h-screen bg-surface-gray-1 text-ink-gray-9">
    <button v-if="menuOpen" type="button" class="fixed inset-0 z-20 bg-black/30 md:hidden" aria-label="Close menu" @click="menuOpen = false"></button>
    <Sidebar v-model:collapsed="collapsed" :class="{ 'ic-app-side-open': menuOpen }" @click="menuOpen = false">
      <SidebarHeader subtitle="Support" :logo="brandLogo" :menu-items="workspaceMenu" />
      <div class="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-1.5 py-1">
        <SidebarItem
          v-for="box in mailboxes"
          :key="box.key"
          :label="box.label"
          :icon="box.icon"
          :suffix="box.count || ''"
          :active="mailbox === box.key"
          @click="mailbox = box.key"
        />
        <SidebarSection label="Types" collapsible>
          <SidebarItem
            v-for="type in types"
            :key="type"
            :label="type"
            icon="tag"
            :active="ticketType === type"
            @click="ticketType = type"
          />
        </SidebarSection>
        <SidebarSection label="Workspace" collapsible>
          <SidebarItem label="Dashboard" icon="home" route="/" />
          <SidebarItem label="Sales" icon="briefcase" route="/sales" />
        </SidebarSection>
      </div>
      <SidebarCard class="mx-2 mb-1 mt-auto" v-bind="deskCard" />
      <div class="px-1.5 pb-2">
        <SidebarCollapseToggle />
      </div>
    </Sidebar>

    <div class="flex min-w-0 flex-1 flex-col">
      <header class="flex items-center gap-2 border-b border-outline-gray-1 bg-surface-white px-3 py-2 md:hidden">
        <button type="button" class="ic-menu" @click="menuOpen = !menuOpen">Menu</button>
        <button type="button" class="ic-menu" @click="showList = !showList">{{ showList ? "Reading" : "List" }}</button>
      </header>
      <div class="flex min-h-0 flex-1">
        <section v-show="showList" class="flex h-full min-h-0 w-full shrink-0 flex-col border-r border-outline-gray-1 md:w-[23rem]">
          <div class="flex items-center justify-between border-b border-outline-gray-1 px-4 py-2">
            <h1 class="text-base font-semibold">{{ mailboxLabel }}</h1>
            <Button variant="subtle" theme="gray" size="sm" icon-left="plus" label="New ticket" @click="creating = !creating" />
          </div>
          <div v-if="creating" class="border-b border-outline-gray-1 p-3">
            <input v-model="draft" placeholder="Subject" class="w-full rounded-md border border-outline-gray-2 px-2 py-1 text-sm outline-none" :class="createError ? 'focus-visible:focus-ring-red' : 'focus-visible:focus-ring-blue'" />
            <div class="mt-2 flex gap-2">
              <Button variant="subtle" theme="gray" size="sm" :loading="saving" label="Create" @click="createTicket" />
              <Button variant="subtle" theme="gray" size="sm" label="Cancel" @click="creating = false" />
            </div>
            <p v-if="createError" class="mt-2 text-sm text-[#be3535]">{{ createError }}</p>
          </div>
          <div v-if="!loading && statusSlices.length" class="h-64 shrink-0 border-b border-outline-gray-1 px-2 py-1">
            <DonutChart
              :data="statusSlices"
              category="status"
              value="count"
              center-label="tickets"
              title="Tickets by status"
              subtitle="Every ticket loaded in this inbox"
            />
          </div>
          <p v-if="error" class="ic-alert m-3">{{ error }}</p>
          <div v-if="loading" class="space-y-2 p-3">
            <div v-for="n in 6" :key="n" class="h-14 animate-pulse rounded-lg bg-surface-gray-2"></div>
          </div>
          <div v-else class="min-h-0 flex-1 overflow-y-auto p-2">
            <button
              v-for="ticket in visible"
              :key="ticket.name"
              type="button"
              class="mb-1 w-full rounded-lg px-3 py-2 text-left hover:bg-surface-gray-1"
              :class="ticket.name === selectedName ? 'ic-selected' : ''"
              @click="openTicket(ticket)"
            >
              <div class="flex items-center gap-2">
                <span v-if="ticket.status === 'Open'" class="size-2 shrink-0 rounded-full bg-surface-blue-3"></span>
                <span class="min-w-0 flex-1 truncate text-sm" :class="ticket.status === 'Open' ? 'font-semibold' : ''">{{ ticket.subject || ticket.name }}</span>
                <span class="shrink-0 text-xs text-ink-gray-5">{{ ago(ticket.modified) }}</span>
              </div>
              <p class="mt-1 line-clamp-2 text-xs text-ink-gray-5">{{ preview(ticket) }}</p>
            </button>
            <p v-if="!visible.length && !error" class="px-3 py-10 text-center text-sm text-ink-gray-5">No tickets in this view.</p>
          </div>
        </section>

        <section class="min-h-0 min-w-0 flex-1 flex-col" :class="showList ? 'hidden md:flex' : 'flex'">
          <div v-if="!current" class="flex flex-1 items-center justify-center p-6 text-sm text-ink-gray-5">
            Select a ticket to read it.
          </div>
          <template v-else>
            <div class="border-b border-outline-gray-1 bg-surface-gray-1 px-3 py-2">
              <ActionBar
                :eyebrow="[current.customer || 'No customer', current.ticket_type || 'Ticket', current.priority || 'Medium'].join(' · ')"
                :title="current.subject || current.name"
                primary-label="Resolve"
                :menu="statusMenu"
                @primary="setStatus('Resolved')"
              />
            </div>
            <div class="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              <CommentThread :comments="thread" />
            </div>
            <footer class="border-t border-outline-gray-1 p-4">
              <textarea v-model="reply" rows="3" placeholder="Write a reply" class="w-full rounded-md border border-outline-gray-2 px-3 py-2 text-sm outline-none" :class="replyError ? 'focus-visible:focus-ring-red' : 'focus-visible:focus-ring-blue'"></textarea>
              <div class="mt-2 flex justify-end">
                <Button variant="subtle" theme="gray" size="sm" :loading="saving" label="Reply" @click="sendReply" />
              </div>
              <p v-if="replyError" class="mt-2 text-sm text-[#be3535]">{{ replyError }}</p>
            </footer>
          </template>
        </section>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import Button from "frappe-ui/src/components/Button/Button.vue";
import { createDoc, listDocs, saveDoc } from "../api";
import DonutChart from "../components/DonutChart.vue";
import CommentThread from "../components/CommentThread.vue";
import ActionBar from "../components/ActionBar.vue";
import Sidebar from "../components/sidebar/Sidebar.vue";
import SidebarHeader from "../components/sidebar/SidebarHeader.vue";
import SidebarItem from "../components/sidebar/SidebarItem.vue";
import SidebarSection from "../components/sidebar/SidebarSection.vue";
import SidebarCard from "../components/sidebar/SidebarCard.vue";
import SidebarCollapseToggle from "../components/sidebar/SidebarCollapseToggle.vue";
import { brandLogo, deskCard, workspaceMenu } from "../components/sidebar/context";

const props = defineProps({ name: String });
const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);
const collapsed = ref(false);
const showList = ref(true);
const loading = ref(false);
const saving = ref(false);
const creating = ref(false);
const error = ref("");
const createError = ref("");
const replyError = ref("");
const draft = ref("");
const reply = ref("");
const tickets = ref([]);
const comments = ref([]);
const mailbox = ref("open");
const ticketType = ref("All");

const types = ["All", "Complaint", "Query", "Billing", "Document Issue", "Certification Delay", "Sample / Lab", "Portal / Access", "Other"];
const boxes = {
  open: ["Open", "In Progress"],
  waiting: ["Waiting on Customer"],
  resolved: ["Resolved"],
  closed: ["Closed"],
};

const mailboxes = computed(() => [
  { key: "open", label: "Inbox", icon: "inbox", count: count(boxes.open) },
  { key: "waiting", label: "Waiting", icon: "clock", count: count(boxes.waiting) },
  { key: "resolved", label: "Resolved", icon: "check-circle", count: count(boxes.resolved) },
  { key: "closed", label: "Closed", icon: "archive", count: count(boxes.closed) },
]);
const statusMenu = [
  { label: "In progress", icon: "clock", onClick: () => setStatus("In Progress") },
  { label: "Waiting on customer", icon: "pause-circle", onClick: () => setStatus("Waiting on Customer") },
];
const thread = computed(() => {
  if (!current.value) return [];
  const opening = {
    id: `ticket-${current.value.name}`,
    name: current.value.owner || current.value.customer || "Ticket",
    text: plain(current.value.description) || "No description.",
    time: ago(current.value.modified),
  };
  const notes = comments.value.map((note) => ({
    id: note.name,
    name: note.owner || "Note",
    text: plain(note.content),
    time: ago(note.creation),
  }));
  return [opening, ...notes];
});
const statusSlices = computed(() => {
  const counts = {};
  tickets.value.forEach((ticket) => {
    const status = ticket.status || "Unknown";
    counts[status] = (counts[status] || 0) + 1;
  });
  return Object.entries(counts).map(([status, count]) => ({ status, count }));
});
const mailboxLabel = computed(() => mailboxes.value.find((box) => box.key === mailbox.value)?.label || "Inbox");
const visible = computed(() => tickets.value.filter((ticket) => {
  const statuses = boxes[mailbox.value] || [];
  const matchesBox = statuses.includes(ticket.status);
  const matchesType = ticketType.value === "All" || ticket.ticket_type === ticketType.value;
  return matchesBox && matchesType;
}));
const selectedName = computed(() => props.name || visible.value[0]?.name || "");
const current = computed(() => tickets.value.find((ticket) => ticket.name === selectedName.value) || null);

function count(statuses) {
  return tickets.value.filter((ticket) => statuses.includes(ticket.status)).length;
}
function plain(value) {
  return String(value || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
function preview(ticket) {
  const text = plain(ticket.description);
  return text.length > 180 ? `${text.slice(0, 177)}...` : text;
}
function ago(value) {
  const then = new Date(String(value || "").replace(" ", "T"));
  if (Number.isNaN(then.getTime())) return "";
  const minutes = Math.max(1, Math.round((Date.now() - then.getTime()) / 60000));
  if (minutes < 60) return minutes === 1 ? "1 minute ago" : `${minutes} minutes ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  const days = Math.round(hours / 24);
  return days === 1 ? "1 day ago" : `${days} days ago`;
}
function openTicket(ticket) {
  reply.value = "";
  replyError.value = "";
  router.push(`/support/${encodeURIComponent(ticket.name)}`);
  if (window.innerWidth < 768) showList.value = false;
}

async function loadComments(name) {
  if (!name) {
    comments.value = [];
    return;
  }
  try {
    comments.value = await listDocs(
      "Comment",
      ["name", "content", "owner", "creation", "comment_type"],
      0,
      30,
      [["reference_doctype", "=", "Helpdesk Ticket"], ["reference_name", "=", name], ["comment_type", "=", "Comment"]],
      "creation asc"
    );
  } catch {
    comments.value = [];
  }
}

async function load() {
  error.value = "";
  loading.value = true;
  try {
    tickets.value = await listDocs(
      "Helpdesk Ticket",
      ["name", "subject", "status", "ticket_type", "priority", "customer", "description", "modified", "owner"],
      0,
      80
    );
  } catch (err) {
    tickets.value = [];
    error.value = err.message;
  } finally {
    loading.value = false;
  }
}

async function setStatus(status) {
  if (!current.value) return;
  const previous = current.value.status;
  current.value.status = status;
  try {
    await saveDoc("Helpdesk Ticket", current.value.name, { status });
  } catch (err) {
    current.value.status = previous;
    replyError.value = err.message;
  }
}

async function sendReply() {
  const text = reply.value.trim();
  if (!text || !current.value) return;
  saving.value = true;
  replyError.value = "";
  try {
    await createDoc("Comment", {
      comment_type: "Comment",
      reference_doctype: "Helpdesk Ticket",
      reference_name: current.value.name,
      content: text,
    });
    reply.value = "";
    await loadComments(current.value.name);
  } catch (err) {
    replyError.value = err.message;
  } finally {
    saving.value = false;
  }
}

async function createTicket() {
  const subject = draft.value.trim();
  if (!subject) {
    createError.value = "Enter a subject.";
    return;
  }
  saving.value = true;
  createError.value = "";
  try {
    const doc = await createDoc("Helpdesk Ticket", { subject, ticket_type: "Query", status: "Open" });
    creating.value = false;
    draft.value = "";
    if (doc?.name) {
      await load();
      router.push(`/support/${encodeURIComponent(doc.name)}`);
    }
  } catch (err) {
    createError.value = err.message;
  } finally {
    saving.value = false;
  }
}

watch(() => selectedName.value, loadComments);
watch(() => route.fullPath, load, { immediate: true });
</script>

