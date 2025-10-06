const express = require("express");
const mongoose = require("mongoose");
const Article = require("./models/article");
mongoose
  .connect(
    "mongodb+srv://ahmedIP:Y%21bZuZfM%40%21ea%23k7@cluster0.zxljri4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("connected with database successfully");
  })
  .catch((err) => {
    console.log("connection failed", err);
  });
// mongodb+srv://ahmedIP:<db_password>@cluster0.zxljri4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
const app = express();
// to extract body params
app.use(express.json());

app.get("/hello", (req, res) => {
  res.send("hello from app");
});

app.get("/test", (req, res) => {
  res.send("hi from test");
});

app.get("/numbers/:number1/:number2", (req, res) => {
  const num1 = req.params.number1;
  const num2 = req.params.number2;

  res.send(`numers are ${num1} and ${num2}`);
});

app.get("/sayHello", (req, res) => {
  console.log(req);
  // res.send(`Hello ${req.body.name}`);
  res.json({
    name: req.body.name,
    age: req.query.age,
    lang: "Arabic",
  });
});

app.get("/temp", (req, res) => {
  // res.sendFile(__dirname + "/view/template.html");
  res.render("template.ejs", {
    name: "Ahmed",
  });
});

app.post("/posts", (req, res) => {});

//================ Articles End Point============

app.post("/articles", async (req, res) => {
  // const { title, body, likesNum } = req.body;
  // const article = new Article(title, body, likesNum);

  const newArticle = new Article();
  // newArticle.body = "Ahmed";
  // newArticle.title = "NTI";
  // newArticle.numberOfLikes = 50;

  const title = req.body.title;
  const body = req.body.body;
  newArticle.body = body;
  newArticle.title = title;

  await newArticle.save();

  res.send(newArticle);
});

app.get("/articles", async (req, res) => {
  const allArticles = await Article.find();
  res.json(allArticles);
});

app.get("/articles/:id", async (req, res) => {
  const id = req.params.id;
  const article = await Article.findById(id);
  res.json(article);
});

app.delete("/articles/:id", async (req, res) => {
  const id = req.params.id;
  const article = await Article.findByIdAndDelete(id);
  res.json(article);
});

app.get("/showarticle", async (req, res) => {
  const article = await Article.find();

  res.render("article.ejs", {
    allArticles: article,
  });
});

app.listen(8000, (req, res) => {
  console.log("server running");
});
