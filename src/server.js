import express from "express";

const app = express();

app.get("/", (req, res) => {
  //Resposta do servidor ao cliente
  //res.send("Welcome to Students API!")

  res.json({
    message: "Welcome to Students API",
    status: "sucess"
  })
  //Informações do pedido
  console.log(req.method);
  console.log(req.url);
  

});
app.listen(3000, () => {
  console.log("Students API running on port 3000");
});