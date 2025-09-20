import Navbar from "./components/navbar/navBar";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home"; // مثال على صفحة
import "../src/styles/index.css";
import Footer from "./components/Footer";
import Profile from "./pages/Profile";
// import Favorites from "./pages/Favorites"; // مثال ثاني

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Profile" element={<Profile />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
