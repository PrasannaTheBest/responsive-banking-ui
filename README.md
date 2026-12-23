![Responsive Banking UI: Deposits and withdrawals with exact money arithmetic](docs/banner.svg)

**[Live demo](https://prasannathebest.github.io/responsive-banking-ui/)** · [Study guide](docs/GUIDE.md) · [Study guide as PDF](docs/GUIDE.pdf)

Money on a screen has to be exact and easy to read on a phone.

![Screenshot](screenshot.png)

## Features

- Deposits and withdrawals with history, kept after a refresh
- Exact arithmetic: money is counted in paise, never in decimals
- Refuses overdrafts, zero and amounts over the limit
- One column on a phone, two on a wider screen

## How it works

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

- **Frontend:** One responsive page.
- **Backend:** None. It is a demo.
- **Data:** localStorage in the visitor's browser.
- **Connection:** account.js holds the rules, app.js connects them to the page.

## Run it

```bash
python -m http.server     # then open http://localhost:8000
node --test               # tests for the account rules
```

Opening the file directly does not work, because browsers load JavaScript modules only from a server.

*First written in August 2025 as a college web development practical, and extended in December 2026.*

## License

[MIT](LICENSE)
