# Documentação das Funcionalidades JavaScript Adicionadas

Este documento detalha as duas funcionalidades em JavaScript implementadas no projeto "Tech News" para atender aos requisitos do trabalho de faculdade.

## 1. Funcionalidade: Persistência de Dados Local (LocalStorage)

### Objetivo
Garantir que as notícias adicionadas ou excluídas através do Painel Admin sejam mantidas mesmo após o usuário fechar e reabrir o navegador.

### O que foi implementado
O sistema de gerenciamento de notícias, que antes usava apenas a variável `newsData` na memória, foi modificado para utilizar a API **LocalStorage** do navegador.

### Alterações no `script.js`

#### A. Função `loadData()` (Nova)
Esta função é responsável por verificar se existe um array de notícias salvo no `localStorage` sob a chave `'newsData'`.
*   Se existir, ela carrega os dados salvos.
*   Se não existir (primeira visita), ela retorna o array de notícias fixo original.
*   O método `JSON.parse()` é usado para converter a string salva no `localStorage` de volta para um objeto JavaScript (Array).

```javascript
function loadData() {
  const localData = localStorage.getItem('newsData');
  if (localData) {
    return JSON.parse(localData);
  }
  // Retorna o array fixo original se não houver dados salvos
  return [ /* ... array de notícias fixo ... */ ];
}

let newsData = loadData(); // A variável principal agora carrega os dados persistentes
```

#### B. Função `saveData()` (Nova)
Esta função é chamada sempre que a lista de notícias (`newsData`) é alterada (ao adicionar ou excluir uma notícia).
*   O método `JSON.stringify()` é usado para converter o objeto JavaScript (Array) em uma string, que é o formato exigido pelo `localStorage`.

```javascript
function saveData() {
  localStorage.setItem('newsData', JSON.stringify(newsData));
}
```

#### C. Integração no Painel Admin (Modificações)
As funções de salvar (`admin-save.onclick`) e excluir (`deleteNews`) foram atualizadas para chamar `saveData()` após a alteração da lista `newsData`.

*   **Adicionar Notícia:**
    ```javascript
    // ... código para adicionar a notícia ao newsData ...
    alert("Notícia adicionada!");
    saveData(); // <--- Adicionado
    loadNews();
    loadAdminList();
    ```
*   **Excluir Notícia:**
    ```javascript
    // ... código para remover a notícia do newsData ...
    newsData.splice(i, 1);
    saveData(); // <--- Adicionado
    loadNews();
    loadAdminList();
    ```

## 2. Funcionalidade: Modo Escuro (Dark Mode) com Preferência do Usuário

### Objetivo
Permitir que o usuário alterne entre o tema claro e escuro do site e salvar essa preferência para que seja aplicada automaticamente em futuras visitas.

### O que foi implementado
Esta funcionalidade envolveu modificações no HTML, CSS e JavaScript.

### Alterações no `index.html`
Um novo botão foi adicionado ao menu de navegação para acionar a troca de tema.

```html
<nav class="menu" id="menuNav">
  <button id="darkModeToggle">Modo Escuro</button> <!-- <--- Novo Botão -->
  <button id="btnHome" class="active">Início</button>
  <!-- ... outros botões ... -->
</nav>
```

### Alterações no `style.css`
Foi adicionado um bloco de estilos CSS que é ativado quando a tag `<body>` possui a classe `.dark-mode`. Todos os elementos que precisam mudar de cor (fundo, texto, cards, cabeçalho) foram redefinidos dentro deste seletor.

```css
/* Exemplo de regra CSS adicionada */
body.dark-mode {
  background: #1a1a1a;
  color: #f0f0f0;
}

body.dark-mode .header {
  background: #1a1a1a;
  border-bottom-color: #333;
}
/* ... outras regras para cards, inputs, etc. ... */
```

### Alterações no `script.js`

#### A. Lógica de Alternância e Persistência
Foram criadas funções para gerenciar a classe `.dark-mode` no `<body>` e salvar a preferência no `localStorage`.

```javascript
const darkModeToggle = document.getElementById("darkModeToggle");

function applyDarkMode(isDark) {
  // Adiciona ou remove a classe 'dark-mode' no <body>
  document.body.classList.toggle("dark-mode", isDark);
  // Atualiza o texto do botão
  darkModeToggle.textContent = isDark ? "Modo Claro" : "Modo Escuro";
}

function toggleDarkMode() {
  const isDark = document.body.classList.contains("dark-mode");
  applyDarkMode(!isDark);
  // Salva a preferência no LocalStorage
  localStorage.setItem("darkMode", !isDark ? "dark" : "light");
}

// 1. Aplica a preferência salva no LocalStorage ao carregar
const savedMode = localStorage.getItem("darkMode");
if (savedMode === "dark") {
  applyDarkMode(true);
} else {
  applyDarkMode(false);
}

// 2. Adiciona o evento de clique ao botão
darkModeToggle.addEventListener("click", toggleDarkMode);
```

#### B. Detalhes Técnicos
*   **`applyDarkMode(isDark)`:** Usa `classList.toggle` com o segundo argumento booleano para adicionar ou remover a classe de forma limpa.
*   **Persistência:** Ao carregar a página, o código verifica o valor salvo em `localStorage.getItem("darkMode")` e aplica o tema correto antes de qualquer interação do usuário. Ao clicar no botão, a função `toggleDarkMode` atualiza o `localStorage` com a nova preferência.

---
**Fim da Documentação.** O site está pronto para ser compactado e entregue.
