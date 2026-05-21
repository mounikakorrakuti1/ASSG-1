const express = require('express');

const app = express();

app.use(express.json());

let todos = [
{
id:1,
taskName:"Complete DSA Course",
status:false
}
];

app.get('/todos',(req,res)=>{

res.status(200).json({
success:true,
count:todos.length,
data:todos
});

});

app.get('/todos/:id',(req,res)=>{

const id=parseInt(req.params.id);

const todo=todos.find(t=>t.id===id);

if(!todo){

return res.status(404).json({

success:false,

error:{
code:"TODO_NOT_FOUND",
message:`Todo with id ${id} not found`
}

});

}

res.status(200).json({

success:true,
data:todo

});

});


app.post('/todos',(req,res)=>{

const {taskName,status}=req.body;

if(!taskName){

return res.status(400).json({

success:false,

error:{
code:"VALIDATION_ERROR",
message:"taskName required"
}

});

}

const todo={

id:todos.length+1,
taskName,
status:status || false

};

todos.push(todo);

res.status(201).json({

success:true,
message:"Todo created successfully",
data:todo

});

});


app.put('/todos/:id',(req,res)=>{

const id=parseInt(req.params.id);

const todo=todos.find(t=>t.id===id);

if(!todo){

return res.status(404).json({

success:false,

error:{
code:"TODO_NOT_FOUND",
message:"Todo not found"
}

});

}

todo.taskName=req.body.taskName || todo.taskName;

todo.status=req.body.status ?? todo.status;

res.status(200).json({

success:true,
message:"Todo updated successfully",
data:todo

});

});


app.delete('/todos/:id',(req,res)=>{

const id=parseInt(req.params.id);

todos=todos.filter(t=>t.id!==id);

res.status(204).send();

});


app.listen(3000,()=>{

console.log("Server running on port 3000");

});