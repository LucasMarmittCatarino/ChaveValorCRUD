import fs from "fs";

const DB_FILE = "./db.json";

if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({}), "utf-8");
}

function readDB() {
  const data = fs.readFileSync(DB_FILE, "utf-8");
  return JSON.parse(data);
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
}

// Adicionar ou atualizar valor (PUT)
function put(key, value) {
  const db = readDB();
  db[key] = value;
  writeDB(db);
  console.log(`Chave "${key}" salva com sucesso!`);
}

// Consultar valor (GET)
function get(key) {
  const db = readDB();
  if (key in db) {
    console.log(`Valor encontrado para "${key}":`, db[key]);
  } else {
    console.log(`A chave "${key}" não existe no banco.`);
  }
}

// Excluir valor (DELETE)
function remove(key) {
  const db = readDB();
  if (key in db) {
    delete db[key];
    writeDB(db);
    console.log(`Chave "${key}" removida com sucesso!`);
  } else {
    console.log(`A chave "${key}" não existe no banco.`);
  }
}

const [,, command, key, value] = process.argv;

switch (command) {
  case "put":
    if (!key || !value) {
      console.log("Uso: node index.js put <chave> <valor>");
      break;
    }
    put(key, value);
    break;

  case "get":
    if (!key) {
      console.log("Uso: node index.js get <chave>");
      break;
    }
    get(key);
    break;

  case "delete":
    if (!key) {
      console.log("Uso: node index.js delete <chave>");
      break;
    }
    remove(key);
    break;

  default:
    console.log(`
Comandos disponíveis:
  - node index.js put <chave> <valor>    → adiciona ou atualiza um valor
  - node index.js get <chave>            → consulta um valor
  - node index.js delete <chave>         → exclui um valor
`);
}
