const express = require('express');

const server = express();
const port = 3000;

server.get('/', (req, res) => {
  res.sendFile(`${__dirname}/ARQUIVOS/home.html`);
});

server.get('/home', (req, res) => {
  res.sendFile(`${__dirname}/ARQUIVOS/home.html`);
});

server.get('/bruno', (req, res) => {
  res.sendFile(`${__dirname}/ARQUIVOS/bruno.html`);
});

server.get('/mariana', (req, res) => {
  res.sendFile(`${__dirname}/ARQUIVOS/mariana.html`);
});

server.use((req, res) => {
  res.status(404).sendFile(`${__dirname}/ARQUIVOS/erro.html`);
});

server.listen(port, () => {
  console.log("Servidor rodando! Aleluia!");
});