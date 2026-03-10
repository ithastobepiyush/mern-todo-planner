import express from 'express'
import mongoose from 'mongoose'
import Task from "./models/task.model.js"

const PORT = 4000
const app = express()

app.use(express.json())

//Create a new Task ------ post method
app.post('/api/tasks', async (req, res)=>{
    try {
        const task = await Task.create(req.body)
        res.status(200).json(task)
        
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// Get all the task ------ get method
app.get('/api/tasks', async (req, res)=> {
    try {
        const tasks = await Task.find({})
        res.status(200).json({tasks})

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
})

// Get one single task ------- get method
app.get('/api/tasks/:id', async (req, res)=>{
    try {
        const {id} = req.params
        const task = await Task.findById(id)
        res.status(200).json({task})

    } catch (error) {
        res.status(500).json({message: error.message})
    }
})

// Update a task
app.put('/api/tasks/:id', async (req, res)=> {
    try {
        const {id} = req.params
        const task = await Task.findByIdAndUpdate(id, req.body)
        if (!task) {
            return res.status(404).json({message: "Task Not Found"})
        }
        const updatedTask = await Task.findById(id) 
        res.status(300).json(updatedTask)

    } catch (error) {
        res.status(500).json({message: error.message})
    }
})












app.listen(PORT, ()=> {
    console.log(`Server is running on port: ${PORT}`);
    
})

mongoose.connect(
    'mongodb+srv://piyush:rootuser11@todo.vedh8gg.mongodb.net/todo'
).then(()=>{
    console.log("connected to the database");
    app.listen(PORT, ()=>{
        console.log(`Server is running on port ${PORT}`);
    })
}).catch(()=>{
    console.log("Connection failed");
    
})