
import livro_repository from "../repository/repository.livro.js";

async function create_livro_service(novo_livro) {
  const livro_salvo = await livro_repository.create_livro_repository(novo_livro);

  if (!livro_salvo) {
    throw new Error("Erro ao criar o novo livro");
  }

  return livro_salvo;
}

async function read_livro_service() {
  const livros = await livro_repository.read_all_livro_repository();
  return livros;
}

async function delete_livro_service(id_livro) {
  const mensagem_retorno = await livro_repository.delete_livro_repository(id_livro);

  if (!mensagem_retorno) {
    throw new Error("Erro ao excluir livro");
  }

  return mensagem_retorno;
}

async function update_livro_service(id_livro, livro_atualizado) {
  const livro_retorno = await livro_repository.update_livro_repository(id_livro, livro_atualizado);

  if (!livro_retorno) {
    throw new Error("Erro ao atualizar livro");
  }

  return livro_retorno;
}

export default {
  create_livro_service,
  read_livro_service,
  delete_livro_service,
  update_livro_service,
};
