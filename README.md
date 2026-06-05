# Atividade Aplicações Móveis - Consumo de API

Projeto desenvolvido como atividade educacional da disciplina de **Aplicações Móveis**, do curso de **Engenharia de Software**.

O objetivo da atividade foi praticar o consumo de uma API externa em uma aplicação mobile utilizando **React Native**, **Expo** e **TypeScript**.

---

## Sobre o Projeto

Este projeto é um aplicativo mobile que realiza uma conexão HTTP com a API pública do **Rick and Morty**.

Ao clicar no botão para buscar os personagens, a aplicação faz uma requisição para a API, recebe os dados e exibe uma lista com informações dos personagens.

Entre as informações exibidas estão:

* Nome do personagem
* Status
* Espécie
* Gênero
* Origem
* Localização
* Imagem do personagem

---

## Tecnologias Utilizadas

* React Native
* Expo
* TypeScript
* JavaScript
* Fetch API
* Rick and Morty API

---

## Funcionalidades

* Consumo de API externa
* Requisição HTTP usando `fetch`
* Controle de carregamento com `loading`
* Renderização dinâmica dos dados
* Exibição de lista de personagens
* Uso de estados com `useState`
* Organização do código em uma estrutura com pasta `src`

---

## API Utilizada

A API utilizada no projeto foi a **Rick and Morty API**.

Endpoint utilizado:

```bash
https://rickandmortyapi.com/api/character/?page=2
```

Essa API retorna uma lista de personagens da série Rick and Morty, contendo dados como nome, imagem, status, espécie, origem e localização.

---

## Como Executar o Projeto

### 1. Clone o repositório

```bash
git clone https://github.com/flavingimenes/Atividade-Aplica-es-Moveis-05-06.git
```

### 2. Acesse a pasta do projeto

```bash
cd Atividade-Aplica-es-Moveis-05-06
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute o projeto

```bash
npm start
```

Depois, escolha onde deseja abrir a aplicação:

### Executar no Android

```bash
npm run android
```

### Executar no navegador

```bash
npm run web
```

---

## Objetivo da Atividade

A atividade teve como objetivo colocar em prática os conceitos estudados em aula sobre desenvolvimento mobile e consumo de APIs.

Com este projeto, foi possível praticar:

* Criação de aplicações com React Native e Expo
* Uso de TypeScript
* Requisições HTTP
* Consumo de dados externos
* Manipulação de estados
* Exibição de dados vindos de uma API
* Estruturação básica de um projeto mobile

---

## Autor

Desenvolvido por **Flávio Gimenes**.

Atividade acadêmica da disciplina de **Aplicações Móveis**.
