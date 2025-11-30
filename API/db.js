const sql = require("mssql");

const config = {
  user: "node_user",
    password: "12345",
    server: "DESKTOP-AT7UB85",
    database: "EmployeeDB",
    options: {
      encrypt: true, // Use this if you're on Windows Azure
      trustServerCertificate: true // Change to true for local dev / self-signed certs
    }
};

module.exports = {
  sql, 
  config
};