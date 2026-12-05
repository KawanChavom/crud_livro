import { Router } from "express";
import livro_controller from "../controller/controller.livro.js";

const livro_router = Router();

livro_router.post("/livros", livro_controller.create_livro_controller);

livro_router.get("/livros", livro_controller.read_all_livro_controller);

livro_router.delete("/livros/:id_livro", livro_controller.delete_livro_controller);

livro_router.put("/livros/:id_livro", livro_controller.update_livro_controller);

export default livro_router;
