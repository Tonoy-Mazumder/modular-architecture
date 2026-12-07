import { useEffect, useState } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then((res) => res.json())
      .then((data) => setUsers(data.data));
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto mt-8 p-5 bg-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-5">
        Users List
        <span className="ml-2 text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded-full">
          {users.length}
        </span>
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {users.map((user) => (
          <div
            key={user._id}
            className="p-4 bg-gray-50 border border-gray-200 rounded-lg hover:shadow-md transition"
          >
            <h3 className="font-semibold text-gray-800">{user.name}</h3>
            <p className="text-sm text-gray-500 mt-1">{user.email}</p>
            <p className="text-sm text-gray-500">Age: {user.age}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;