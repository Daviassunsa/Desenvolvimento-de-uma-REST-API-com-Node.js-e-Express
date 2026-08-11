# API de Gerenciamento de Produtos

API REST desenvolvida com **Node.js** e **Express** para uma loja de tecnologia gerenciar seus produtos (CRUD completo), com **Nodemon** para desenvolvimento e testes via **Postman**.

## Estrutura do projeto

```
produtos-api/
├── server.js                          # ponto de entrada da aplicação
├── nodemon.json                       # configuração do nodemon
├── package.json
├── produtos-api.postman_collection.json  # coleção pronta para o Postman
└── src/
    ├── data/
    │   └── produtos.js                # dados em memória (simula um "banco")
    ├── controllers/
    │   └── produtosController.js      # regras de negócio de cada operação
    └── routes/
        └── produtosRoutes.js          # definição das rotas /produtos
```

## Como executar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Rode em modo desenvolvimento (reinicia sozinho a cada alteração, graças ao Nodemon):
   ```bash
   npm run dev
   ```
   Ou, sem o Nodemon:
   ```bash
   npm start
   ```
3. A API sobe em: `http://localhost:3000`

## Endpoints (CRUD)

| Operação | Método HTTP | Rota            | Status de sucesso |
|----------|-------------|-----------------|--------------------|
| Create   | POST        | `/produtos`     | 201 Created         |
| Read     | GET         | `/produtos`     | 200 OK              |
| Read     | GET         | `/produtos/:id` | 200 OK (404 se não existir) |
| Update   | PUT         | `/produtos/:id` | 200 OK (404 se não existir) |
| Delete   | DELETE      | `/produtos/:id` | 204 No Content (404 se não existir) |

### Exemplo de corpo (JSON) para criar/atualizar um produto

```json
{
  "nome": "Monitor 24 polegadas",
  "descricao": "Monitor Full HD IPS",
  "preco": 899.9,
  "quantidade": 8
}
```

## Testando com o Postman

1. Abra o Postman e clique em **Import**.
2. Selecione o arquivo `produtos-api.postman_collection.json` deste projeto.
3. Com o servidor rodando (`npm run dev`), execute as requisições já prontas:
   - Listar todos os produtos
   - Buscar produto por ID
   - Criar novo produto
   - Atualizar produto
   - Excluir produto

## Observações

- Os dados são armazenados **em memória** (array dentro de `src/data/produtos.js`). Isso significa que, ao reiniciar o servidor, a lista volta ao estado inicial — não há persistência em banco de dados nesta etapa.
- Todas as respostas são retornadas em formato **JSON**.
- Os códigos de status HTTP seguem o padrão REST (200, 201, 204, 400, 404).
