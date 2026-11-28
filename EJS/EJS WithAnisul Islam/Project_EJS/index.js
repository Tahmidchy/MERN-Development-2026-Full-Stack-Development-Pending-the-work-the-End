const express = require('express');
const app = express();
const port = process.env.PORT;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.set('view engine', 'ejs');

let Planguges = []
app.get('/', (req, res) => {
    res.render("index",{ Pnames: Planguges});
});

app.get('/contact', (req, res) => {
  res.render("contact", {});
});

app.post('/', (req, res) => {
    const Programming_Lang = req.body.Computer_Language;
    Planguges.push(Programming_Lang);
    res.redirect('/');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});