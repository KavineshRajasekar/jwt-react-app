import { Routes, Route } from "react-router-dom";
import Login from "./page/Login";
import Register from "./page/Register";
import Profile from "./page/Profile";
import UserList from "./page/UserList";
import AuthCheck from "./AuthCheck";

function App() {
  return (
    <>
      <AuthCheck />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/userlist" element={<UserList />} />
      </Routes>
    </>
  );
}

export default App;
