import db from "../config/database.js";

db.run(`
  CREATE TABLE IF NOT EXISTS livro (
    id_livro INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    autor TEXT NOT NULL,
    genero TEXT NOT NULL,
    editora TEXT NOT NULL
  )
`);

function create_livro_repository(novo_livro) {
  return new Promise((res, rej) => {
    const { titulo, autor, genero, editora } = novo_livro;

    db.run(
      `INSERT INTO livro (titulo, autor, genero, editora) VALUES (?,?,?,?)`,
      [titulo, autor, genero, editora],
      function (error) {
        if (error) {
          rej(error);
        } else {
          res(novo_livro);
        }
      }
    );
  });
}

function read_all_livro_repository() {
  return new Promise((res, rej) => {
    db.all(`SELECT * FROM livro`, [], (err, rows) => {
      if (err) {
        rej(err);
      } else {
        res(rows);
      }
    });
  });
}

function delete_livro_repository(id_livro) {
  return new Promise((resolve, reject) => {
    db.run(`DELETE FROM livro WHERE id_livro = ?`, [id_livro], function (error) {
      if (error) {
        reject(error);
      } else {
        resolve({
          message: `Livro excluído com sucesso!`,
        });
      }
    });
  });
}

function update_livro_repository(id_livro, livro_atualizado) {
  return new Promise((resolve, reject) => {
    const { titulo, autor, genero, editora } = livro_atualizado;

    db.run(
      `UPDATE livro SET titulo = ?, autor = ?, genero = ?, editora = ? WHERE id_livro = ?`,
      [titulo, autor, genero, editora, id_livro],
      (error) => {
        if (error) {
          reject(error);
        } else {
          resolve(livro_atualizado);
        }
      }
    );
  });
}

export default {
  create_livro_repository,
  read_all_livro_repository,
  delete_livro_repository,
  update_livro_repository,
};

