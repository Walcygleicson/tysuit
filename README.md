<div align="center">
  <img src="./asset/logo2.png" alt="Logo do projeto" width="60%" />

  <!-- <h1>tysuit</h1> -->

  <p>
    Uma biblioteca <strong>type-only</strong> com uma coleção de <strong>utilitários de tipos avançados</strong> para TypeScript, projetada para oferecer <strong>segurança, clareza e consistência</strong> em projetos que dependem fortemente de tipagem estática.
  </p>

  <p>
    <img src="https://img.shields.io/npm/v/tysuit?color=blue" alt="npm version" />
    <img src="https://img.shields.io/npm/dm/tysuit" alt="npm downloads" />
    <img src="https://img.shields.io/npm/types/tysuit" alt="tipos incluídos" />
    <img src="https://img.shields.io/github/license/Walcygleicson/tysuit" alt="licença" />
  </p>
</div>

---

## Índice

- [Por que tysuit?](#por-que-tysuit)
- [Instalação](#instalação)
- [Uso](#uso)
- [Categorias](#categorias)
- [Exemplos](#exemplos)
- [Requisitos](#requisitos)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

---

## Por que tysuit?

- **Type-only** — zero impacto em runtime; os utilitários existem apenas em tempo de compilação.
- **Tratamento cuidadoso de `any` e `never`** — cada tipo evita ambiguidades e produz resultados previsíveis mesmo nos casos-limite.
- **Organização por categoria** — os utilitários são separados internamente por domínio (array, função, objeto, etc.), facilitando a navegação e a manutenção.
- **Importação única** — todos os utilitários são acessíveis diretamente da raiz do pacote, sem a necessidade de conhecer a estrutura interna:

```ts
import type { ReadonlyDeep, Primitive, NthParameter } from "tysuit";
```

---

## Instalação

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

## Uso

Importe qualquer utilitário diretamente da raiz do pacote:

```ts
import type { RGBTuple, Includes } from "tysuit";
```

Internamente, os tipos são organizados por categoria — a listagem completa de cada uma está disponível na seção [Categorias](#categorias).

---

## Categorias

| Categoria | Descrição |
|---|---|
| [🔢 Array](https://github.com/Walcygleicson/tysuit/tree/main/src/array) | Manipulação de `array` e `tupla` |
| [🔁 Function](https://github.com/Walcygleicson/tysuit/tree/main/src/function) | Manipulação de `funções` |
| [🔢 Number](https://github.com/Walcygleicson/tysuit/tree/main/src/number) | Manipulação de `number` e `bigint` |
| [🗃️ Object](https://github.com/Walcygleicson/tysuit/tree/main/src/object) | Manipulação de `objetos` |
| [🔤 String](https://github.com/Walcygleicson/tysuit/tree/main/src/string) | Manipulação de `strings` |
| [🛡️ Guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard) | Validação de tipos; reúne os utilitários `type-guard` das demais categorias |
| [📚 Union](https://github.com/Walcygleicson/tysuit/tree/main/src/union) | União de tipos |
| [📐 Pattern](https://github.com/Walcygleicson/tysuit/tree/main/src/pattern) | Definição de restrições de tipos |
| [🧩 Logic](https://github.com/Walcygleicson/tysuit/tree/main/src/logic) | Operações lógicas booleanas |

---

## Exemplos

### Restringindo uma tupla a um formato específico

O utilitário `RGBTuple`, da categoria [Pattern](https://github.com/Walcygleicson/tysuit/tree/main/src/pattern), restringe uma variável a receber corretamente uma tupla que representa uma cor RGB:

```ts
import type { RGBTuple } from "tysuit";

const color1: RGBTuple = [46, 139, 87];   // ✅ Cor verde oceano
const color2: RGBTuple = [0, 45, 288];    // ❌ Type '288' cannot be assigned to type 'B'. ts(2322)
const color3: RGBTuple = [0, 46];         // ❌ Source has 2 elements, but target allows only 3. ts(2322)
```

### Impedindo a inserção de `any` em tuplas literais

Por padrão, o TypeScript permite que `any` seja inserido em uma tupla composta apenas por strings literais, o que enfraquece a checagem de tipos:

```ts
// Restringe a tupla a conter apenas os nomes "John", "Anne" ou "Petter"
type TupleWith<T extends ("John" | "Anne" | "Petter")[]> = T;

type NameTuple = TupleWith<[any, "Petter", "Anne"]>;

const ex1: NameTuple = ["Will", "Petter", "Anne"]; // ⚠️ Aceita qualquer string na posição de "John"
const ex2: NameTuple = [123, "Petter", "Anne"];    // ⚠️ Pior ainda: aceita qualquer tipo
```

Com o utilitário `Includes`, da categoria [Guard](https://github.com/Walcygleicson/tysuit/tree/main/src/guard), é possível bloquear esse comportamento resolvendo o tipo para `never` sempre que `any` for detectado:

```ts
import type { Includes } from "tysuit";

type OnlyLiteralNames<T extends ("John" | "Anne" | "Petter")[]> =
  Includes<T, any> extends true ? never : T;

type WrongTuple = OnlyLiteralNames<[any, "Petter", "Anne"]>; // never
const ex3: WrongTuple = ["John", "Petter", "Anne"]; // ❌ O tipo 'string[]' não pode ser atribuído ao tipo 'never'

type CorrectTuple = OnlyLiteralNames<["John", "Petter", "Anne"]>;
const ex4: CorrectTuple = ["John", "Petter", "Anne"]; // ✅ Correto
const ex5: CorrectTuple = ["Petter", "Anne", "John"]; // ❌ Literais nas posições erradas
```

---

## Requisitos

- TypeScript 5.0 ou superior *(ajuste conforme a versão mínima realmente testada no projeto)*

---

## Contribuindo

Contribuições são bem-vindas. Antes de abrir um Pull Request:

1. Verifique se já existe uma *issue* relacionada ou abra uma descrevendo a mudança proposta.
2. Siga a estrutura de categorias existente ao adicionar um novo utilitário.
3. Garanta que o novo tipo trate corretamente os casos de `any` e `never`.
4. Documente o utilitário com JSDoc, incluindo a tag `@category`.

---

## Licença

*(definir a licença do projeto — MIT é o padrão mais comum para bibliotecas open-source deste tipo)*