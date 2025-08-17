const express = require("express");
const app = express();
const port = 8080;
const path = require("path")
app.use(express.urlencoded({extended:true}))
app.set("view engine", "ejs")
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))
const { v4: uuidv4 } = require('uuid');
 // ⇨ '1b9d6bcd-bbfd-4b2d-9b5d-ab8dfbbd4bed'
 const methodOverride = require('method-override')
 app.use(methodOverride('_method'))
let posts = [
    {
        id : uuidv4(),
        username : "anshul",
        content  : "Gene_Consumer",
    },
    {
        id : uuidv4(),
        username : "shreyas",
        content  : "ma ass ma rulz",
    },
    {
        id : uuidv4(),
        username : "swayam",
        content  : "maths is fck",
    },
];
app.get("/posts",(req,res) =>{
    console.log("Server working fine");
    res.render("index.ejs",{posts});
});
app.get("/posts/new",(req,res) =>{
    res.render("new.ejs");
})
app.post("/posts",(req,res) =>{
    let id = uuidv4();
    let{username,content} = req.body;
    posts.push({id,username,content})
    res.redirect("/posts")
});
app.get("/posts/:id",(req,res) =>{
    let{id} = req.params;
    console.log(id)
    let post = posts.find((p) => p.id === id)
    res.render("show.ejs",{post});
})
app.patch("/posts/:id",(req,res) =>{
    let {id} = req.params;
    let newContent = req.body.content
    let post = posts.find((p) => p.id === id)
    post.content = newContent;
    console.log(post);
    res.redirect("/posts")
})
app.get("/posts/:id/edit",(req,res) =>{
    let {id} = req.params;
    let post = posts.find((p) => p.id === id);
    if (post) {
        res.render("edit.ejs", { post });
    } else {
        res.send("Post not found");
    }
});

app.delete("/posts/:id",(req,res) =>{
    let {id} = req.params;
    posts = posts.filter((p) => id !== p.id)
    res.redirect("/posts")
})

app.listen(port,() =>{
    console.log(`Listening on port :8080 `)
});