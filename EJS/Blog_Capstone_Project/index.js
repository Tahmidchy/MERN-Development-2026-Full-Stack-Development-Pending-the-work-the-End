import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

//middleware Setup

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));
app.set("view engine","ejs");

// মেমোরিতে পোস্ট রাখার অ্যারে (শুরুতে ১টি স্যাম্পল পোস্ট দিয়ে রাখলাম যাতে পেজ খালি না লাগে)

let posts = [
    {
        id: 1,
        title: "Welcome to My First Blog!",
        content: "This is a sample post built with Node.js, Express, and EJS. You can create, read, edit and Delete posts!",
        date: new Date().toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"})
    }
];

//1. হোমপেজ রাউট (Read All Posts)

app.get("/",(req,res)=>{
    res.render("index",{posts:posts});
});

// ২. নতুন পোস্ট তৈরির রাউট (Create Post)

app.post("/create", (req, res) => {
  const newPost = {
    id: Date.now(),
    title: req.body.title,     // ✅ ফর্মের title ইনপুট থেকে আসবে
    content: req.body.content, // ✅ ফর্মের content টেক্সটএরিয়া থেকে আসবে
    date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
  };
  posts.unshift(newPost);
  res.redirect("/");
});

// ৩. সিঙ্গেল পোস্ট দেখার রাউট (Read Single Post)

app.get("/post/:id",(req,res)=>{
  const postId = Number(req.params.id);
  const foundPost = posts.find((p)=>p.id === postId);

  if(foundPost) {
    res.render("post",{post:foundPost});
  } else {
    res.status(404).send("Post Not Found!");
  }
});

//৪. এডিট পেজ দেখানোর রাউট (Show Edit Form)

app.get("/edit/:id",(req,res)=>{
  const postId = Number(req.params.id);
  const foundPost = posts.find((p)=>p.id === postId);

  if(foundPost) {
    res.render("edit",{post:foundPost});
  } else{
    res.status(404).send("Post Not Found!");
  }
})
  

// ৫. পোস্ট আপডেট সেভ করার রাউট (Update Post)
app.post("/edit/:id", (req, res) => {   // ✅ ১. app.get এর বদলে app.post হবে
  const postId = Number(req.params.id);
  const postIndex = posts.findIndex((p) => p.id === postId);

  if (postIndex !== -1) {               // ✅ ২. foundPost এর বদলে postIndex হবে
    posts[postIndex].title = req.body.title;
    posts[postIndex].content = req.body.content;
    res.redirect(`/post/${postId}`);
  } else {
    res.status(404).send("Post Not Found!");
  }
});

// ৬. পোস্ট ডিলিট করার রাউট (Delete Post)

app.post("/delete/:id", (req, res) => {
  const postId = Number(req.params.id);
  posts = posts.filter((p) => p.id !== postId);
  res.redirect("/");
});


app.listen(port,()=>{
 console.log(`Server is running on http://localhost:${port}`);
});