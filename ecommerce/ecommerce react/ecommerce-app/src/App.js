import React, { useState } from "react";
import Customers from "./components/Customers";
import Products from "./components/Products";
import Orders from "./components/Orders";
import "./App.css";

function App() {
    const [activePage, setActivePage] = useState("customers");

    return (
        <div className="app">
            <h1>E-Commerce Management System</h1>

            <nav className="navbar">
                <button
                    className={activePage === "customers" ? "active" : ""}
                    onClick={() => setActivePage("customers")}
                >
                    Customers
                </button>

                <button
                    className={activePage === "products" ? "active" : ""}
                    onClick={() => setActivePage("products")}
                >
                    Products
                </button>

                <button
                    className={activePage === "orders" ? "active" : ""}
                    onClick={() => setActivePage("orders")}
                >
                    Orders
                </button>
            </nav>

            <div className="content">
                {activePage === "customers" && <Customers />}
                {activePage === "products" && <Products />}
                {activePage === "orders" && <Orders />}
            </div>
        </div>
    );
}

export default App;