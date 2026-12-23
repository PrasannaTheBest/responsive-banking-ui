/** Account rules, kept apart from the page so they can be tested. Money is stored in whole paise. */
export const LIMIT = 100_000_00;

/** "1,250.50" becomes 125050 paise. Decimals are never added as floats, because 0.1 + 0.2 is not 0.3. */
export function toPaise(text) {
  const match = /^(\d+)(?:\.(\d{1,2}))?$/.exec(String(text).replaceAll(",", "").trim());
  if (!match) throw new Error("Enter an amount such as 500 or 99.50.");
  return Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
}

export const format = (paise) => (paise / 100).toLocaleString("en-IN", { style: "currency", currency: "INR" });

/** Returns a new account. The old one is never changed. */
export function apply(account, type, paise, when = new Date().toISOString()) {
  if (paise <= 0) throw new Error("The amount must be more than zero.");
  if (paise > LIMIT) throw new Error(`The limit is ${format(LIMIT)} at a time.`);
  if (type === "withdraw" && paise > account.balance) throw new Error(`You only have ${format(account.balance)}.`);
  const balance = account.balance + (type === "deposit" ? paise : -paise);
  return { balance, history: [{ type, paise, when }, ...account.history].slice(0, 20) };
}
