import { useEffect, useState } from "react";

const UpdateUser = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.data));
  }, []);

  console.log(selectedUser);
  return (
    <div className="max-w-5xl mx-auto mt-8 p-5">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Update Users</h1>
      {selectedUser && (
        <div className="max-w-md mx-auto mb-8 p-6 bg-white rounded-xl shadow-md">
          <h2 className="text-xl font-bold mb-4">Update User</h2>

          <form>
            <input
              type="text"
              placeholder="Name"
              defaultValue={selectedUser.name}
              className="w-full p-3 border rounded-lg mb-3"
            />

            <input
              type="email"
              placeholder="Email"
              defaultValue={selectedUser.email}
              className="w-full p-3 border rounded-lg mb-3"
            />

            <input
              type="number"
              placeholder="Age"
              defaultValue={selectedUser.age}
              className="w-full p-3 border rounded-lg mb-3"
            />

            <button className="w-full bg-green-600 text-white py-2 rounded-lg">
              Update User
            </button>
          </form>
        </div>
      )}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {users.map((user) => (
          <div
            key={user._id}
            className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm"
          >
            <h2 className="font-semibold text-gray-800">{user.name}</h2>

            <p className="text-sm text-gray-500 mt-1">{user.email}</p>

            <p className="text-sm text-gray-500 mb-3">Age: {user.age}</p>

            <button
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              onClick={() => setSelectedUser(user)}
            >
              Edit User
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UpdateUser;
