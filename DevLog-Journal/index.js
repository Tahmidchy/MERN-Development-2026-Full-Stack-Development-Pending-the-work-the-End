import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

let notes = [
    {
        id: 1,
        title: "FDE Mindset: Thinking Before starting Coding",
        category: "System Design",
        content: "Before jumping into code, always define who the user is, what problem we are solving, and design the data flow and routes clearly.",
        date: new Date().toDateString("en-us", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    }
];

// 1. Home page (Read All Notes)

app.get("/", (req, res) => {
    res.render("index", { notes: notes });
});

// 2. Create Note ( POST)

app.post("/create", (req, res) => {
    const { title, category, content } = req.body;
    const newNote = {   
    id: Date.now(),
    title: req.body.title,
    category: req.body.category,
    content: req.body.content,   
        date: new Date().toDateString("en-us", { weekday: "long", year: "numeric", month: "long", day: "numeric" })
    };
notes.unshift(newNote);
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`DevLog server running on http://localhost:${port}`);
});

// 3. (Read Single Note)
app.get("/note/:id", (req, res) => {
  const noteId = Number(req.params.id);
  const foundNote = notes.find((n) => n.id === noteId);

  if (foundNote) {
    res.render("note", { note: foundNote });
  } else {
    res.status(404).send("Note not found!");
  }
});

// 4.(Show Edit Form)
app.get("/edit/:id", (req, res) => {
  const noteId = Number(req.params.id);
  const foundNote = notes.find((n) => n.id === noteId);

  if (foundNote) {
    res.render("edit", { note: foundNote });
  } else {
    res.status(404).send("Note not found!");
  }
});

// 5.(Update Note)
app.post("/edit/:id", (req, res) => {
  const noteId = Number(req.params.id);
  const noteIndex = notes.findIndex((n) => n.id === noteId);

  if (noteIndex !== -1) {
    notes[noteIndex].title = req.body.title;
    notes[noteIndex].category = req.body.category;
    notes[noteIndex].content = req.body.content;
    res.redirect(`/note/${noteId}`);
  } else {
    res.status(404).send("Note not found!");
  }
});

// 6. (Show New Note Page)
app.get("/new", (req, res) => {
  res.render("new");
});

// 7.(Delete Note)
app.post("/delete/:id", (req, res) => {
  const noteId = Number(req.params.id);
  notes = notes.filter((n) => n.id !== noteId);
  res.redirect("/");
});