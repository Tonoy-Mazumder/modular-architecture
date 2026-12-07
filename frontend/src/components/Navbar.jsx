import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-900 px-6 py-4 shadow-md">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">User Management</h1>

        <div className="flex gap-3">
          <Link
            to="/"
            className="px-4 py-2 rounded-lg text-gray-300 hover:bg-blue-600 hover:text-white transition"
          >
            User list
          </Link>
          <Link
            to="/create-user"
            className="px-4 py-2 rounded-lg text-gray-300 hover:bg-blue-600 hover:text-white transition"
          >
            Create user
          </Link>

          <Link
            to="/update-user"
            className="px-4 py-2 rounded-lg text-gray-300 hover:bg-blue-600 hover:text-white transition"
          >
            Update user
          </Link>
          <Link
            to="/delete-user"
            className="px-4 py-2 rounded-lg text-gray-300 hover:bg-blue-600 hover:text-white transition"
          >
            
            Delete user
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
