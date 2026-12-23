# Responsive Banking UI: study guide

For revising the project before an interview. A [PDF version](GUIDE.pdf) is next to this file.

## In one minute

Money on a screen has to be exact and easy to read on a phone.

**Built with:** HTML5, CSS Grid, JavaScript modules, Node test runner

## How it flows

```mermaid
flowchart LR
    N0["<b>Amount typed</b><br/>1,500.50"]
    N1["<b>toPaise</b><br/>text becomes 150050 paise"]
    N2["<b>apply</b><br/>checks the balance and limit"]
    N3["<b>New account</b><br/>old one is never changed"]
    N4["<b>render</b><br/>balance and history"]
    N5["<b>localStorage</b><br/>kept after refresh"]
    N0 --> N1 --> N2 --> N3 --> N4 --> N5
```

## The parts and how they connect

| Part | What it is |
|---|---|
| Frontend | One responsive page. |
| Backend | None. It is a demo. |
| Data | localStorage in the visitor's browser. |
| Connection | account.js holds the rules, app.js connects them to the page. |

## Read the code in this order

1. `account.js`: all the rules, without page code
2. `account.test.mjs`: tests for those rules
3. `app.js`: events and drawing

## Basics to know

| Term | Meaning |
|---|---|
| **Integer paise** | 0.1 + 0.2 is not 0.3 in floating point, so money is counted in paise. |
| **Pure function** | Same input, same output, nothing else changes. Easy to test. |
| **Media query** | CSS that applies only at certain screen sizes. |
| **ES module** | A file that exports functions for others to import. |

## Interview questions

**Why store paise?**

Whole numbers are exact. Rupees with decimals collect rounding errors.

**Why split account.js from app.js?**

The rules can be tested without a browser.

## Where this is used

The same exact-money rule applies in every bank and shop.

## What to improve next

- **Backend:** Keep the balance on a server, where users cannot edit it.
- **Transfers:** Add a second account and move money between them.

## What to learn

- [ ] Pure functions
- [ ] CSS Grid
- [ ] Unit testing
- [ ] Browser storage
