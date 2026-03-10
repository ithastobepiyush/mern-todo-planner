import mongoose from 'mongoose'

const TaskSchema = mongoose.Schema(
    {
        task: {
            type: String,
            required: [true, "This field is require"],
        },
        taskDone: {
            type: Boolean,
            required: true,
        },
        color: {
            type: String,
            enum: ['red', 'blue', 'yellow', 'pink', 'gray'],
            default: 'gray',
        }
    },
    {
        timestamps: true,
    }
)

const Task = mongoose.model("Task", TaskSchema)


// esm export - moduljs
export default Task
// module.exports = Task  <-------- common js