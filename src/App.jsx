import React from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { MyStore } from "./context/MyContext";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col gap-3">
      <nav>
        <Navbar />
      </nav>

      <AppRoutes />
    </div>
  );
};

export default App;
