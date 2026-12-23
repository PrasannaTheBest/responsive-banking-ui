import { apply, format, toPaise } from "./account.js";

const $ = (id) => document.getElementById(id);
const KEY = "banking-ui";
const EMPTY = { balance: 0, history: [] };
let account = load();

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Number.isInteger(saved?.balance) && Array.isArray(saved.history) ? saved : EMPTY;
  } catch {
    return EMPTY;
  }
}

function render() {
  $("balance").textContent = format(account.balance);
  $("history").replaceChildren(
    ...account.history.map(({ type, paise, when }) => {
      const row = document.createElement("li");
      const label = document.createElement("span");
      const time = document.createElement("small");
      label.textContent = type === "deposit" ? "Deposit" : "Withdrawal";
      time.textContent = new Date(when).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
      label.append(time);
      row.append(label, (type === "deposit" ? "+" : "−") + format(paise));
      return row;
    }),
  );
  if (!account.history.length) $("history").textContent = "No transactions yet.";
  try { localStorage.setItem(KEY, JSON.stringify(account)); } catch { /* private browsing: works until the page closes */ }
}

$("form").addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    account = apply(account, event.submitter?.value ?? "deposit", toPaise($("amount").value));
    $("message").textContent = "Done.";
    $("amount").value = "";
    render();
  } catch (error) {
    $("message").textContent = error.message;
  }
});
$("reset").addEventListener("click", () => { account = EMPTY; $("message").textContent = ""; render(); });
render();
