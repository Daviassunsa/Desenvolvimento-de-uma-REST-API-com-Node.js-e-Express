const express = require("express");
const router = express.Router();

const {
  listarProdutos,
  buscarProduto,
  criarProduto,
  atualizarProduto,
  excluirProduto,
} = require("../controllers/produtosController");

// GET    /produtos       -> listar todos os produtos
// GET    /produtos/:id   -> consultar um produto específico
// POST   /produtos       -> cadastrar novo produto
// PUT    /produtos/:id   -> atualizar produto existente
// DELETE /produtos/:id   -> excluir produto

router.get("/", listarProdutos);
router.get("/:id", buscarProduto);
router.post("/", criarProduto);
router.put("/:id", atualizarProduto);
router.delete("/:id", excluirProduto);

module.exports = router;
