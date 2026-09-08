<div align="center">
  <img src="./asset/logo.png" alt="Project logo" width="60%" />


  <p>
    A <strong>type-only</strong> library providing a collection of <strong>advanced type utilities</strong> for TypeScript, designed to bring <strong>safety, clarity, and consistency</strong> to projects that rely heavily on static typing.
  </p>

  <p>
    <img src="https://img.shields.io/npm/v/tysuit?color=blue" alt="npm version" />
    <img src="https://img.shields.io/npm/dm/tysuit" alt="npm downloads" />
    <img src="https://img.shields.io/npm/types/tysuit" alt="types included" />
    <img src="https://img.shields.io/github/license/Walcygleicson/tysuit" alt="license" />
  </p>
</div>

---

## Table of Contents

- [Why tysuit?](#why-tysuit)
- [Installation](#installation)
- [Usage](#usage)
- [Categories](#categories)
- [Examples](#examples)
- [Requirements](#requirements)
- [Contributing](#contributing)
- [License](#license)

---

## Why tysuit?

- **Type-only** — zero runtime footprint; the utilities exist only at compile time.
- **Careful handling of `any` and `never`** — every type avoids ambiguity and produces predictable results even in edge cases.
- **Organized by category** — utilities are internally separated by domain (array, function, object, etc.), making them easier to navigate and maintain.
- **Single import point** — every utility is accessible directly from the package root, with no need to know the internal structure:

```ts
import type { ReadonlyDeep, Primitive, NthParameter } from "tysuit";
```

---

## Installation

```bash
npm install -D tysuit
```

```bash
yarn add -D tysuit
```

```bash
pnpm add -D tysuit
```

---

## Usage

Import any utility directly from the package root:

```ts
import type { RGBTuple, Includes } from "tysuit";
```

Internally, the types are organized by category — the full list of each is available in the [Categories](#categories) section.

---

## Categories

| Category | Description |
|---|---|
| [🔢 Array](https://github.com/Walcygleicson/tysuit/tree/main/src/array) | Utilities for `array` and `tuple` manipulation |
| [🔁 Function](https://github.com/Walcygleicson/tysuit/tree/main/src/function) | Utilities for `function` manipulation |
| [🔢 Number](https://github.com/Walcygleicson/tysuit/tree/main/src/number) | Utilities for `number` and `bigint` manipulation |
| [🗃️ Object](https://github.com/Walcygleicson/tysuit/tree/main/src/object) | Utilities for `object` manipulation |
| [🔤 String](https://github.com/Walcygleicson/tysuit/tree/main/src/string) | Utilities for `string` manipulation |
| [🛡️ Guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard) | Type validation; gathers the `type-guard` utilities from the other categories |
| [📚 Union](https://github.com/Walcygleicson/tysuit/tree/main/src/union) | Type union utilities |
| [📐 Pattern](https://github.com/Walcygleicson/tysuit/tree/main/src/pattern) | Utilities for defining type constraints |
| [🧩 Logic](https://github.com/Walcygleicson/tysuit/tree/main/src/logic) | Boolean logic operations |

---

## Examples

### Constraining a tuple to a specific shape

The [RGBTuple](./src/pattern/rgb-tuple.d.ts) utility, from the [Pattern](https://github.com/Walcygleicson/tysuit/tree/main/src/pattern) category, constrains a variable to correctly accept a tuple representing an RGB color:

```ts
import type { RGBTuple } from "tysuit";

const color1: RGBTuple = [46, 139, 87];   // ✅ Sea green
const color2: RGBTuple = [0, 45, 288];    // ❌ Type '288' cannot be assigned to type 'B'. ts(2322)
const color3: RGBTuple = [0, 46];         // ❌ Source has 2 elements, but target allows only 3. ts(2322)
```

### Preventing `any` from being inserted into literal tuples

By default, TypeScript allows `any` to be inserted into a tuple composed only of literal strings, which weakens type checking:

```ts
// Restricts the tuple to contain only the names "John", "Anne", or "Petter"
type TupleWith<T extends ("John" | "Anne" | "Petter")[]> = T;

type NameTuple = TupleWith<[any, "Petter", "Anne"]>;

const ex1: NameTuple = ["Will", "Petter", "Anne"]; // ⚠️ Accepts any string in place of "John"
const ex2: NameTuple = [123, "Petter", "Anne"];    // ⚠️ Even worse: accepts any type at all
```

With the [Includes](./src/guard/includes.d.ts) utility, from the [Guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard) category, this behavior can be blocked by resolving the type to `never` whenever `any` is detected:

```ts
import type { Includes } from "tysuit";

type OnlyLiteralNames<T extends ("John" | "Anne" | "Petter")[]> =
  Includes<T, any> extends true ? never : T;

type WrongTuple = OnlyLiteralNames<[any, "Petter", "Anne"]>; // never
const ex3: WrongTuple = ["John", "Petter", "Anne"]; // ❌ Type 'string[]' cannot be assigned to type 'never'

type CorrectTuple = OnlyLiteralNames<["John", "Petter", "Anne"]>;
const ex4: CorrectTuple = ["John", "Petter", "Anne"]; // ✅ Correct
const ex5: CorrectTuple = ["Petter", "Anne", "John"]; // ❌ Expected error; literals in the wrong positions
```

---

## Requirements

- TypeScript 5.0 or higher.

---

## Contributing

Contributions are welcome. Before opening a Pull Request:

1. Check whether a related issue already exists, or open one describing the proposed change.
2. Follow the existing category structure when adding a new utility.
3. Make sure the new type correctly handles `any` and `never` cases.
4. Document the utility with JSDoc, including the `@category` tag.

---

## License

- [MIT](./LICENSE)