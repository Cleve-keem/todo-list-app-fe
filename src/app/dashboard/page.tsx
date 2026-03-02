// src/app/dashboard/page.js
"use client";
import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import { Trash2, Edit3, Plus, LogOut } from "lucide-react";

export default function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [newItem, setNewItem] = useState({ title: "", description: "" });

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const res = await api("/todos?page=1&limit=10");
    const result = await res.json();
    setTodos(result.data || []);
  };

  const handleAdd = async (e: any) => {
    e.preventDefault();
    await api("/todos", {
      method: "POST",
      body: JSON.stringify(newItem),
    });
    setNewItem({ title: "", description: "" });
    fetchTodos();
  };

  const handleDelete = async (id: number) => {
    await api(`/todos/${id}`, { method: "DELETE" });
    fetchTodos();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <header className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold text-slate-900">My Tasks</h1>
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = "/login";
          }}
          className="flex items-center gap-2 text-red-500 font-medium"
        >
          <LogOut size={18} /> Logout
        </button>
      </header>

      {/* Add Todo Form */}
      <form
        onSubmit={handleAdd}
        className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8 flex gap-4"
      >
        <div className="flex-1 space-y-2">
          <input
            value={newItem.title}
            onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
            placeholder="What needs to be done?"
            className="w-full text-lg font-medium outline-none"
            required
          />
          <input
            value={newItem.description}
            onChange={(e) =>
              setNewItem({ ...newItem, description: e.target.value })
            }
            placeholder="Add a description..."
            className="w-full text-sm text-slate-500 outline-none"
          />
        </div>
        <button className="bg-blue-600 text-white p-4 rounded-full self-center hover:bg-blue-700 shadow-lg shadow-blue-200">
          <Plus size={24} />
        </button>
      </form>

      {/* Todo List */}
      <div className="space-y-3">
        {todos.map((todo: any) => (
          <div
            key={todo.id}
            className="group bg-white p-4 rounded-xl border border-slate-200 flex justify-between items-center hover:border-blue-300 transition-colors"
          >
            <div>
              <h3 className="font-semibold text-slate-800">{todo.title}</h3>
              <p className="text-sm text-slate-500">{todo.description}</p>
            </div>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2 text-slate-400 hover:text-blue-600">
                <Edit3 size={18} />
              </button>
              <button
                onClick={() => handleDelete(todo.id)}
                className="p-2 text-slate-400 hover:text-red-600"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
