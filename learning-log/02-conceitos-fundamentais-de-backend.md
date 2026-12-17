# Conceitos fundamentais de Backend, API, Server e Endpoint

**Data: 17.12.2026**

## 1. Backend

Backend é a parte de um sistema de software responsável pelo processamento do lado do servidor.

Entre as suas responsabilidades podem estar:
- Receber pedidos dos clientes.
- Processar informações.
- Aplicar regras de negócio.
- Comunicar com bases de dados.
- Devolver respostas.

## 2. Server (Servidor)

O servidor é o programa que fica à espera de pedidos e os atende.

No nosso projeto, utilizamos Express para criar e iniciar o servidor:

```js
import express from "express";

const app = express();

app.listen(3000, () => {
  console.log("Students API running on port 3000");
});
```

O método `app.listen()` inicia o servidor e coloca-o à escuta na porta 3000.

**Importante:** o servidor não representa necessariamente todo o backend. É uma parte importante da aplicação backend, responsável por receber e atender pedidos.

## 3. API

API significa *Application Programming Interface*.

É uma interface que define como diferentes programas ou partes de um sistema podem comunicar e utilizar determinadas funcionalidades.

No nosso projeto, a API permitirá que outros programas possam gerir estudantes através de pedidos HTTP.

## 4. Endpoint

Um endpoint é um ponto específico de acesso a uma funcionalidade disponibilizada pela API.

Exemplos:

```http
GET /students
POST /students
```

- `GET /students`: consultar a lista de estudantes.
- `POST /students`: registar um estudante.

Embora utilizem o mesmo caminho (`/students`), os métodos HTTP são diferentes e representam operações diferentes.

## 5. Como estes conceitos se relacionam?

Num cenário simplificado:

1. O frontend, enquanto cliente, envia um pedido.
2. O servidor recebe esse pedido.
3. O Express identifica o endpoint correspondente.
4. O backend executa a lógica necessária.
5. O sistema pode consultar ou alterar dados numa base de dados.
6. O servidor devolve uma resposta ao cliente.

### Visão geral

Frontend/Cliente → API/Endpoint → Servidor/Backend → Acesso aos dados → Base de dados.

O resultado pode ser devolvido em JSON, por exemplo.

## 6. O papel do Express

Express é um framework para Node.js que facilita a criação de aplicações servidoras e APIs HTTP.

Permite:
- Criar e configurar um servidor.
- Definir endpoints.
- Receber e tratar pedidos HTTP.
- Construir e enviar respostas.

Exemplo de um endpoint:

```js
app.get("/students", (req, res) => {
  // Tratar o pedido
});
```

Este código indica ao Express que, quando receber um pedido GET para `/students`, deverá executar a função definida.

---

**Resumo:** Backend é a parte responsável pelo processamento do lado do servidor; server é o programa que recebe e atende pedidos; API é a interface de comunicação; endpoint é um ponto de acesso a uma funcionalidade dessa API; Express é a ferramenta que estamos a utilizar para construir o nosso servidor e definir os endpoints.