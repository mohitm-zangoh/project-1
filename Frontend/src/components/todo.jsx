import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import {fetchTodoItems, updateTodoItem, createTodoItem, deleteTodoItem} from "../app/api/client";

export default function TodoPage() {
    const [todos, setTodos] = useState([
    {
      id: 1,
      text: "this is the first todo",
      completed: false,
    },
    {
      id: 2,
      text: "this is the second todo",
      completed: true,
    },
  ]);

    const { isPending, error, data } = useQuery({
        queryKey: ['todos'],
        queryFn: fetchTodoItems,
    })

    const updateTodoMutation = useMutation({
        mutationFn: (updatedTodo) => updateTodoItem(updatedTodo),
        onSuccess: () => {
            // Invalidate and refetch
            queryClient.invalidateQueries({ queryKey: ['todos'] })
        },
    })

    const createTodoMutation = useMutation({
        mutationFn: (text) => createTodoItem(text),
        onSuccess: () => {
            // Invalidate and refetch
            queryClient.invalidateQueries({ queryKey: ['todos'] })
        },
    })

    const deleteTodoMutation = useMutation({
        mutationFn: (id) => deleteTodoItem(id),
        onSuccess: () => {
            // Invalidate and refetch
            queryClient.invalidateQueries({ queryKey: ['todos'] })
        },
    })

    const [newTodoText, setNewTodoText] = useState('');

    const createTodo = () => {
        const trimmedText = newTodoText.trim();
        if (!trimmedText) return;

        createTodoMutation.mutate(trimmedText);
        setNewTodoText('');
    };

    useEffect(() => {
        if (data){
            setTodos(data)
        }
    }, [data])
    
  
    const toggleTodo = (id) => {
        setTodos((prev) =>
        prev.map((todo) =>
            todo.id === id
            ? { ...todo, completed: !todo.completed }
            : todo
        )
        );
        updateTodoMutation.mutate({ ...todos.find((todo) => todo.id === id), completed: !todos.find((todo) => todo.id === id).completed });
    };

    const deleteTodo = (id) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
        deleteTodoMutation.mutate(id);
    };

    const editTodo = (id) => {
        const newText = prompt(
        "Update todo text:",
        todos.find((todo) => todo.id === id)?.text
        );

        if (!newText?.trim()) return;

        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, text: newText } : todo
            )
        );
        updateTodoMutation.mutate({ ...todos.find((todo) => todo.id === id), text: newText });
    };

    if (isPending) return 'Loading...'

    if (error) return 'An error has occurred: ' + error.message

    return (
        <div className="min-h-screen bg-slate-100 p-6">
        <div className="mx-auto max-w-2xl">
            <h1 className="mb-6 text-3xl font-bold text-slate-800">
            Todo List
            </h1>

            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    createTodo();
                }}
                className="mb-6 rounded-xl bg-white p-4 shadow-sm border border-slate-200"
            >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <input
                        type="text"
                        value={newTodoText}
                        onChange={(event) => setNewTodoText(event.target.value)}
                        placeholder="Create a new todo"
                        className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                    />
                    <button
                        type="submit"
                        className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Add Todo
                    </button>
                </div>
            </form>

            <div className="space-y-3">
            {todos.map((todo) => (
                <div
                key={todo.id}
                className="flex items-center justify-between rounded-xl bg-white p-4 shadow-sm border border-slate-200"
                >
                <div className="flex items-center gap-3">
                    <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="h-5 w-5 cursor-pointer accent-blue-600"
                    />

                    <span
                    className={`text-lg ${
                        todo.completed
                        ? "line-through text-slate-400"
                        : "text-slate-800"
                    }`}
                    >
                    {todo.text}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <button
                    onClick={() => editTodo(todo.id)}
                    className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 transition"
                    >
                    <Pencil size={18} />
                    </button>

                    <button
                    onClick={() => deleteTodo(todo.id)}
                    className="rounded-lg p-2 text-red-600 hover:bg-red-50 transition"
                    >
                    <Trash2 size={18} />
                    </button>
                </div>
                </div>
            ))}
            </div>

            {todos.length === 0 && (
            <div className="mt-10 rounded-xl bg-white p-8 text-center text-slate-500 shadow-sm">
                No todos available
            </div>
            )}
        </div>
        </div>
    );
}