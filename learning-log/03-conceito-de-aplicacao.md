# O conceito de Aplicação na Engenharia de Software

**Data: 17.12.2026**

## 1. O que é uma aplicação?

Na engenharia de software, uma aplicação é um sistema de software desenvolvido para realizar determinadas tarefas ou disponibilizar funcionalidades aos seus utilizadores ou a outros sistemas.

Uma aplicação não precisa obrigatoriamente de possuir frontend e backend.

Exemplos:
- Uma calculadora instalada no computador é uma aplicação.
- Um programa executado no terminal pode ser uma aplicação.
- Uma aplicação mobile pode comunicar com um backend remoto.
- Um backend pode ser uma aplicação independente que disponibiliza uma API.

## 2. O que é uma aplicação backend?

É uma aplicação cuja responsabilidade principal está do lado do servidor.

Pode ser responsável por:
- Receber pedidos HTTP.
- Processar informações.
- Executar regras de negócio.
- Consultar e modificar dados.
- Disponibilizar funcionalidades através de uma API.

Por isso, quando alguém diz que está a desenvolver uma aplicação backend, não significa necessariamente que também esteja a desenvolver o frontend.

## 3. O que significa `app` no Express?

Quando escrevemos:

```js
import express from "express";

const app = express();
```

Estamos a criar uma instância da aplicação Express.

Essa instância representa a aplicação servidor que vamos configurar, adicionando rotas, middleware e outros comportamentos.

O nome `app` é apenas uma convenção. Poderíamos utilizar outro nome.

## 4. Uma aplicação pode ser composta por várias partes

Imaginemos um sistema de gestão escolar:

- **Frontend:** interface utilizada pelos funcionários.
- **Backend:** processamento, regras de negócio e API.
- **Base de dados:** armazenamento persistente das informações.

Estas partes trabalham em conjunto para formar um sistema maior.

Cada uma pode ter responsabilidades e implementação próprias.

## 5. Conclusão

A palavra aplicação não significa necessariamente um sistema fullstack.

Podemos ter aplicações frontend, aplicações backend, aplicações mobile, aplicações desktop e aplicações de terminal.

O contexto determina a que parte do sistema estamos a referir-nos.