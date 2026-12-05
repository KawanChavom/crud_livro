import express from "express";
import livro_router from "./src/router/router.livro.js";

const app = express();

app.use(express.json());

app.use(livro_router);

const port = 3000;
app.listen(port, () => console.log(`Servidor rodando em http://localhost:${port}`));
