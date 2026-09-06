<img src="./asset/logo-alt.png" alt="Logo do projeto" width="70%" heigth="300" style="margin: auto 15%"/>

## Professional Utility Types for TypeScript

Tynest é uma coleção de **utilitários de tipos avançados** para TypeScript, projetada para oferecer **segurança, clareza e consistência** em projetos que dependem fortemente de tipagem estática.  

Todos os utilitários são **type-only** e exportados de `index.d.ts`, organizados em categorias como **string**, **number**, **array**, **object**, **union**, **pattern** e **guard**.  

Cada tipo trata cuidadosamente os casos de `any` e `never`, evitando ambiguidades e garantindo resultados previsíveis.

---

## ✨ Features
- **Type Guards** para validar `any`, `never` e `unknown`.  
- **String utilities** para manipulação de literais (`SplitFirst`, `Split`, etc.).  
- **Number utilities** como `Absolute` para valores numéricos e bigint.  
- **Array utilities** como `ArrayTail` para extrair elementos.  
- **Object utilities** como `OmitReadonly` para filtrar propriedades imutáveis.  
- **Union utilities** como `TypedArray` para representar coleções nativas.  

---

## 🚀 Instalação
```bash
npm install tynest
