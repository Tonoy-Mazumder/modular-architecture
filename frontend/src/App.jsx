import "./App.css";
import { BrowserRouter, Routes, Route} from "react-router-dom";

import Navbar from "./components/Navbar";
import CreateUser from "./pages/CreateUser";
import UserList from "./pages/UserList";
import DeleteUser from "./pages/DeleteUser";
import UpdateUser from "./pages/UpdateUser";



function App() {
  return (
    <>
      <BrowserRouter>
       <Navbar></Navbar>

        <Routes>
          <Route path="/" element={<UserList/>} />
          <Route path="/create-user" element={<CreateUser />} />
          <Route path="/update-user" element={<UpdateUser />} />
          <Route path="/delete-user" element={<DeleteUser />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
