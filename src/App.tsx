import Footer from "./layouts/header-footer/Footer";
import Navbar from "./layouts/header-footer/Navbar";
import Home from "./layouts/home/Home";
import "./App.css";
import { useState } from "react";
function App() {
  const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");

  return (
    <div className="app">
      <Navbar
        tuKhoaTimKiem={tuKhoaTimKiem}
        setTuKhoaTimKiem={setTuKhoaTimKiem}
      />
      <Home tuKhoaTimKiem={tuKhoaTimKiem} />
      <Footer />
    </div>
  );
}

export default App;
