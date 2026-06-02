from fastapi import APIRouter

router = APIRouter()

# the basic schema/structure for the todo will be like following
todos = [
    {
        "id": 1,
        "text": "this is the first todo",
        "completed": False
    }
]

# route to get all the todos
@router.get("/todos")
async def get_todos():
    return todos

# route to create a new todo
@router.post("/todos")
async def create_todo(todo: dict):
    todo["id"] = len(todos) + 1
    todo["completed"] = False
    todos.append(todo)
    return todo

# route to update a todo
@router.put("/todos/{todo_id}")
async def update_todo(todo_id: int, todo: dict):
    for todo_item in todos:
        if todo_item["id"] == todo_id:
            todo_item["text"] = todo["text"]
            todo_item["completed"] = todo["completed"]
            return todo_item
    return {"message": "Todo not found"}

#  delete a todo
@router.delete("/todos/{todo_id}")
async def delete_todo(todo_id: int):
    for todo_item in todos:
        if todo_item["id"] == todo_id:
            todos.remove(todo_item)
            return {"message": "Todo deleted"}
    return {"message": "Todo not found"}

# TODO: everything is currently happening in memory so we database later