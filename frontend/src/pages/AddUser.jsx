import { useState } from "react";
import { toast } from "react-toastify";

export default function AddUsers() {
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
    <div>
      <h1>Create User</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button type="submit">Create User</button>
      </form>
      <h3>Name: {name}</h3>
      <h3>Email: {email}</h3>
      <h3>Age: {age}</h3>
    </div>
  );
}

