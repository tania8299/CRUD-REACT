import React from "react";
import { useNavigate } from "react-router-dom";

function UserList({ users, setUsers }) {
    const navigate = useNavigate();

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            setUsers(users.filter((u) => u.id !== id));
        }
    };

    return (
        <div className="bg-white shadow rounded-lg overflow-x-auto">
            <table className="w-full border-collapse">
                <thead className="bg-gray-400">
                    <tr>
                        <th className="px-6 py-3">ID</th>
                        <th className="px-6 py-3">Name</th>
                        <th className="px-6 py-3">Email</th>
                        <th className="px-6 py-3">Mobile</th>
                        <th className="px-6 py-3">Address</th>
                        <th className="px-6 py-3">Actions</th>
                    </tr>
                </thead>


                <tbody>
                    {users.map((u) => (
                        <tr key={u.id} className="border-t">
                            <td className="px-6 py-4">{u.id}</td>
                            <td className="px-6 py-4">{u.name}</td>
                            <td className="px-6 py-4">{u.email}</td>
                            <td className="px-6 py-4">{u.mobile}</td>
                            <td className="px-6 py-4">{u.address}</td>
                            <td className="px-6 py-4 space-x-2">
                                <button
                                    onClick={() => navigate(`/edit/${u.id}`)}
                                    className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() =>
                                        setUsers(users.filter((x) => x.id !== u.id))
                                    }
                                    className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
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

export default UserList;
