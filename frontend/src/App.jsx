import React from "react";
import Navbar from "./components/Navbar/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home/Home";
import PlaceOrder from "./pages/PlaceOrder/PlaceOrder";
import Cart from "./pages/Cart/Cart";
import MimiKitchenLanding from "./components/midlexlanding/MimiKitchenLanding";

const App = () => {
  return (
    <div className="app">
      <MimiKitchenLanding/>
    </div>
  );
};

export default App;
