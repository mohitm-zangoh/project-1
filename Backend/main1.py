from fastapi import FastAPI

app = FastAPI()


@app.get("/")
async def root():
    return {"message": "Hello World"}

# just writing some test code for a todo app

# healthcheck route

@app.get("/api/v1/healthcheck")
async def healthcheck():
    return {
        "status": "ok",
        "message": "API is healthy"
    }

# basic function will be to add, remove, update and get all the todos also the

# the basic schema/structure for the todo will be like following
todos = [
    {
        "id": 1,
        "text": "this is the first todo",
        "completed": False
    }
]

# route to get all the todos
@app.get("/api/v1/todos")
async def get_todos():
    return todos

# route to create a new todo
@app.post("/api/v1/todos")
async def create_todo(todo: dict):
    todo["id"] = len(todos) + 1
    todo["completed"] = False
    todos.append(todo)
    return todo

# route to update a todo
@app.put("/api/v1/todos/{todo_id}")
async def update_todo(todo_id: int, todo: dict):
    for todo_item in todos:
        if todo_item["id"] == todo_id:
            todo_item["text"] = todo["text"]
            todo_item["completed"] = todo["completed"]
            return todo_item
    return {"message": "Todo not found"}

#  delete a todo
@app.delete("/api/v1/todos/{todo_id}")
async def delete_todo(todo_id: int):
    for todo_item in todos:
        if todo_item["id"] == todo_id:
            todos.remove(todo_item)
            return {"message": "Todo deleted"}
    return {"message": "Todo not found"}

# TODO: everything is currently happening in memory so we database later