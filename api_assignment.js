require('dotenv').config();

const express= require('express');
const app = express();

app.use(express.json());

let todos = [
    { id: 1, task: 'Buy groceries', completed: false },
    { id: 2, task: 'Walk the dog', completed: true },  
    {id: 3, task: 'Read a book', completed: false},
    {id: 4, task: 'Write code', completed: true},
    {id: 5, task: 'Exercise', completed: false},
    {id: 6, task: 'Cook dinner', completed: true},
];



app.get('/todos', (req, res) => {
    res.json(todos);
}); 

app.get('/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);
    const todo = todos.find(t => t.id === todoId);
    if (!todo) return res.status(404).json({ error: 'Todo not found' })
    res.json(todo);
});

app.post('/todos', (req, res) => {
    const { id, task, completed } = req.body;
    if(!id || !task || !completed ) return res.status(400).json({ error: 'Missing required fields' });
    res.status(200).json({
        "id": id,
        "task": task,
        "completed": completed,
    });

    const newTodo = { id: todos.length + 1, ...req.body };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.get('/todo/active', (req, res) => {
    todos = todos.filter(todo => todo.completed === false); 
    if(!todos) return res.status(404).json({ error: 'No active todos found' });
    res.status(200).json(todos);
    console.log(todos);
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});