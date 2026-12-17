# Alguns conceitos aprendidos

Registro de algum«ns conceitos e coisas que arendi antes de começar a escrever código.

## Plano proposto para aprender o Express

- Instalar e configurar Express.
- Criar o nosso primeiro servidor.
- Compreender req e res.
- Criar os primeiros endpoints.
- Experimentar os métodos HTTP.
- Trabalhar com parâmetros, query e body.

## O que é Express?

Framework web minimalista para Node.js, conhecido pela simplicidade, flexibilidade e ecossistema de middleware.

## 1. É possível criar uma aplicação só com backend?

Sim! Mas depende do que chamamos de aplicação.

Imagina que construímos um sistema de gestão de estudantes. Ele pode ter funcionalidades como:
- Registar um estudante.
- Consultar todos os estudantes.
- Procurar um estudante pelo ID.
- Atualizar os dados de um estudante.
- Eliminar um estudante.
Podemos implementar tudo isso no backend, através de uma API.

Mas repara: a API não precisa de ter uma interface gráfica própria. Podemos interagir com ela através de ferramentas como o Postman, Insomnia ou até o próprio navegador, dependendo do endpoint.

Por exemplo, enviamos um pedido ao backend:

```HTTP
GET /students
```
E ele responde:

```JSON
[
  {
    "id": 1,
    "name": "Fernando",
    "course": "Informática"
  }
]
```
Não há uma página bonita, botões ou formulários. Há um sistema que recebe pedidos, processa-os e devolve respostas.

## 2. Então, o que significa construir uma aplicação backend?

Significa desenvolver a parte do sistema que trabalha nos bastidores.

Pensa numa aplicação que tem frontend e backend:

![alt text](../public/fluxo-backend.png)

Quando construímos uma aplicação backend, estamos a desenvolver o sistema que está nessa parte central, incluindo a comunicação com a base de dados quando ela existe.

E aqui está algo importante: o frontend não é obrigatório para o backend funcionar. São partes que podem ser desenvolvidas e testadas separadamente.


