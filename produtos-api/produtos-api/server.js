const express = require("express");
const produtosRoutes = require("./src/routes/produtosRoutes");

const app = express();
const PORTA = 3000;


app.use(express.json());


app.get("/", (req, res) => {
  res.status(200).json({
    mensagem: "API de gerenciamento de produtos no ar 🚀",
    endpoints: {
      listarTodos: "GET /produtos",
      buscarUm: "GET /produtos/:id",
      criar: "POST /produtos",
      atualizar: "PUT /produtos/:id",
      excluir: "DELETE /produtos/:id",
    },
  });
});


app.use("/produtos", produtosRoutes);


app.use((req, res) => {
  res.status(404).json({ mensagem: "Rota não encontrada." });
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
