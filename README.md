# Standarisasi Coding — Tugas Pengujian & Integrasi

## 📋 Deskripsi

Project latihan penerapan standar pengujian (AAA, FIRST) dan integrasi kode
(GitHub Actions CI) pada modul ShoppingCart.

## 🛠️ Teknologi

- Node.js v20
- Jest (testing)
- ESLint (linting)
- Prettier (formatting)
- GitHub Actions (CI)

## 🚀 Cara Menjalankan

```bash
npm install
npm test
npm run test:coverage
npm run lint
npm run format:check
```

## 📊 Coverage

![coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)

## 📁 Struktur

```text
src/      → source code
tests/    → unit test
.github/  → CI workflow
```

## 👤 Author

- Nama: [Aril Bagus Saputra]
- NIM: [E41251819]

## 📝 Catatan

- Semua test mengikuti struktur AAA
- Penamaan test: should [behavior] when [condition]
- Coverage target: 80%+ (tercapai: 100%)
