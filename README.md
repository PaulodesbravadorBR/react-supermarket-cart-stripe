# 🛒 React Supermarket Cart Stripe

Projeto desenvolvido em React com foco na criação de uma aplicação de supermercado online, passando por componentes reutilizáveis, rotas, consumo de API, carrinho de compras e integração com Stripe Checkout.

Este repositório reúne **10 exercícios práticos**, organizados em etapas, mostrando a evolução do projeto desde componentes básicos até a finalização de pagamento.

---

## 🚀 Tecnologias utilizadas

* ⚛️ React
* 🧭 React Router DOM
* 🎨 CSS
* 📦 Fetch API
* 🛒 Gerenciamento de carrinho
* 💳 Stripe Checkout
* 💾 LocalStorage
* 🧠 Estado, props e eventos

---

## 📁 Estrutura dos exercícios

```txt
01-button-component
02-input-component
03-basic-routing-static-pages
04-fetching-products
05-product-details-routing
06-cart-state-management
07-add-remove-cart-products
08-cart-quantity-and-count
09-cart-page
10-stripe-checkout-integration
```

---

## 📚 Exercícios desenvolvidos

### 01 — Button Component

Criação de um componente de botão reutilizável.

O componente permite variações visuais, como botão padrão e botão com contorno, usando props para controlar classes CSS.

**Conceitos praticados:**

* Componentes React
* Props
* `children`
* Classes condicionais
* Reutilização de componentes

---

### 02 — Input Component

Criação de um componente de input reutilizável com suporte a `placeholder`, `type`, `required` e classes extras.

Também foi implementado o asterisco visual para campos obrigatórios.

**Conceitos praticados:**

* Props
* Operador spread
* Componentes reutilizáveis
* Campos obrigatórios
* Controle de atributos HTML

---

### 03 — Basic Routing Static Pages

Configuração das primeiras rotas da aplicação.

Foram criadas páginas estáticas como Home, Sobre, Produtos e Carrinho, usando React Router.

**Rotas criadas:**

```txt
/
 /sobre
 /produtos
 /carrinho
```

**Conceitos praticados:**

* `BrowserRouter`
* `Routes`
* `Route`
* `Link`
* `NavLink`
* Classe ativa em links de navegação

---

### 04 — Fetching Products

Consumo de produtos a partir de uma API externa.

Os produtos são carregados dinamicamente e exibidos em uma grade na página de produtos.

**API utilizada:**

```txt
https://react-tutorial-demo.firebaseio.com/supermarket.json
```

**Conceitos praticados:**

* `useState`
* `useEffect`
* Fetch API
* Renderização de listas
* Componente de carregamento
* Organização de cards de produto

---

### 05 — Product Details Routing

Implementação da página de detalhes de cada produto.

Cada imagem de produto passou a ser clicável, levando o usuário para uma rota dinâmica com base no ID do produto.

**Exemplo de rota:**

```txt
/produtos/2
```

Também foram criadas abas internas para detalhes, nutrição e armazenamento.

**Conceitos praticados:**

* Rotas dinâmicas
* `useParams`
* Rotas aninhadas
* `Outlet`
* `useOutletContext`
* Abas com `NavLink`
* Consumo de detalhes por API

---

### 06 — Cart State Management

Criação do estado inicial do carrinho no componente principal da aplicação.

O estado foi elevado para o componente `App`, permitindo que outros componentes recebessem o carrinho por props.

**Estado criado:**

```jsx
const [carrinho, setCarrinho] = useState([]);
```

**Conceitos praticados:**

* Elevação de estado
* Props entre componentes
* Funções callback
* Preparação para gerenciamento do carrinho
* Eventos de clique

---

### 07 — Add and Remove Cart Products

Implementação das funções para adicionar e remover produtos do carrinho.

Quando um produto é adicionado pela primeira vez, ele recebe `quantity: 1`. Quando o mesmo produto é adicionado novamente, sua quantidade aumenta.

**Conceitos praticados:**

* Atualização imutável de arrays
* `map`
* `filter`
* `find`
* Controle de quantidade
* Remoção completa de produto do carrinho

---

### 08 — Cart Quantity and Count

Exibição da quantidade real de produtos no carrinho.

A navegação passou a mostrar a contagem total de itens, considerando a quantidade de cada produto.

Também foi adicionada a exibição da quantidade de cada produto na página de produtos.

**Conceitos praticados:**

* `reduce`
* Renderização condicional
* Operador lógico `&&`
* Atualização visual baseada no estado
* Contagem total do carrinho

---

### 09 — Cart Page

Implementação da página do carrinho.

A página passou a exibir uma tabela com os produtos adicionados, incluindo imagem, nome, preço unitário, quantidade, subtotal e total geral.

**Informações exibidas:**

* Produto
* Preço unitário
* Quantidade
* Total por produto
* Total geral do carrinho

**Conceitos praticados:**

* Tabelas em React
* Renderização condicional
* Cálculo de subtotal
* Cálculo de total geral
* Renderização de listas com `map`

---

### 10 — Stripe Checkout Integration

Integração final com Stripe Checkout.

Foi criado um formulário de pagamento com campo de e-mail obrigatório. Ao enviar o formulário, os produtos do carrinho são convertidos em `lineItems` e enviados ao Stripe.

**Dados enviados ao Stripe:**

```jsx
{
  price: produto.price_id,
  quantity: produto.quantity
}
```

**Conceitos praticados:**

* `loadStripe`
* `redirectToCheckout`
* Formulários controlados
* Estado para e-mail
* Envio de formulário
* Integração de checkout
* `customerEmail`
* `successUrl`
* `cancelUrl`

---

## 🛒 Funcionalidades finais do projeto

* ✅ Listagem de produtos
* ✅ Página de detalhes do produto
* ✅ Abas de detalhes, nutrição e armazenamento
* ✅ Adição de produtos ao carrinho
* ✅ Remoção de produtos do carrinho
* ✅ Contagem total de itens no navbar
* ✅ Exibição da quantidade em cada produto
* ✅ Página completa do carrinho
* ✅ Cálculo de subtotal e total geral
* ✅ Formulário de pagamento
* ✅ Integração com Stripe Checkout

---

## 💳 Cartão de teste Stripe

Para testar o pagamento no ambiente de teste do Stripe:

```txt
4242 4242 4242 4242
```

Use qualquer data futura, qualquer CVC e um e-mail válido.

---

## 📌 Observações

Este projeto foi desenvolvido em etapas, com foco no aprendizado progressivo de React.

Cada pasta representa um exercício específico, permitindo acompanhar a evolução do código desde os componentes mais simples até a integração final com pagamento.

---

## 👨‍💻 Autor

Projeto desenvolvido para fins de estudo e prática com React.

---
