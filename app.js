const express = require('express');
const path = require('node:path');

const app = express();
const PORT = process.env.PORT || 8080;

// TODO : une route pour '/'            → index.html
// TODO : une route pour '/about'       → about.html
// TODO : une route pour '/contact-me'  → contact-me.html

// TODO : un middleware final (sans chemin) pour tout le reste,
//        qui répond avec le statut 404 et le fichier 404.html

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, "about.html"));
});

app.get('/contact-me', (req, res) => {
  res.sendFile(path.join(__dirname, "contact-me.html"));
});

app.use((req, res) => {
  res.status(404).sendFile(path.join(__dirname, "404.html"));
});


app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`Site disponible sur <http://localhost>:${PORT}`);
});