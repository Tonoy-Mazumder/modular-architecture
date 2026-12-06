import "./App.css";
import { BrowserRouter, Routes, Route} from "react-router-dom";
import AddUsers from "./pages/AddUser";
import UserList from "./pages/UserList";
import Navbar from "./components/Navbar";



function App() {
  return (
    <>
      <BrowserRouter>
       <Navbar></Navbar>

        <Routes>
          <Route path="/" element={<AddUsers />} />
          <Route path="/users" element={<UserList />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
