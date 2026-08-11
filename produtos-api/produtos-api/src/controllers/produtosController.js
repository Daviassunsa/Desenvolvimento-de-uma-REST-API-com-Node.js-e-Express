const { produtos, getProximoId } = require("../data/produtos");


function listarProdutos(req, res) {
  return res.status(200).json(produtos);
}


function buscarProduto(req, res) {
  const id = Number(req.params.id);
  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return res.status(404).json({ mensagem: "Produto não encontrado." });
  }

  return res.status(200).json(produto);
}


function criarProduto(req, res) {
  const { nome, descricao, preco, quantidade } = req.body;


  if (!nome || preco === undefined || quantidade === undefined) {
    return res.status(400).json({
      mensagem: "Os campos 'nome', 'preco' e 'quantidade' são obrigatórios.",
    });
  }

  const novoProduto = {
    id: getProximoId(),
    nome,
    descricao: descricao || "",
    preco: Number(preco),
    quantidade: Number(quantidade),
  };

  produtos.push(novoProduto);

  return res.status(201).json(novoProduto);
}


function atualizarProduto(req, res) {
  const id = Number(req.params.id);
  const produto = produtos.find((p) => p.id === id);

  if (!produto) {
    return res.status(404).json({ mensagem: "Produto não encontrado." });
  }

  const { nome, descricao, preco, quantidade } = req.body;

  if (nome !== undefined) produto.nome = nome;
  if (descricao !== undefined) produto.descricao = descricao;
  if (preco !== undefined) produto.preco = Number(preco);
  if (quantidade !== undefined) produto.quantidade = Number(quantidade);

  return res.status(200).json(produto);
}


function excluirProduto(req, res) {
  const id = Number(req.params.id);
  const indice = produtos.findIndex((p) => p.id === id);

  if (indice === -1) {
    return res.status(404).json({ mensagem: "Produto não encontrado." });
  }

  produtos.splice(indice, 1);

  return res.status(204).send();
}

module.exports = {
  listarProdutos,
  buscarProduto,
  criarProduto,
  atualizarProduto,
  excluirProduto,
};
