import { useState } from "react";
import { toast } from "react-toastify";

export default function CreateUser() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  console.log(`name${name} email:${email} age: ${age}`);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const userData = {
      name,
      email,
      age,
    };
    try {
      const res = await fetch("http://localhost:5000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });
      if (!res.ok) {
        toast.error(data.message || "Failed to create user");
        return;
      }
      const data = await res.json();

      toast.success(data.message);
    } catch (error) {
      console.log(error);
    }
  };
  return (
  
<div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md border border-gray-200">
  <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">
    Create User
  </h1>

  <form onSubmit={handleSubmit} className="space-y-4">

    <input
      type="text"
      placeholder="Enter name"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
    />

    <input
      type="email"
      placeholder="Enter email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
    />

    <input
      type="number"
      placeholder="Enter age"
      value={age}
      onChange={(e) => setAge(e.target.value)}
      className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
    />

    <button
      type="submit"
      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
    >
      Create User
    </button>

  </form>
</div>

  );
}

