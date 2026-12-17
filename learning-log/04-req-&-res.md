# Entendendo req (request) e res (response)

**Data: 17.12.2026**

## Req e Res
req vem de Request, ou seja, o pedido que o cliente envia ao servidor.

E res vem de Response, a resposta que o servidor prepara e envia ao cliente.

Vamos fixar esta relação:

```bash
req — Request

Informações que chegam do cliente ao servidor.

res — Response

Resposta que o servidor envia ao cliente.
```

## Propriedades do req

- req.method permite consultar o método HTTP utilizado no pedido.
- req.url permite consultar o caminho solicitado.

**E há uma descoberta interessante aqui: o Express disponibiliza informações do pedido através do objeto req.**

## Propriedade res

1. Enviar um texto
```js
res.send("Welcome to Students API!");
```

O método send() permite enviar uma resposta ao cliente.

Mas o Express permite-nos fazer mais do que enviar uma mensagem.

2. Também podemos enviar um objeto JavaScript:

```js
res.json({
  message: "Welcome to Students API!",
  status: "success"
});
```

Neste segundo caso, estamos a enviar uma resposta em JSON.

JSON é um formato muito utilizado para trocar dados entre aplicações.

