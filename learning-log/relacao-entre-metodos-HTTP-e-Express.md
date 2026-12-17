# Relacionamento entre Métodos HTTP 

**Data: 17.12.2026**

## 1. Primeiro: o que é o método GET?

Na tua vídeo-aula aprendeste:

```HTTP
GET localhost:3333/users/1
```
Isto representa um pedido HTTP.

O cliente está a dizer ao servidor:
Quero consultar o recurso identificado por /users/1.

O método GET indica o tipo de operação que o cliente pretende realizar.

Outros métodos representam outras intenções:

Método	Intenção habitual

|GET	|Consultar dados|

|:..|:..|
POST	Criar um recurso
PUT	Substituir um recurso
PATCH	Atualizar parcialmente
DELETE	Eliminar um recurso
Até aqui, estamos a falar de HTTP, independentemente de utilizarmos Express, Node.js ou outra tecnologia.
2. Então, o que faz app.get()?
Aqui entra o Express.

Imagina que um cliente envia este pedido:
