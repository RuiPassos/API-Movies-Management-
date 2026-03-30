require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.SERVER_PORT || 3000;

// GET /movies — Listar todos os filmes
app.get("/movies", async (req, res) => {
    const movies = await prisma.movie.findMany();
    res.status(200).json({ data: movies });
});

// GET /movies/:id — Obter um filme por ID
app.get("/movies/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const movie = await prisma.movie.findUnique({
        where: { id: id },
    });

    if (!movie) {
        return res.status(404).json({ message: "Filme não encontrado" });
    }

    res.status(200).json({ data: movie });
});

// POST /movies — Criar um filme
app.post("/movies", async (req, res) => {
    const { title, year } = req.body;

    if (!title || !year) {
        return res.status(400).json({ message: "Campos 'title' e 'year' são obrigatórios" });
    }

    const newMovie = await prisma.movie.create({
        data: { title, year },
    });

    res.status(201).json({ data: newMovie });
});

// PUT /movies/:id — Atualizar um filme
app.put("/movies/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    const { title, year } = req.body;

    if (!title || !year) {
        return res.status(400).json({ message: "Campos 'title' e 'year' são obrigatórios" });
    }

    const movie = await prisma.movie.findUnique({
        where: { id: id },
    });

    if (!movie) {
        return res.status(404).json({ message: "Filme não encontrado" });
    }

    const updatedMovie = await prisma.movie.update({
        where: { id: id },
        data: { title, year },
    });

    res.status(200).json({ data: updatedMovie });
});

// DELETE /movies/:id — Apagar um filme
app.delete("/movies/:id", async (req, res) => {
    const id = parseInt(req.params.id);

    const movie = await prisma.movie.findUnique({
        where: { id: id },
    });

    if (!movie) {
        return res.status(404).json({ message: "Filme não encontrado" });
    }

    await prisma.movie.delete({
        where: { id: id },
    });

    res.status(200).json({ message: "Filme eliminado com sucesso" });
});

// Rota não encontrada
app.use((req, res) => {
    res.status(404).json({ message: "Rota não encontrada" });
});

// Middleware de erro global
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: "Erro interno do servidor" });
});

app.listen(PORT, () => {
    console.log(`Servidor a correr em http://localhost:${PORT}`);
});

