const express = require("express");
const cors = require("cors");


const app = express();
 
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));
app.use(express.json());

const notes = []

app.get('/notes',(req,res)=>{
    res.send(notes);
})

app.get('/notes/:id',(req,res)=>{
    const id = req.params.id;
    res.send(notes[id]);
})

app.post('/notes',(req,res)=>{
    const note = req.body;
    notes.push(note);
    res.send(notes);
})

// app.delete('/notes/:id',(req,res)=>{
//     const id = req.params.id;
//     notes.splice(id,1);
//     res.send(notes);
// })

// app.put('/notes/:id',(req,res)=>{
//     const id = req.params.id;
//     const note = req.body;
//     notes[id] = note;
//     res.send(notes);
// })

// app.patch('/notes/:id',(req,res)=>{
//     const id = req.params.id;
//     const note = req.body;
//     notes[id] = note;
//     res.send(notes);
// })

app.delete('/notes/:id',(req,res)=>{
    const deleteNodeID = req.params.id;
    notes.splice(deleteNodeID,1);
    res.send(notes);
})

app.put('/notes/:id',(req,res)=>{
    const updateNoteID = req.params.id;
    const updatedNote = req.body;
    notes[updateNoteID] = updatedNote;
    res.send(notes);
})

app.patch('/notes/:id',(req,res)=>{
    const updateNoteID = req.params.id;
    const updatedNote = req.body;
    notes[updateNoteID] = updatedNote;
    res.send(notes);
})