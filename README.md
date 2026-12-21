# API-Contacts

API REST simples para gerenciamento de uma lista de contatos, desenvolvida como projeto prático do curso **Fundamentos de Node.js** (B7Web).

O objetivo do projeto foi consolidar a criação de rotas com **Express**, tipagem com **TypeScript**, separação de responsabilidades (`routes/` e `services/`) e persistência de dados local utilizando o módulo nativo `fs/promises` (`Contacts.txt`).

## Tecnologias e Ferramentas

- **Node.js**
- **TypeScript** (ES Modules / `verbatimModuleSyntax`)
- **Express** (roteamento e tratamento de erros)
- **fs/promises** (leitura e escrita assíncrona em arquivo)
- **Postman** (testes dos endpoints)

## Endpoints

### `POST /contato`
Adiciona um novo contato à lista.

- **Body (JSON):**
  ```json
  {
    "name": "João da vila"
  }
  ```
- **Resposta (`201 Created`):**
  ```json
  {
    "contato": "João da vila"
  }
  ```

### `GET /contatos`
Lista todos os contatos salvos no arquivo `Contacts.txt`.

- **Resposta (`200 OK`):**
  ```json
  [
    "João da vila",
    "tião do gás"
  ]
  ```

### `DELETE /contato?name=...`
Remove um contato pelo nome informado via *query param*.

- **Exemplo:** `DELETE http://localhost:3000/contato?name=pedro`
- **Resposta (`200 OK`):**
  ```json
  {
    "contatoDeletado": "pedro"
  }
  ```
- **Validação (`400 Bad Request`):** retorna erro caso o parâmetro `name` não seja enviado ou seja inválido.

## Estrutura do Projeto

```text
├── src/
│   ├── routes/          # Rotas da API (inserir, listar, deletar) e tratamento de erros
│   ├── services/        # Regras de negócio e manipulação do arquivo Contacts.txt
│   └── server.ts        # Configuração e inicialização do servidor Express
├── Contacts.txt         # Arquivo usado para persistência dos contatos
├── lista-de-contatos.md # Anotações e planejamento do projeto
├── package.json
└── tsconfig.json
```

## Como executar localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/PedroheinrichD/API-Contacts.git
   ```

2. Acesse a pasta e instale as dependências:
   ```bash
   cd API-Contacts
   npm install
   ```

3. Inicie o servidor:
   ```bash
   npm run dev
   ```
   *(O servidor estará rodando em `http://localhost:3000`)*

---

Desenvolvido por [Pedro Heinrich](https://github.com/PedroheinrichD).
