import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/about";
import Services from "./pages/services"
import Contact from "./pages/Contact";
function App() {
    return (
        <>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services/>} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </>
    );
}

export default App;