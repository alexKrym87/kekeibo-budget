# Kakeibo Budget — PRO PWA foundation

## Current project assumptions
- Existing app entry: `index.html`
- Existing service worker: `service-worker.js`
- Existing localStorage key: `kakeibo`
- Repository: `kakeibo-budget`
- UI direction: dark
- Target: iPhone PWA
- Backup direction: local data + user-controlled backup; cloud sync is a later integration

## Files in this package
- `manifest.json` — PWA install metadata
- `icons/icon-192.png` — standard app icon
- `icons/icon-512.png` — high-resolution app icon
- `icons/icon-512-maskable.png` — maskable icon
- `backup.js` — JSON export/import for localStorage key `kakeibo`

## Add to the existing index.html
Inside `<head>`:
```html
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#0B0F14">
<link rel="apple-touch-icon" href="icons/icon-192.png">
```

Before `</body>`:
```html
<script src="backup.js"></script>
```

Then add two controls where appropriate:
```html
<button type="button" onclick="KakeiboBackup.downloadBackup()">Экспорт резервной копии</button>
<input type="file" accept="application/json,.json"
       onchange="KakeiboBackup.restoreBackup(this.files[0])">
```

## Important integration note
Do not overwrite the existing `index.html` or `service-worker.js` with this package.
The existing app must be checked before merging backup controls. The `backup.js` module only adds export/import; it does not provide automatic cloud sync.

## Recommended PRO architecture
1. UI layer: dashboard, transactions, categories, budgets, goals, calendar, analytics.
2. Domain layer: income/expense rules, category limits, recurring payments, savings goals.
3. Storage layer: versioned local data schema with migration support.
4. Backup layer: JSON export/import and validation.
5. Cloud layer (next stage): authenticated private backend, conflict handling, encryption policy, and sync status.
6. PWA layer: manifest, service worker, offline cache, install support.

## Suggested data model
- settings: currency, month start, theme
- accounts: cash, bank cards, savings
- transactions: date, amount, type, categoryId, accountId, note
- categories: name, group, monthlyLimit
- budgets: month, plannedIncome, plannedSavings, categoryPlans
- goals: title, targetAmount, currentAmount, targetDate
- recurringPayments: title, amount, dueDay, active
- debts: creditor, originalAmount, remainingAmount, dueDate
- snapshots: monthly totals and review answers

## Existing monthly planning values to preserve
- Income: 90,000 ₽
- Savings plan: 18,000 ₽
- Credit: 9,639.89 ₽
- Housing: 17,000 ₽
- Food: 18,000 ₽
- Training: 10,000 ₽
- Utilities: 6,000 ₽
- Transport: 1,000 ₽

Check these against the live app before changing any existing records.
