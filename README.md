# 🇮🇳 bharat-utils

**Tiny, zero-dependency helpers for Indian developers.** Validate PAN, GSTIN, IFSC, UPI and Aadhaar formats, format ₹ in lakh and crore, work with Indian financial years, and more.

[![CI](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/Yogeshwaran73/bharat-utils/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-green)
![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)

Languages: English

> 🙌 **First-time contributors welcome!** Every function below is a small, self-contained [good first issue](https://github.com/Yogeshwaran73/bharat-utils/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22). Most take 10–20 minutes. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Install

```bash
npm install @yogeshwarans7/bharat-utils
```

## Usage

```ts
import { isValidPincode, isValidPAN, formatINR, getFinancialYear } from "@yogeshwarans7/bharat-utils";

isValidPincode("110001");          // true
isValidPAN("ABCDE1234F");          // true
formatINR(1234567);                // "₹12,34,567.00"
getFinancialYear(new Date());      // "FY 2026-27"
```

## Functions

| Function | What it does | Status |
|---|---|---|
| `isValidPincode` | Validate a 6-digit Indian PIN code | ✅ Done |
| `isValidPAN` | Validate PAN card format | 🚧 [#1](https://github.com/Yogeshwaran73/bharat-utils/issues/1) |
| `isValidGSTIN` | Validate GST number including checksum | 🚧 [#2](https://github.com/Yogeshwaran73/bharat-utils/issues/2) |
| `isValidIFSC` | Validate bank IFSC code | 🚧 [#3](https://github.com/Yogeshwaran73/bharat-utils/issues/3) |
| `isValidIndianMobile` | Validate Indian mobile numbers | 🚧 [#4](https://github.com/Yogeshwaran73/bharat-utils/issues/4) |
| `isValidAadhaar` | Validate Aadhaar format with Verhoeff checksum | 🚧 [#5](https://github.com/Yogeshwaran73/bharat-utils/issues/5) |
| `isValidUPI` | Validate UPI ID format | 🚧 [#6](https://github.com/Yogeshwaran73/bharat-utils/issues/6) |
| `isValidVehicleNumber` | Validate vehicle registration numbers | 🚧 [#7](https://github.com/Yogeshwaran73/bharat-utils/issues/7) |
| `isValidVoterID` | Validate Voter ID (EPIC) format | 🚧 [#8](https://github.com/Yogeshwaran73/bharat-utils/issues/8) |
| `isValidTAN` | Validate TAN format | 🚧 [#9](https://github.com/Yogeshwaran73/bharat-utils/issues/9) |
| `isValidCIN` | Validate company CIN format | 🚧 [#10](https://github.com/Yogeshwaran73/bharat-utils/issues/10) |
| `isValidHSN` | Validate HSN/SAC code format | 🚧 [#11](https://github.com/Yogeshwaran73/bharat-utils/issues/11) |
| `formatINR` | Format numbers as Indian Rupees | 🚧 [#12](https://github.com/Yogeshwaran73/bharat-utils/issues/12) |
| `toLakhCrore` | Convert numbers to lakh/crore words | 🚧 [#13](https://github.com/Yogeshwaran73/bharat-utils/issues/13) |
| `numberToWordsIndian` | Number to words (Indian system) | 🚧 [#14](https://github.com/Yogeshwaran73/bharat-utils/issues/14) |
| `toDevanagariDigits` | Convert 0-9 to Devanagari digits | 🚧 [#15](https://github.com/Yogeshwaran73/bharat-utils/issues/15) |
| `fromDevanagariDigits` | Convert Devanagari digits to 0-9 | 🚧 [#16](https://github.com/Yogeshwaran73/bharat-utils/issues/16) |
| `formatIndianMobile` | Pretty-print Indian mobile numbers | 🚧 [#17](https://github.com/Yogeshwaran73/bharat-utils/issues/17) |
| `maskAadhaar` | Mask Aadhaar numbers for display | 🚧 [#18](https://github.com/Yogeshwaran73/bharat-utils/issues/18) |
| `maskPAN` | Mask PAN numbers for display | 🚧 [#19](https://github.com/Yogeshwaran73/bharat-utils/issues/19) |
| `formatIndianDate` | Format dates as DD/MM/YYYY | 🚧 [#20](https://github.com/Yogeshwaran73/bharat-utils/issues/20) |
| `STATES` | List of Indian states and union territories | 🚧 [#21](https://github.com/Yogeshwaran73/bharat-utils/issues/21) |
| `getStateFromGSTIN` | Get state name from a GSTIN | 🚧 [#22](https://github.com/Yogeshwaran73/bharat-utils/issues/22) |
| `getStateFromVehicleNumber` | Get state from a vehicle number | 🚧 [#23](https://github.com/Yogeshwaran73/bharat-utils/issues/23) |
| `getBankFromIFSC` | Get bank name from IFSC prefix | 🚧 [#24](https://github.com/Yogeshwaran73/bharat-utils/issues/24) |
| `toIST` | Convert a Date to an IST ISO string | 🚧 [#25](https://github.com/Yogeshwaran73/bharat-utils/issues/25) |
| `getFinancialYear` | Get the Indian financial year label | 🚧 [#26](https://github.com/Yogeshwaran73/bharat-utils/issues/26) |
| `getFYQuarter` | Get the Indian financial-year quarter | 🚧 [#27](https://github.com/Yogeshwaran73/bharat-utils/issues/27) |

## Privacy

Every check here is a **format check that runs locally**. Nothing is sent anywhere, and nothing checks whether a PAN, Aadhaar or GSTIN actually exists. Never put real personal ID numbers in tests or issues.

## Contributing

We'd love your help. Read [CONTRIBUTING.md](CONTRIBUTING.md), pick an open issue, and send a PR.

## Contributors

Thanks to everyone who has contributed! ✨

<a href="https://github.com/Yogeshwaran73/bharat-utils/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Yogeshwaran73/bharat-utils" />
</a>

## License

MIT
