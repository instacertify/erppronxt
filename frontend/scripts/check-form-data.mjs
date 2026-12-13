import { changedValues, createPayload, messageFromBody } from "../src/form-data.js";

const locked = new Set(["status", "grand_total"]);

const untouched = changedValues({ lead_name: "Asha", status: "Open" }, { lead_name: "Asha", status: "Open" }, ["lead_name", "status"], locked);
if (Object.keys(untouched).length !== 0) throw new Error("unchanged form must not be saved");

const wiped = changedValues({}, { lead_name: "Asha", email_id: "a@b.com" }, ["lead_name", "email_id"], locked);
if (wiped.lead_name !== "" || wiped.email_id !== "") {
  throw new Error("an empty form is different from the saved record and must not be sent before load");
}

const edited = changedValues({ lead_name: "Asha Rao", status: "Lost" }, { lead_name: "Asha", status: "Open" }, ["lead_name", "status"], locked);
if (edited.lead_name !== "Asha Rao" || "status" in edited) throw new Error("only the edited unlocked field should be sent");

const payload = createPayload(
  [{ fieldname: "customer_name" }, { fieldname: "customer_group" }],
  { customer_name: "  North Lab  ", customer_group: "Commercial", lead_name: "leftover" }
);
if (payload.customer_name !== "North Lab" || payload.customer_group !== "Commercial" || "lead_name" in payload) {
  throw new Error("create should send only this form, trimmed");
}

const traceback = "Traceback (most recent call last):\n  File \"app.py\", line 1";
const server = JSON.stringify([JSON.stringify({ message: "Customer Group <b>Nope</b> is not valid." })]);
const friendly = messageFromBody({ exception: traceback, _server_messages: server }, 417);
if (friendly !== "Customer Group Nope is not valid.") throw new Error("server message should win: " + friendly);

const ugly = messageFromBody({ exception: traceback, exc_type: "ValidationError" }, 417);
if (ugly.includes("Traceback") || ugly.includes("ValidationError")) throw new Error("traceback must stay off the page: " + ugly);

const signedOut = messageFromBody({}, 403);
if (signedOut !== "Sign in to the desk to load these records.") throw new Error(signedOut);

console.log("form-data checks passed");
