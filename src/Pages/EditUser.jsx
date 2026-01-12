import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../Components/Header";

function EditUser({ users, setUsers }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((u) => u.id === parseInt(id));

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  const handleUpdate = (e) => {
    e.preventDefault();

    const updatedUsers = users.map((u) =>
      u.id === user.id ? { ...u, name, email } : u
    );

    setUsers(updatedUsers);
    navigate("/");
  };

  return (
    <>
      <Header title="Edit User" />

      <main className="w-full px-6">
        <div className="max-w-xl mx-auto bg-white shadow rounded-lg p-6">
          <form onSubmit={handleUpdate} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
            >
              Update User
            </button>
          </form>
        </div>
      </main>
    </>
  );
}

export default EditUser;
