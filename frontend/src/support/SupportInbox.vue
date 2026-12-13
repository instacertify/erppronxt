<template>
  <div class="flex h-screen bg-surface-gray-1 text-ink-gray-9">
    <button v-if="menuOpen" type="button" class="fixed inset-0 z-20 bg-black/30 md:hidden" aria-label="Close menu" @click="menuOpen = false"></button>
    <aside class="sup-side fixed inset-y-0 left-0 z-30 w-56 shrink-0 flex-col border-r border-outline-gray-1 bg-surface-white" :class="{ 'sup-side-open': menuOpen }">
      <router-link to="/" class="flex items-center gap-2 px-3 py-3" @click="menuOpen = false">
        <span class="flex size-8 items-center justify-center rounded-md bg-[#315cf5] text-sm font-bold text-white">IC</span>
        <span>
          <span class="block text-sm font-semibold">Instacertify</span>
          <span class="block text-xs text-ink-gray-5">Support</span>
        </span>
      </router-link>
      <nav class="min-h-0 flex-1 overflow-y-auto px-2 pb-4" @click="menuOpen = false">
        <button
          v-for="box in mailboxes"
          :key="box.key"
          type="button"
          class="mb-0.5 flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-surface-gray-2"
          :class="mailbox === box.key ? 'bg-surface-gray-2 font-semibold' : ''"
          @click="mailbox = box.key"
        >
          <FeatherIcon :name="box.icon" class="h-4 w-4" />
          <span class="flex-1 truncate">{{ box.label }}</span>
          <span v-if="box.count" class="text-xs text-ink-gray-5">{{ box.count }}</span>
        </button>
        <div class="mb-1 mt-4 px-2 text-xs font-semibold uppercase tracking-wide text-ink-gray-5">Types</div>
        <button
          v-for="type in types"
          :key="type"
          type="button"
          class="mb-0.5 flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-surface-gray-2"
          :class="ticketType === type ? 'bg-surface-gray-2 font-semibold' : ''"
          @click="ticketType = type"
        >
          <FeatherIcon name="tag" class="h-4 w-4" />
          <span class="truncate">{{ type }}</span>
        </button>
        <div class="mb-1 mt-4 px-2 text-xs font-semibold uppercase tracking-wide text-ink-gray-5">Workspace</div>
        <router-link to="/" class="mb-0.5 block rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2">Dashboard</router-link>
        <router-link to="/sales" class="mb-0.5 block rounded-md px-2 py-1.5 text-sm hover:bg-surface-gray-2">Sales</router-link>
      </nav>
    </aside>

    <div class="flex min-w-0 flex-1 flex-col">
      <header class="flex items-center gap-2 border-b border-outline-gray-1 bg-surface-white px-3 py-2 md:hidden">
        <button type="button" class="text-sm font-semibold text-[#315cf5]" @click="menuOpen = !menuOpen">Menu</button>
        <button type="button" class="text-sm font-semibold text-[#315cf5]" @click="showList = !showList">{{ showList ? "Reading" : "List" }}</button>
      </header>
      <div class="flex min-h-0 flex-1">
        <section v-show="showList" class="flex h-full min-h-0 w-full shrink-0 flex-col border-r border-outline-gray-1 md:w-[23rem]">
          <div class="flex items-center justify-between border-b border-outline-gray-1 px-4 py-2">
            <h1 class="text-base font-semibold">{{ mailboxLabel }}</h1>
            <Button variant="solid" icon-left="plus" @click="creating = !creating">New ticket</Button>
          </div>
          <div v-if="creating" class="border-b border-outline-gray-1 p-3">
            <input v-model="draft" placeholder="Subject" class="w-full rounded-md border border-outline-gray-2 px-2 py-1 text-sm" />
            <div class="mt-2 flex gap-2">
              <Button variant="solid" :loading="saving" @click="createTicket">Create</Button>
              <Button variant="outline" @click="creating = false">Cancel</Button>
            </div>
            <p v-if="createError" class="mt-2 text-sm text-[#be3535]">{{ createError }}</p>
          </div>
          <p v-if="error" class="m-3 rounded-lg border border-[#fecaca] bg-[#fff0f0] px-3 py-2 text-sm">{{ error }}</p>
          <div v-if="loading" class="space-y-2 p-3">
            <div v-for="n in 6" :key="n" class="h-14 animate-pulse rounded-lg bg-surface-gray-2"></div>
          </div>
          <div v-else class="min-h-0 flex-1 overflow-y-auto p-2">
            <button
              v-for="ticket in visible"
              :key="ticket.name"
              type="button"
              class="mb-1 w-full rounded-lg px-3 py-2 text-left hover:bg-surface-gray-1"
              :class="ticket.name === selectedName ? 'bg-surface-gray-2' : ''"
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
            <div class="flex items-start justify-between gap-3 border-b border-outline-gray-1 px-5 py-3">
              <div class="min-w-0">
                <h2 class="truncate text-lg font-semibold">{{ current.subject || current.name }}</h2>
                <p class="mt-1 text-sm text-ink-gray-5">
                  {{ current.customer || "No customer" }} · {{ current.ticket_type || "Ticket" }} · {{ current.priority || "Medium" }}
                </p>
              </div>
              <div class="flex shrink-0 flex-wrap justify-end gap-1">
                <Button variant="outline" @click="setStatus('In Progress')">In progress</Button>
                <Button variant="outline" @click="setStatus('Waiting on Customer')">Waiting</Button>
                <Button variant="solid" @click="setStatus('Resolved')">Resolve</Button>
              </div>
            </div>
            <div class="min-h-0 flex-1 overflow-y-auto px-5 py-4">
              <article class="rounded-lg border border-outline-gray-1 bg-surface-white p-4">
                <div class="text-sm font-semibold">{{ current.customer || current.owner || "Ticket" }}</div>
                <p class="mt-2 whitespace-pre-line text-sm text-ink-gray-8">{{ preview(current) || "No description." }}</p>
              </article>
              <article v-for="note in comments" :key="note.name" class="mt-4 border-t border-outline-gray-1 pt-4">
                <div class="flex items-baseline justify-between gap-3">
                  <span class="text-sm font-semibold">{{ note.owner || "Note" }}</span>
                  <span class="text-xs text-ink-gray-5">{{ ago(note.creation) }}</span>
                </div>
                <p class="mt-2 whitespace-pre-line text-sm text-ink-gray-8">{{ plain(note.content) }}</p>
              </article>
            </div>
            <footer class="border-t border-outline-gray-1 p-4">
              <textarea v-model="reply" rows="3" placeholder="Write a reply" class="w-full rounded-md border border-outline-gray-2 px-3 py-2 text-sm"></textarea>
              <div class="mt-2 flex justify-end">
                <Button variant="solid" :loading="saving" @click="sendReply">Reply</Button>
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
import FeatherIcon from "frappe-ui/src/components/FeatherIcon.vue";
import { createDoc, listDocs, saveDoc } from "../api";

const props = defineProps({ name: String });
const route = useRoute();
const router = useRouter();
const menuOpen = ref(false);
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
  { key: "resolved", label: "Resolved", icon: "check-circle", count: 0 },
  { key: "closed", label: "Closed", icon: "archive", count: 0 },
]);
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
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours}h`;
  return `${Math.round(hours / 24)}d`;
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

<style scoped>
.sup-side { display: none; }
.sup-side.sup-side-open { display: flex; }
@media (min-width: 768px) {
  .sup-side { display: flex; position: static; }
}
</style>
