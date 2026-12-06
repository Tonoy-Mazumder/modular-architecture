import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AddUsers from "./pages/AddUser";
import UserList from "./pages/UserList";



function App() {
  return (
    <>
      <BrowserRouter>
        <nav>
          <Link to="/">Add User</Link>
          {" | "}
          <Link to="/users">User List</Link>
        </nav>

        <Routes>
          <Route path="/" element={<AddUsers />} />
          <Route path="/users" element={<UserList />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
