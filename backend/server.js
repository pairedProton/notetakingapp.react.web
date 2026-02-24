const express = require('express')
const dotenv = require('dotenv').config()
const noteModel = require('./src/models/note.model')
const connectToDB = require('./src/db/noteDb')


const app = express();

connectToDB();

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
})

app.use(express.json());

app.get('/notes',async (req,res)=>{
    const notes = await noteModel.find();
    res.send(notes);
})

app.get('/notes/:id',async (req,res)=>{
    const note = await noteModel.findById(req.params.id);
    res.send(note);
})

app.post('/notes', async (req,res)=>{
    const note = await noteModel.create(req.body);
    res.send(note);
})

app.delete('/notes/:id',async (req,res)=>{
    const note = await noteModel.findByIdAndDelete(req.params.id);
    res.send(note);
})