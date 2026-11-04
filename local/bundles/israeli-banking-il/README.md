# Israeli Banking System Bundle

Private bundle. Groups the skills from the skills-il mirror that together describe how Israeli retail banking works, from the consumer side: the bank account and its fee tracks, the separate credit-card companies, the Bank of Israel layer (prime rate, Directive 329 on mortgages, Directive 368 on open banking), the mortgage market, and the recourse when money leaves the account without permission.

## What each skill contributes

0. **Israeli Banking System** (local/skills/israeli-banking-system): the orientation layer, the map of banks, card companies, Bank of Israel, rails and consumer laws, with a routing table to the skills below. Read first.
1. **Israeli Bank Connector**: read-only access to the accounts through israeli-bank-mcp; the field semantics of a scraped transaction (chargedAmount vs originalAmount, pending lines, instalments), the one-year history caps, and the Financial Information Service Law 2021 section 60 boundary.
2. **Israeli Consumer Fee Fighter**: the fee-track system (maslul amlot basic / extended), what a card cancellation and a standing-charge cancellation legally require, the one-click bank switch (maavar beklik), and the 2026/2027 fee reform (circular 06-2851).
3. **Israeli Mortgage Comparator**: mortgage tracks (prime, fixed, CPI-linked, variable), Bank of Israel Directive 329 limits (LTV, payment-to-income, the one-third variable cap), refinancing and the fees around it.
4. **Israeli Budget Planner**: the household rates layer, prime rate, savings vehicles (pikadon, kupat gemel lehashkaa, keren hishtalmut), arnona, payroll deductions.
5. **BOI Economic Data**: the Bank of Israel and CBS APIs: interest-rate decisions, representative exchange rates (shaar yatzig), CPI.
6. **Israeli Smart Saver**: the credit-card companies (Isracard, Max, Cal, Amex) and how their perks, clubs and cashback stack.
7. **Israeli Bank Reconciliation**: bank and card statement formats, the scraping-risk reference and the licensed aggregator route, matching rules between bank lines and accounting records.
8. **Israeli Scam Detector**: unauthorised charge vs authorised-push-payment fraud, who to call first, Payment Services Law deadlines, escalation to the Bank of Israel Public Inquiries Unit.

## Adjacent, not included by default

- `security-compliance/israeli-cyber-regulations`: Bank of Israel Directive 364 (the banks' own cyber obligations). Regulatory, not consumer.
- `tax-and-finance/israeli-payment-orchestrator` plus the Cardcom / Tranzila / Grow / Pelecard gateway skills: the merchant acquiring side of the same card rails.
- `tax-and-finance/israeli-pension-advisor`: the long-term savings system next to the bank account.
- `legal-tech/israeli-hotzaa-lapoal-debtor`: what happens on the debt-enforcement side when an account is attached.
- `mcps/boi-exchange-mcp`: an MCP for the BOI exchange-rate API, if you would rather have the rates as a tool than a script.

## Note

Informational. Not a substitute for a licensed mortgage, pension or financial advisor on a specific decision.
