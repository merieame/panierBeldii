import Login from "./components/login/Login";
import Signup from "./components/signup/Signup";
import Home from "./components/home/Home";
import Panier from "./components/panier/Panier";
import Profil from "./components/profil/Profil";
import Livraisons from "./components/livraisons/Livraisons";
import Contact from "./components/contact/Contact";
import { Routes, Route, useLocation } from "react-router-dom";
import "./App.css";

function App() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <div key={location.pathname} className="route-enter">
        <Routes location={location}>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/panier" element={<Panier />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/livraisons" element={<Livraisons />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
