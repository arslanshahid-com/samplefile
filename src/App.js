import "./App.css";
import About from "./components/About/about";
import Error from "./components/Error/error";
import Home from "./components/Home/home";

import {
  BrowserRouter as Routers,
  Routes,
  Route,
  Link,
} from "react-router-dom";
import Contact from "./components/Contact/contact";
import { useState } from "react";


function App() {
  const [themeMode, setThemeMode] = useState("light");
  const lightTheme = () =>{
    setThemeMode("light")
  }
  const darkMode = () => {
    setThemeMode("dark")
  }
  return (
    <Routers>
      <div>
        <h1>Hello Routing</h1>
        <div className="nav">
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>About</Link>
          <Link to={"/contact"}>Contact Us</Link>
        </div>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Error />} />
        </Routes>
       
      </div>
    </Routers>
  );
}

export default App;
