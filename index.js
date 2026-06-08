const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./swagger.json"); // Carrega o JSON que criamos

const app = express();
const PORT = 3000;

app.use(express.json());

// Rota da documentação Swagger apontando para o arquivo JSON estável
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Banco de dados em memória
let alunos = [
  { id: 1, nome: "Ana Souza", curso: "Sistemas Web" },
  { id: 2, nome: "Bruno Lima", curso: "Banco de Dados" }
];

// Rota GET - Listar todos
app.get("/alunos", (req, res) => {
  res.json(alunos);
});

// Rota GET - Buscar por ID
app.get("/alunos/:id", (req, res) => {
  const aluno = alunos.find(a => a.id === Number(req.params.id));
  if (!aluno) return res.status(404).json({ mensagem: "Aluno não encontrado" });
  res.json(aluno);
});

// Rota POST - Cadastrar aluno
app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;
  if (!nome || !curso) return res.status(400).json({ mensagem: "Campos obrigatórios ausentes" });

  const novoAluno = {
    id: alunos.length ? alunos[alunos.length - 1].id + 1 : 1,
    nome,
    curso
  };
  alunos.push(novoAluno);
  res.status(201).json(novoAluno);
});

// Rota PUT - Atualizar aluno
app.put("/alunos/:id", (req, res) => {
  const aluno = alunos.find(a => a.id === Number(req.params.id));
  if (!aluno) return res.status(404).json({ mensagem: "Aluno não encontrado" });

  const { nome, curso } = req.body;
  aluno.nome = nome ?? aluno.nome;
  aluno.curso = curso ?? aluno.curso;
  res.json(aluno);
});

// Rota DELETE - Remover aluno
app.delete("/alunos/:id", (req, res) => {
  const indice = alunos.findIndex(a => a.id === Number(req.params.id));
  if (indice === -1) return res.status(404).json({ mensagem: "Aluno não encontrado" });

  alunos.splice(indice, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Swagger rodando em http://localhost:${PORT}/api-docs`);
});