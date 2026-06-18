import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Story from "@/pages/Story";
import Restaurants from "@/pages/Restaurants";
import RestaurantDetail from "@/pages/RestaurantDetail";
import About from "@/pages/About";
import Contact from "@/pages/Contact";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/our-story" element={<Story />} />
            <Route path="/our-restaurants" element={<Restaurants />} />
            <Route path="/our-restaurants/:slug" element={<RestaurantDetail />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster
        theme="dark"
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#0A0A0A",
            border: "1px solid rgba(212,175,55,0.4)",
            color: "#F5F1E8",
            borderRadius: 0,
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.05em",
          },
        }}
      />
    </div>
  );
}

export default App;
