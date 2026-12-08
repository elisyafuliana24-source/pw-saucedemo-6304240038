# Pengujian E2E Swag Labs dengan Playwright

![Playwright Tests](https://github.com/elisyafuliana24-source/pw-saucedemo-6304240038/actions/workflows/playwright.yml/badge.svg)

Test end-to-end aplikasi [Swag Labs](https://www.saucedemo.com) menggunakan Playwright. Test dijalankan otomatis oleh GitHub Actions di Chromium, Firefox, dan WebKit pada setiap push ke `main` dan setiap pull request.

## Menjalankan test di lokal

Kebutuhan: Node.js versi LTS dan Git.

```bash
git clone https://github.com/elisyafuliana24-source/pw-saucedemo-6304240038.git
cd pw-saucedemo-6304240038
npm ci
npx playwright install
npx playwright test
```

| Perintah | Fungsi |
|---|---|
| `npx playwright test --project=chromium` | Menjalankan di satu browser |
| `npx playwright test --headed` | Menjalankan dengan browser terlihat |
| `npx playwright test --ui` | Membuka UI mode |
| `npx playwright show-report` | Membuka HTML report |

## Struktur folder

```
├── .github/workflows/playwright.yml   # pipeline CI
├── pages/                             # Page Object
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── InventoryPage.js
│   └── LoginPage.js
├── tests/
│   ├── 01-login-pertama.spec.js
│   ├── checkout.spec.js
│   ├── fixtures.js                    # custom fixture
│   ├── login.spec.js                  # data-driven test
│   └── problem-user.spec.js           # pencarian bug
├── playwright.config.js
└── package.json
```

## Bug yang diketahui pada problem_user

- Pengurutan harga tidak berfungsi.
- Isian Last Name masuk ke kolom First Name, sehingga checkout tidak bisa dilanjutkan.

Kedua test terkait ditandai `test.fail()` agar pipeline tetap hijau.
