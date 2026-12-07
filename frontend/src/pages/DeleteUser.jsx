import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const DeleteUser = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.data));
  }, []);

const handleDelete = async (id) => {
  try {
    const res = await fetch(`http://localhost:5000/api/users/${id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
      toast.error(data.message || "Failed to delete user");
      return;
    }

    setUsers((prevUsers) =>
      prevUsers.filter((user) => user._id !== id)
    );

    toast.success(data.message);
  } catch (error) {
    toast.error("Server connection failed");
    console.log(error);
  }
};
  console.log(users);

  return (
    <div className="w-full max-w-5xl mx-auto mt-10 px-4">
      <div className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Users List</h2>

          <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full font-semibold">
            {users.length} Users
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {users.map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between gap-3 p-4 bg-gray-50 border border-gray-200 rounded-xl hover:shadow-sm transition"
            >
              <p className="font-medium text-gray-800 truncate">{user.name}</p>

              <button className="shrink-0 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-3 py-2 rounded-lg transition"
              onClick={()=>handleDelete(user._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeleteUser 

