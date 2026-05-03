fetch('/todos')
  .then(response => response.json())
  .then(data => {
    displayTodos(data);
  })

  function displayTodos(todos){
    const list = document.getElementById('todoList');
    list.innerHTML = '';
    todos.forEach(todo => {
      const newLi = document.createElement("li");
      newLi.innerHTML = `
      ${todo.text}
      <button onclick="completeTodo(${todo.id})">✅</button>
      <button onclick ="deleteTodo(${todo.id})">DELETE </button>
      `
      if(todo.completed){
        newLi.style.textDecoration = 'line-through';
        newLi.style.opacity = '0.5';
      }
      list.appendChild(newLi);
    })
  }

  function completeTodo(id){
    fetch(`/todos/${id}`, {
      method: 'PATCH'
    })

    .then(response => response.json())
    .then(data => {
      location.reload();
    })
  }
  function deleteTodo(id) {
   fetch(`/todos/${id}`, { 
    method: 'DELETE' 
  })
  .then(response => response.json())
  .then(data => {
    location.reload();
  })
  }

   document.getElementById('submit-btn').addEventListener('click', function(){
      const text = document.getElementById('todo').value;
      
      if(text.trim() === '') {
        alert('PLEASE ENTER A TODO!');
        return;
      }
      
      document.getElementById('todo').value = '';
      fetch('/todos', {
        method: 'POST',
        headers: { 'Content-type': 'application/json'},
        body: JSON.stringify({ text: text})
      })

      .then(response => response.json())
      .then(data => {
        fetch ('/todos')
        .then(response => response.json())
        .then(todos => {
          displayTodos(todos);
          
        })
      })
    })