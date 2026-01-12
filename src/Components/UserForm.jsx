import { useState } from "react";

function UserForm({ users, setUsers }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [address, setAddress] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setMobile("");
    setAddress("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !mobile || !address) {
      alert("Please fill all fields");
      return;
    }

    setUsers([
      ...users,
      {
        id: users.length + 1,
        name,
        email,
        mobile,
        address,
      },
    ]);

    resetForm();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
        />

        <input
          className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </div>

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={resetForm}
          className="px-6 py-2 rounded-lg border bg-red-700 border-gray-300 text-white hover:bg-red-600"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="px-6 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
        >
          Add User
        </button>
      </div>
    </form>
  );
}

export default UserForm;
