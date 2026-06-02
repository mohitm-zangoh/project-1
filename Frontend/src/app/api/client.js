function fetchTodoItems() {
    return fetch('http://localhost:8000/api/v1/todos')
        .then((res) => res.json())
}

function updateTodoItem(updatedTodo){
    console.log("Updating todo with id:", updatedTodo.id, "and data:", updatedTodo);
    return fetch(`http://localhost:8000/api/v1/todos/${updatedTodo.id}`, {
            method: 'PUT',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedTodo),
        }).then((res) => res.json())
}

function createTodoItem(text){
    console.log("Creating todo with text:", text);
    return fetch('http://localhost:8000/api/v1/todos', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json',
            },
            body: JSON.stringify({ text }),
        }).then((res) => res.json())
}

function deleteTodoItem(id){
    console.log("Deleting todo with id:", id);
    return fetch(`http://localhost:8000/api/v1/todos/${id}`, {
            method: 'DELETE',
        }).then((res) => res.json())
}

export {fetchTodoItems, updateTodoItem, createTodoItem, deleteTodoItem}