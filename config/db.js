const mysql = require("mysql2/promise");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "169254",
  database: "db_lucas"
});

module.exports = db;


