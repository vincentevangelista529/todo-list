require('dotenv').config();
const express = require('express');
const app = express();

app.use(express.static('public'));
app.use(express.json())

const Database = require('better-sqlite3');
const db = new Database('todos.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    text TEXT NOT NULL,
    completed INTEGER DEFAULT 0
  )`);


  // READ

app.get('/todos', function(req, res){
  const data = db.prepare('SELECT * FROM todos').all();
  res.json(data);
})

// CREATE

app.post('/todos', function(req, res){
  const text = req.body.text;
  db.prepare('INSERT INTO todos(text) VALUES (?)').run(text);
  res.json({success: true});

  
})

// UPDATE

app.patch('/todos/:id', function(req, res) {
  const id = req.params.id;
  db.prepare('UPDATE todos SET completed = 1 WHERE id = ?').run(id)
  res.json({success: true})
})

// DELETE

app.delete('/todos/:id', function(req, res) {
  const id = req.params.id;
  db.prepare('DELETE FROM todos where id =  ?').run(id);
  res.json({success: true})
  
})



app.listen(3000, function(){
  console.log('server running on http://localhost:3000')
});