# AnkaBridge

**[Open AnkaBridge in your browser](https://neutralkarki-sketch.github.io/anka-bridge/)** · No download or sign-in required.

Convert Nepali (Devanagari) digits and English (ASCII) digits in both directions. Use the offline converter for spreadsheet cells or embed the four small JavaScript functions in a form.

**नेपाली र अङ्ग्रेजी अङ्क सजिलै बदल्नुहोस्।** [अनलाइन प्रयोग गर्नुहोस्](https://neutralkarki-sketch.github.io/anka-bridge/)। इन्टरनेटबिना पनि चल्छ। फोल्डरमा रहेको `index.html` खोल्नुहोस् र आफ्नो पाठ टाँस्नुहोस्।

| Task | Input | Result |
| --- | --- | --- |
| Keep the zeroes in a student ID | विद्यार्थी नं. ००४२ | विद्यार्थी नं. 0042 |
| Keep the original punctuation | +977-01 | +९७७-०१ |
| Group a large decimal in lakhs and crores | 12,345,678.90 | १,२३,४५,६७८.९० |

[![AnkaBridge converts student number ००४२ to 0042 while keeping the leading zeros.](preview.png)](https://neutralkarki-sketch.github.io/anka-bridge/)

[Report a problem or suggest an improvement](https://github.com/neutralkarki-sketch/anka-bridge/issues/new/choose) in English or Nepali. Please use example data only.

**More free tools** — [QuoteSheet · create an NPR quotation](https://neutralkarki-sketch.github.io/cutbench/quotesheet/) · [CutBench · plan cuts](https://neutralkarki-sketch.github.io/cutbench/)

## Try it offline

1. Download the source ZIP, extract it and open **index.html** in a modern browser. No server or installation is required.
2. Choose **Text & tables** for a passage, a phone number, an ID or several spreadsheet cells. Choose the output digits above the result. The converter keeps tabs and line breaks. Browsers may normalize line endings.
3. Choose **Single number** to validate a decimal and choose a comma style.
4. Click **Copy result**. If your browser blocks clipboard access, copy the selected result manually.

For IDs, format the destination spreadsheet cells as text **before** pasting. Otherwise the spreadsheet may remove leading zeros. Paste trusted data only. This tool does not remove spreadsheet formulas.

All conversion runs locally. The demo uses no trackers, network requests or server storage. Copying places text on your device clipboard.

## Use the library

Copy `index.js` into an ES module project. No package installation is needed. Pass strings to keep all digits and decimal places intact.

```js
import { toEnglish, toNepali, normalizeDecimal, formatDecimal } from './index.js';

toEnglish('कक्षा ८, रोल ०७');  // 'कक्षा 8, रोल 07'
toNepali('Room 123');        // 'Room १२३'
normalizeDecimal(' -१,२३,४५६.०० ');  // '-123456.00'
formatDecimal('1234567.50');         // '१२,३४,५६७.५०'
formatDecimal('१२,३४,५६७.५०', { digits: 'en', grouping: 'western' });
// '1,234,567.50'
```

### Rules

- The two text functions convert only digits ०–९ or 0–9. They preserve everything else, including mixed-language prose. They do not translate words or convert dates between calendars.
- The decimal functions allow outer whitespace, an optional ASCII sign, at least one integer digit and an optional dot followed by digits. Commas must follow Nepali or Western grouping. Currency symbols, exponents and decimal commas are unsupported. A comma always denotes a group separator.
- `formatDecimal` accepts `digits` of `ne` (default) or `en` and `grouping` of `ne` (default), `western` or `none`.
- Non-string input throws `TypeError`. Invalid decimal syntax or an unsupported digit or grouping value throws `RangeError`. Decimal strings never pass through floating-point arithmetic.

## Develop

Use Node.js 24. There are no dependencies to install.

```sh
node scripts/build-demo.js
node --test
```

Edit the library in [index.js](index.js) or the converter in [the template](scripts/demo.template.html). Rebuild before committing. GitHub Actions checks the tests and verifies that the offline page matches its sources.

[Contributing and testing](CONTRIBUTING.md) · [MIT license](LICENSE)
