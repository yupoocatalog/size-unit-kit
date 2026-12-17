# size-unit-kit

Zero-dependency JavaScript/Node.js utility and CLI for international footwear size conversion, flat-lay garment chest calculations, football boot soleplate codes (`FG`/`AG`/`TF`/`IC`/`SG`/`MG`), and bag interior device-fit checks.

Maintained as an open-source helper alongside [Yupoo Catalog](https://yupooo.net/en) and our [visual product search](https://yupooo.net/en/yupoo-image-search) & [open sizing documentation](https://yupoocatalog.github.io/).

## Features

- **Zero runtime dependencies** — pure ESM JavaScript targeting Node.js 18+
- **Footwear Sizing** — ISO 9407 Mondopoint (CM) ↔ EU / UK / US Men / US Women conversion and foot-length recommendation with configurable toe allowance
- **Garment Flat-Lay Math** — Convert pit-to-pit flat chest width ↔ full circumference across `cm` and `in`
- **Football Soleplate Lookup** — Standard surface & stud definitions for `FG`, `AG`, `TF`, `IC`/`IN`, `SG`, and `MG`
- **Bag Capacity & Device Fit** — Orientation-independent clearance checks for smartphones, 11" tablets, and 13"/14"/16" laptops

## Installation

```bash
npm install size-unit-kit
```

Or run the CLI directly with `npx`:

```bash
npx size-unit-kit shoe eu 43
npx size-unit-kit foot 26.2 0.5
npx size-unit-kit chest 58 flat cm
npx size-unit-kit soleplate AG
npx size-unit-kit bag 35 26 11 laptop-14
```

### Programmatic Usage

```js
import {
  convertFootwearSize,
  recommendFootwearFromCm,
  convertGarmentChest,
  describeSoleplate,
  checkBagDeviceFit,
} from "size-unit-kit";

console.log(convertFootwearSize("eu", 42));
console.log(recommendFootwearFromCm(26.0, { allowanceCm: 0.5 }));
console.log(convertGarmentChest(58, { mode: "flat", unit: "cm" }));
console.log(describeSoleplate("TF"));
console.log(checkBagDeviceFit({ width: 34, height: 25, depth: 10 }, "laptop-14"));
```

## Run Tests

```bash
npm test
```

## Related Resources

- [Yupoo Catalog Category Directory](https://yupooo.net/en/categories)
- [Yupoo Reverse Image Search](https://yupooo.net/en/yupoo-image-search)
- [Open Methodology & Sizing Docs](https://yupoocatalog.github.io/)
- [Open Sizing Benchmarks Dataset (CC BY 4.0)](https://github.com/yupoocatalog/open-sizing-benchmarks)

## License

MIT — see [LICENSE](./LICENSE).
