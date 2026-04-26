const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const Chat = require("./models/chat");
const methodOverride = require('method-override')
const app = express();
const port = 3000;


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended : true}));
app.use(express.json());
app.use(methodOverride("_method"));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

main()
  .then(() => console.log("connection successful to the db"))
  .catch((err) => console.log(err));

app.get("/", (req, res)=>{
    res.send("Hello world");
});

app.get("/chats", async(req, res) =>{
    try{
          const result = await Chat.find();
        //   console.log(result);
          res.render("index.ejs", {result});
    }
catch(err){
    res.status(500).send("error fetching the chats");
}
});


app.get("/chats/newchat", (req,res) =>{
  res.render("newchat.ejs");
})

app.post("/chats/newchat", async(req, res) =>{
  const newChat = new Chat({
    from: req.body.from,
    to: req.body.to,
    message: req.body.message,
    created_at: new Date()
  });
  await newChat.save();
  res.redirect("/chats");
});


app.get("/chats/:id/edit", async (req, res) =>{
      let {id} = req.params;
           console.log(id);
      const chat = await Chat.findById(id);
      console.log(chat);
      try{
        res.render("edit.ejs", {chat});

      }
      catch(err){
        res.send(err);
      }
})

app.patch("/chats/:id/edit", async(req, res)=>{
  let {id} = req.params;
  let chat_changes = req.body;
 console.log(chat_changes);
  try{
   await Chat.findByIdAndUpdate(id, chat_changes, { runValidators: true});

  res.redirect("/chats");
  }catch(err){
    res.status(500).send(err);
  }
});

app.delete("/chats/:id", async(req, res)=> {
  let id = req.params.id;
  console.log(id);
  try{
    await Chat.findByIdAndDelete(id);
  }
  catch(err){
    res.send(err);
  }
  res.redirect("/chats");
})


  app.listen(port, ()=>{
    console.log(`Server is running at port ${port}` )
  });