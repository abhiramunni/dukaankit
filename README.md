# DukaanKit — Your Shop's Daily Khata, Sorted

**Live:** https://abhiramunni.github.io/dukaankit/

Daily sales and expenses, udhaar customers, stock reorder warnings and a
night-time drawer check for a small shop — all on your device. No account,
no server, nothing uploaded.

## What it does
- **Today's page** — ruled-ledger lines for sales/expenses, split by Cash/UPI/Card, with a running net.
- **Day closing** — expected drawer cash = opening + cash sales − cash expenses; count and compare (exact / extra / short), past closings saved.
- **Udhaar book** — customer balances, give/record payment on the card, copy a polite WhatsApp reminder.
- **Stock shelf** — tap quantities up/down, reorder warnings, margin per item, shelf value at cost.
- **The week** — 7-day sales vs expenses chart with totals.
- **Margin & GST helpers** — margin vs markup, profit per day/month; GST inside a price.
- 6 plain-words guides, copy today's summary, remove samples, two-tap erase.
- Cinematic intro (tap to skip, quick on return), 3-step coach, warm editorial palette, Fraunces + Inter, Ken Burns photography, localStorage only (`dukaankit_v1`).

## Hand-checked examples (seeded sample shop)
- Today: sales ₹2,100 (cash ₹1,240 + UPI ₹860), expenses ₹1,060, net ₹1,040.
- Expected drawer: ₹1,500 opening + ₹1,240 − ₹1,060 = **₹1,680**.
- Udhaar outside: ₹850 + ₹320 = **₹1,170**. Low stock: 3 items (rice, oil, tea).
- Shelf value at cost: **₹9,204**. Week: sales ₹27,120, expenses ₹10,460, net ₹16,660.
- Atta margin: (430−380)/430 = **11.6%**. GST inside ₹1,180 at 18% = ₹1,000 + ₹180.

## Run it
Open `index.html` in any browser, or visit the live link. Data lives in
localStorage — clearing site data erases the book, so copy summaries often.

## Privacy
No analytics, no account, no uploads. External requests: Google Fonts and
the two photos in this repo. Not tax or accounting advice.
