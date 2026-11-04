---
name: israeli-banking-system
description: "Not financial or legal advice. Orientation layer for how the Israeli retail banking system is built and who does what: the five banking groups and the digital banks, the separated credit-card companies (Isracard, Max, Cal, Amex) and the Strum law, the Bank of Israel as rate-setter and supervisor (prime = BOI rate + 1.5, Directives 329 / 364 / 368), the payment rails (Masav, Zahav, Shva, cheques, Bit / PayBox), the consumer laws (Payment Services Law 2019, Credit Data Law 2016, Financial Information Service Law 2021, fee-track regulation, one-click bank switching), and the vocabulary (ovr, misgeret, hora'at keva, tashlumim, pikadon). Use when a user asks how Israeli banks, credit cards, overdrafts, bank fees, mortgages, open banking or the Bank of Israel work, why a statement looks the way it does, or which skill to use for a concrete banking task. Routes to the specialised skills in the israeli-banking-il bundle for computations and procedures. Do NOT use for payroll, taxes, pensions or payment-gateway integration."
---

# Israeli Banking System

## Legal notice
Informational orientation. Not financial, mortgage, pension or legal advice, and not a substitute for the Bank of Israel's own publications or a licensed advisor on a specific decision. Several facts below move (ownership of the card companies, the policy rate, fee-reform phases): the "Verify before quoting" list says which ones to fetch fresh.

## Problem
A user's question about an Israeli bank statement, an overdraft, a card charge or a mortgage usually fails on vocabulary and structure, not on arithmetic: the credit card is not issued by the bank that shows the charge, the "loan" on the statement is a card instalment plan, the interest on the overdraft is quoted off a rate the user has never heard of, and the regulator is a central bank, not a consumer agency. This skill gives the agent the map, then hands the computation to the right specialised skill.

## The map, in layers

**Layer 0: Bank of Israel (בנק ישראל, BOI).** Central bank and, through the Supervisor of Banks (המפקח על הבנקים), the prudential and conduct regulator of banks and of the card companies' banking-type activity. Sets the policy rate (ריבית בנק ישראל) eight times a year. Publishes the Proper Conduct of Banking Business Directives (הוראות ניהול בנקאי תקין): 329 (housing loans), 364 (cyber), 368 (open banking) are the ones a consumer-facing agent meets. Runs the Public Inquiries Unit (היחידה לפניות הציבור), the escalation point after a bank refuses a complaint. The Capital Market, Insurance and Savings Authority (רשות שוק ההון) regulates the insurers and pension bodies that now own two of the three card companies, and licenses non-bank lenders; the Israel Securities Authority licenses financial-information service providers (open-banking aggregators).

**Layer 1: The banks.** Five banking groups hold almost the whole retail market: Hapoalim (הפועלים), Leumi (לאומי), Discount (דיסקונט, with Mercantile), Mizrahi-Tefahot (מזרחי-טפחות, which absorbed Union/Igud in 2020-2022, and holds Bank Yahav), and First International / FIBI (הבינלאומי, with Otsar HaHayal, Massad, Pagi). Smaller: Bank of Jerusalem (ירושלים). Digital: OneZero (launched 2022, the first new bank licence in decades), Esh Bank (licensed later, verify status). Market concentration is the reason behind most of the consumer regulation below.

**Layer 2: The card companies (חברות כרטיסי האשראי).** Three domestic issuers-acquirers plus Amex: Isracard (ישראכרט, also issues Amex in Israel), Max (מקס, formerly Leumi Card), Cal (כאל, Israel Credit Cards, also Diners). The Strum committee and the 2017 law (חוק שטרום, Increasing Competition and Reducing Concentration in the Banking Market) forced Hapoalim and Leumi to divest Isracard and Leumi Card; Max was renamed on separation. Ownership since then (verify before quoting): Max was bought by Clal Insurance (2024); a controlling stake in Isracard went to Delek Group / Tshuva with a BOI control permit (2025); Cal is still 72% Discount / 28% FIBI, a sale to a Horesh-Harel consortium signed in 2025 stalled in 2026, and the statutory divestment deadline was pushed to 2027. The important consumer consequence: the bank account and the card are two different companies with two different statements, two different customer-service lines, and two different data feeds, and the bank statement shows the card bill as one monthly line.

**Layer 3: Rails.** Masav (מס"ב) is the ACH for direct debits (הוראת קבע) and credit transfers, settled next business day; Zahav (זה"ב) is the RTGS for immediate transfers; Shva (שב"א) switches card transactions between acquirers and issuers; the paper cheque (צ'ק / שיק) is still a live instrument, especially for rent and for landlords' security; Bit (ביט, Hapoalim) and PayBox (פייבוקס, Discount) are P2P apps that debit a card or account. Transfers between banks that are not RTGS clear on business days only, and the Israeli business week is Sunday to Thursday, with Friday a half day in some branches and no clearing on Shabbat and holidays.

## How the account behaves

- **Overdraft is the default credit product.** Most salaried accounts carry an approved overdraft frame (מסגרת אשראי, misgeret). A negative balance inside the frame is ordinary; the interest is quoted as prime plus a spread, charged quarterly, and tiered by how much of the frame is used. Going past the frame (חריגה) triggers a penalty rate and can bounce debits. A negative balance on a scraped account ("balance: -20777") is therefore an overdraft, not an error.
- **Prime (ריבית הפריים) = BOI policy rate + 1.5 percentage points**, by convention across all banks. Overdrafts, most consumer loans and the prime mortgage track are priced off it, so every BOI decision reaches the household within the quarter. Fetch the current rate with boi-economic-data; do not state it from memory.
- **Fee tracks (מסלולי עמלות).** Since 2014 every bank must offer fixed-price tracks: basic (מסלול בסיסי, a capped number of teller and self-service operations) and extended (מסלול מורחב). Most customers never opted in and pay per operation. A fee reform (circular 06-2851) is phasing in from late 2026 into 2027. israeli-consumer-fee-fighter has the track comparison and the switch letters.
- **Standing orders (הוראת קבע, hora'at keva) come in two kinds**: a bank direct debit through Masav (cancelled at the bank) and a card standing charge (הרשאה לחיוב בכרטיס, cancelled at the card company). The same word is used for both, so ask which statement the charge appears on.
- **Switching banks is one request (מעבר בנק בקליק, since 2021)**: the new bank pulls the account, standing orders and salary routing within about a week. The BOI pushed it to counter concentration.
- **No formal deposit insurance.** Israel has no statutory deposit-insurance scheme; stability rests on supervision and on the state's track record of backing banks. Do not tell a user their deposit is "insured up to X".

## How the card behaves

- **The card is a line of credit against the issuer, settled from the bank once a month** on the charge date (מועד החיוב, usually the 2nd, 10th or 15th). Until then purchases are pending; the bank sees nothing. A scraped card feed therefore shows pending lines with the purchase date and completed lines with a processedDate in the next cycle.
- **Instalments (תשלומים, tashlumim)** are the Israeli norm for anything over a few hundred shekels: the merchant splits the price into N interest-free monthly charges, and the card company reports each one as its own line ("payment 3 of 10"). Credit instalments (קרדיט) carry interest. Card companies also sell direct loans that appear on the card statement under plan names like הלוואה ברגע; a parser that does not know a plan name will choke on it.
- **Interest-free instalments inflate what the user "owes".** Balance on the card statement is the next bill, not the outstanding commitment; the remaining instalments are the real liability.
- **Clubs and co-branded cards** (Shufersal, Fly Card, Super-Pharm, Fox and the like) are the main competitive lever between the three issuers; a club changing issuer moves hundreds of thousands of cards at once. israeli-smart-saver covers the perk logic.
- **Unauthorised use** is governed by the Payment Services Law 2019 (חוק שירותי תשלום): report first, then the law caps the customer's exposure and puts the burden on the issuer. israeli-scam-detector has the sequence and the deadlines; do not quote caps from memory.

## Credit and data

- **The credit register.** The Credit Data Law 2016 created a BOI-run register (מאגר נתוני אשראי, live since 2019) that collects loan and overdraft behaviour from banks and card companies. Consumers can pull their own report and opt out of sharing; lenders price off it. A declined loan or a shrunk misgeret often traces to it.
- **Open banking.** The Financial Information Service Law 2021 (in force June 2022) and BOI Directive 368 define an official API channel (Berlin Group NextGenPSD2 with Israeli adaptations) open only to ISA-licensed providers. Section 60 prohibits providing a financial-information service to others by logging in with the customer's own credentials. israeli-bank-scrapers, which israeli-bank-connector and israeli-bank-reconciliation use, is the self-service route, not the licensed one; the scraping-risk reference in israeli-bank-reconciliation covers the exposure.
- **Mortgages (משכנתא)** are a bank product, almost never a card-company one, priced as a mix of tracks (prime, fixed unlinked, fixed CPI-linked, variable) under Directive 329's limits on loan-to-value, payment-to-income and the variable-rate share. israeli-mortgage-comparator does the comparison; israeli-budget-planner has the household rate table.

## Routing table

| User asks about | Use |
|---|---|
| Their actual transactions, balances, spending by category | israeli-bank-connector |
| Which fee track, cancelling a card or a hora'at keva, switching banks, the fee reform | israeli-consumer-fee-fighter |
| Mortgage tracks, monthly payment, Directive 329 limits, refinancing | israeli-mortgage-comparator |
| Household budget, prime rate effect, savings vehicles (pikadon, gemel lehashkaa) | israeli-budget-planner |
| Current BOI rate, exchange rate, CPI, rate history | boi-economic-data |
| Card perks, clubs, cashback, subscription audit | israeli-smart-saver |
| Matching bank lines to invoices, statement formats, scraping vs licensed route | israeli-bank-reconciliation |
| A charge they did not make, a transfer they were tricked into | israeli-scam-detector |
| Attachment of the account by enforcement (עיקול), debt enforcement | israeli-hotzaa-lapoal-debtor (not in bundle) |
| The banks' own cyber duties, Directive 364 | israeli-cyber-regulations (not in bundle) |
| Accepting card payments as a merchant | israeli-payment-orchestrator and the gateway skills (not in bundle) |

## Reading a statement: quick decoder
- ח"ן / חשבון: account. יתרה: balance. מסגרת: overdraft frame. חיוב: debit. זיכוי: credit.
- הו"ק / הוראת קבע: standing order. העברה: transfer. משכורת: salary. ריבית: interest. עמלה: fee.
- A single monthly line named ישראכרט / מקס / כאל / לאומי קארד on the bank statement is the card bill; the itemised purchases live at the card company.
- תשלום 3 מתוך 10: instalment 3 of 10. קרדיט: interest-bearing instalments. הלוואה: a loan line (often a card-company loan).
- פיקדון / פק"מ: a term deposit; money moving to it is savings, not spending.
See references/glossary.md for the full Hebrew / English / transliteration list.

## Verify before quoting
Fetch fresh, never from memory: the BOI policy rate and prime (boi-economic-data); who currently controls Isracard, Max and Cal; the stage of the fee reform; Directive 329 numeric limits; Payment Services Law liability caps; whether Esh Bank is operating. Everything structural above (who regulates whom, how the rails work, how instalments and overdrafts behave) is stable.

## Gotchas
- Two statements, two companies: card questions go to the card company, account questions to the bank. The bank cannot cancel a card standing charge and the card company cannot see the overdraft.
- The word הלוואה on a card statement is usually a card-company loan, not a bank loan; it is repaid through the card bill.
- "Balance" on a card feed is the next bill; outstanding instalments are the real debt.
- Business days are Sunday-Thursday; a transfer sent Friday afternoon lands Sunday at the earliest unless it went through Zahav.
- Hebrew in scraped descriptions is often truncated or transliterated ("KIOSK 21"); do not infer a merchant category from a fragment.
- Never assume deposit insurance, and never describe the scraper route as the official open-banking channel.

## Reference Links
| Source | URL | What to check |
|---|---|---|
| Bank of Israel, Banking Supervision | https://www.boi.org.il/en/economic-roles/banking-supervision/ | Directives, consumer pages, Public Inquiries Unit |
| BOI interest-rate decisions | https://www.boi.org.il/en/economic-roles/monetary-policy/interest-rate-decisions/ | Policy rate; prime is this + 1.5 |
| Proper Conduct of Banking Business Directives | https://www.boi.org.il/en/roles/supervisionregulation/proper-conduct-of-banking-business-directives/ | 329, 364, 368 texts |
| Bank switching (מעבר בנק בקליק) | https://www.boi.org.il/en/consumer-information/switching-banks/ | Current procedure |
| Credit data register | https://www.creditdata.org.il/ | Own report, opt-out |
| Financial Information Service Law, 2021 | https://fs.knesset.gov.il/24/law/24_lsr_611801.pdf | Section 60 wording |
| Masav | https://www.masav.co.il/ | Direct-debit and transfer clearing |
| Shva | https://www.shva.co.il/ | Card switch |
| Isracard | https://www.isracard.co.il/ | Issuer site |
| Max | https://www.max.co.il/ | Issuer site |
| Cal | https://www.cal-online.co.il/ | Issuer site |
| Globes, Strum-law and card-company sales coverage | https://en.globes.co.il/ | Ownership changes |
