# 📝 Projeto Angular: Conceitos Fundamentais

Este projeto foi desenvolvido como uma atividade prática para consolidar o conhecimento nos pilares fundamentais do framework **Angular**. O objetivo principal foi criar uma aplicação funcional de "Lista de Estudos" aplicando técnicas de comunicação entre template e lógica.

## 🚀 Tecnologias e Versões
*   **Angular 17+** (Utilizando Standalone Components)
*   **TypeScript**
*   **Node.js** (Ambiente de execução)

## 💡 Conceitos Aplicados no Código

Para cumprir os requisitos da aula, implementei os seguintes conceitos:

### 1. Interpolação `{{ }}`
Utilizada para renderizar dados do componente TypeScript de forma dinâmica no HTML.
*   **Aplicação:** Exibição do título "Minha Lista de Estudos - ADS".

### 2. Two-Way Data Binding `[(ngModel)]`
Implementado para criar uma via de mão dupla entre o campo de input e a variável de lógica.
*   **Aplicação:** Captura do texto digitado pelo usuário para a criação de novas tarefas em tempo real.

### 3. Event Binding `( )`
Utilizado para capturar interações do usuário (eventos do DOM) e disparar funções.
*   **Aplicação:** O evento `(click)` no botão "Adicionar" executa a lógica de inserção no array de tarefas.

### 4. Diretiva Estrutural `*ngFor`
Utilizada para iterar sobre uma lista de dados e gerar elementos HTML repetitivos.
*   **Aplicação:** Renderização dinâmica de cada item presente no array de tarefas.

### 5. Property Binding `[ ]`
Utilizado para controlar propriedades de elementos HTML baseando-se no estado da aplicação.
*   **Aplicação:** Controle de visibilidade de mensagens informativas quando a lista está vazia.

