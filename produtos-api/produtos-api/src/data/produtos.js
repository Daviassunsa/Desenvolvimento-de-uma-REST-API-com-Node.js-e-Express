

let produtos = [
  {
    id: 1,
    nome: "Notebook Gamer",
    descricao: "Notebook com placa de vídeo dedicada, 16GB RAM",
    preco: 4599.9,
    quantidade: 5,
  },
  {
    id: 2,
    nome: "Mouse sem fio",
    descricao: "Mouse óptico wireless com 3 botões",
    preco: 89.9,
    quantidade: 30,
  },
  {
    id: 3,
    nome: "Teclado Mecânico",
    descricao: "Teclado mecânico ABNT2 com switch blue",
    preco: 249.9,
    quantidade: 12,
  },
];


let proximoId = 4;

module.exports = {
  produtos,
  getProximoId: () => proximoId++,
};
