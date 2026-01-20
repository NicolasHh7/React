# ⚛️ Fundamentos de React com Next.js

Este material apresenta os **fundamentos de React utilizando Next.js**, abordando desde a criação do projeto até conceitos essenciais como componentes, rotas, propriedades e estado.


## Tech & Tools

<p align="left">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white" />
</p>

---

## 🚀 Criação do Projeto

Para criar um projeto React utilizando Next.js:

```bash
npx create-next-app@latest react-fundamentos
```

Após a criação, acesse a pasta do projeto e execute:

```bash
npm run dev
```

A aplicação estará disponível em:

👉 [http://localhost:3000](http://localhost:3000)

---

## 🧭 Estrutura de Rotas no Next.js

O Next.js trabalha com **roteamento baseado em pastas**.

### 📁 Duas abordagens principais

#### 1️⃣ App Router (Moderno — recomendado)

```txt
src/app/pedidos/page.tsx
```

➡️ Gera a rota:

```
/pedidos
```

#### 2️⃣ Pages Router (Legado)

```txt
src/pages/pedidos.tsx
```

➡️ Gera a rota:

```
/pedidos
```

> ⚠️ Qualquer arquivo dentro de `pages` vira automaticamente uma página.

---

## 🧩 Componentes React

Um **componente** é um pedaço reutilizável da interface de usuário.

### ✍️ Criando um componente

```tsx
export default function Acomodacao() {
  return (
    <div>
      <h2>Acomodação</h2>
    </div>
  )
}
```

### 📌 Conceitos importantes

* `default` → componente padrão do arquivo
* JSX → mistura de HTML + JavaScript
* Componentes **agrupam HTML, CSS e JS** em uma única unidade
* JSX é **mais rigoroso** que HTML tradicional

---

## 🔁 Componentes como Tags

Componentes podem ser usados como se fossem tags HTML:

```tsx
<Acomodacao />
```

Para executar código JavaScript dentro do JSX, usamos **chaves**:

```tsx
{variavel}
{funcao()}
```

---

## 🌳 Árvore de Componentes

No React, a interface é uma **árvore de componentes**.

* Componentes podem conter outros componentes
* Eles podem **trocar informações** entre si
* Apenas os componentes afetados são atualizados (não a tela inteira)

Isso garante **performance e organização**.

---

## 📦 Propriedades (Props)

Props são valores passados de um componente **pai** para um componente **filho**.

```tsx
<Acomodacao cidade="São Paulo" />
```

```tsx
function Acomodacao(props) {
  return <p>{props.cidade}</p>
}
```

---

## 🔄 Estado (useState)

O **estado** representa dados que podem mudar com o tempo.

```tsx
'use client'

import { useState } from "react"

export default function Exemplo() {
  const [numero, setNumero] = useState(0)

  function alterarValor(e) {
    setNumero(e.target.value)
  }

  return (
    <input type="number" onChange={alterarValor} />
  )
}
```

---

## ⚠️ 'use client'

```ts
'use client'
```

É obrigatório quando o componente:

* Usa **eventos JavaScript** (`onClick`, `onChange`)
* Usa **estado** (`useState`)
* Usa **hooks** do React

Sem isso, o componente será tratado como **Server Component**.

---

## 🧠 O papel do Next.js

* Next.js fornece a **estrutura** do projeto
* Define como rotas, páginas e componentes funcionam
* React é responsável pela **interface**

> O Next não substitui o React — ele **organiza e potencializa** o React.

---

## ▶️ Execução do Projeto (Padrão Next)

```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
# ou
bun dev
```

Abra no navegador:

👉 [http://localhost:3000](http://localhost:3000)

Edite o arquivo:

```txt
app/page.tsx
```

A página será atualizada automaticamente.

---

## 📚 Próximos Passos

* Comunicação direta e indireta entre componentes
* Renderização condicional
* Listas e keys
* Hooks fundamentais
* Server vs Client Components

---

> **React não é sobre páginas, é sobre componentes.**
> Quanto melhor você organiza sua árvore, mais poderosa sua aplicação se torna.
