import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import 'react-toastify/ReactToastify.css'
import Header from "./components/Header";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SinglePost from "./pages/SinglePost";
import EditPost from "./pages/EditPost";


function App() {
  return (
    
    <>
     <Router>
      <Header></Header>
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/post/:id" element={<SinglePost />} />
           {/* <Route path="/editpost/:id" element={<EditPost />} /> */}
           <Route path="/posts/:id/edit" element={<EditPost />} />
        </Routes>
      </div>
    </Router>
    <ToastContainer/>
    </>
   
  );
}

export default App;
