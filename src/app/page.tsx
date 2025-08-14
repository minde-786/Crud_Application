"use client";

import { useState, useEffect, ChangeEvent } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Page() {
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingId, setEditingId] = useState<number | null>(null);

  const apiUrl = "http://localhost/users-api/api.php";

  
  const fetchUsers = async () => {
    try {
      const res = await fetch(apiUrl);
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  
  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  
  const handleAdd = async () => {
    if (!form.name || !form.email) return;
    try {
      await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setForm({ name: "", email: "" });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  
  const handleEdit = (user: User) => {
    setEditingId(user.id);
    setForm({ name: user.name || "", email: user.email || "" });
  };

  
  const handleUpdate = async () => {
    if (!form.name || !form.email || editingId === null) return;
    try {
      await fetch(apiUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: editingId }),
      });
      setEditingId(null);
      setForm({ name: "", email: "" });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  
  const handleDelete = async (id: number) => {
    try {
      await fetch(`${apiUrl}?id=${id}`, { method: "DELETE" });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-4 bg-white shadow rounded hover:shadow-2xl">
      <h1 className="text-2xl font-bold mb-4 text-center">User CRUD App</h1>

      
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="border p-2 flex-1 rounded"
          value={form.name}
          onChange={handleFormChange}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="border p-2 flex-1 rounded"
          value={form.email}
          onChange={handleFormChange}
        />
        {editingId ? (
          <button
            className="bg-yellow-500 text-white px-4 rounded"
            onClick={handleUpdate}
          >
            Update
          </button>
        ) : (
          <button
            className="bg-blue-500 text-white px-4 rounded"
            onClick={handleAdd}
          >
            Add
          </button>
        )}
      </div>

      
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">ID</th>
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Email</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="border px-2 py-1">{user.id}</td>
              <td className="border px-2 py-1">{user.name}</td>
              <td className="border px-2 py-1">{user.email}</td>
              <td className="border px-2 py-1 flex gap-2">
                <button
                  className="bg-yellow-400 px-2 rounded"
                  onClick={() => handleEdit(user)}
                >
                  Edit
                </button>
                <button
  className="bg-red-500 text-white px-2 rounded"
  onClick={() => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      handleDelete(user.id);
    }
  }}
>
  Delete
</button>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
