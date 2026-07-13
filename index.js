const express = require('express')
const app = express()

app.listen(3000,()=>{
    console.log("successfully connected on the port 3000.")
})

app.set('view engine','ejs')

app.get('/about',(req,res)=>{
    res.send("this is about page")
})

app.get('/home',(req,res)=>{
    res.send('<h1>This is home page</h1>')
})

app.get('/std/:stdid',(req,res)=>{
    res.send(req.params)
})

app.get('/user/:id/name/:username',(req,res)=>{
  res.send(req.params)
})

app.get('/users/:id-:bookno',(req,res)=>{
    res.send(req.params)
})

app.get('/search',(req,res)=>{
    res.send(req.query)
})

app.get('/object',(req,res)=>{
    const users=({
        name:"Raj kumar singh",
        age:25,
        id:1255
    })
    res.send(users)
})

app.get('/array',(req,res)=>{
    const newarray = ["Apple","Banana","Watermelon"]
    res.send(newarray)
})

app.get('/',(req,res)=>{
    const user =[
        {id:1,name:"Raj kumar singh"},
        {id:2,name:"aditya singh"}
    ]
    res.json(user)
})


app.get('/link',(req,res)=>{
    res.redirect("http://www.youtube.com");
})

app.get("/user",(req,res)=>{
    res.render('user')
})

app.get('/dirdownload',(req,res)=>{
    res.download('./files/jsnotes.pdf','javascript.pdf')
})

app.get("/download",(req,res)=>{
    res.sendFile(__dirname +'/files/jsnotes.pdf')
})

app.get('/error',(req,res)=>{
    res.sendStatus(404)
})

app.get('/check',(req,res)=>{
    console.log(res.headersSent)
    res.send("HEY")
    console.log(res.headersSent)
})

app.get('/key',(req,res)=>{
    res.set('id','123')
    res.set('name','Raj kumar singh')
    console.log(res.get('id'))
    console.log(res.get('name'))
    res.send("connected")
})