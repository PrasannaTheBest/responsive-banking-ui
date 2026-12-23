import assert from "node:assert/strict";
import { test } from "node:test";
import { apply, toPaise } from "./account.js";

const empty = { balance: 0, history: [] };

test("reads amounts exactly", () => {
  assert.equal(toPaise("1,250.5"), 125050);
  assert.equal(toPaise("0.10") + toPaise("0.20"), toPaise("0.30"));
  for (const bad of ["", "abc", "-5", "1.234", "1e5"]) assert.throws(() => toPaise(bad));
});

test("deposits and withdrawals change the balance and history", () => {
  const after = apply(apply(empty, "deposit", 5000), "withdraw", 2000);
  assert.equal(after.balance, 3000);
  assert.deepEqual(after.history.map((h) => h.type), ["withdraw", "deposit"]);
  assert.equal(empty.balance, 0);
});

test("refuses overdrafts, zero and amounts over the limit", () => {
  assert.throws(() => apply(empty, "withdraw", 1), /only have/);
  assert.throws(() => apply(empty, "deposit", 0));
  assert.throws(() => apply(empty, "deposit", 100_000_01));
});
