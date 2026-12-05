import livro_service from "../service/service.livro.js";

async function create_livro_controller(req, res) {
  const novo_livro = req.body;
  try {
    const livro_salvo = await livro_service.create_livro_service(novo_livro);

    res.status(201).send(livro_salvo);
  } catch (error) {
    res.status(400).send(error.message);
  }
}

async function read_all_livro_controller(req, res) {
  try {
    const livros = await livro_service.read_livro_service();
    res.status(200).send(livros);
  } catch (error) {
    res.status(404).send(error.message);
  }
}

async function delete_livro_controller(req, res) {
  const { id_livro } = req.params;

  try {
    const retorno = await livro_service.delete_livro_service(id_livro);

    res.status(200).send(retorno);
  } catch (error) {
    res.status(400).send(error.message);
  }
}

async function update_livro_controller(req, res) {
  const { id_livro } = req.params;
  const livro_atualizado = req.body;

  try {
    const livro_retorno = await livro_service.update_livro_service(id_livro, livro_atualizado);

    res.status(200).send(livro_retorno);
  } catch (error) {
    res.status(400).send(error.message);
  }
}

export default {
  create_livro_controller,
  read_all_livro_controller,
  delete_livro_controller,
  update_livro_controller,
};
