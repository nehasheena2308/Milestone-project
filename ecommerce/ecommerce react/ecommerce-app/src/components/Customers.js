import React, { useState, useEffect } from "react";
import {
    getCustomers,
    addCustomer,
    updateCustomer,
    deleteCustomer
} from "../service/apiService";

function Customers() {
    const [customers, setCustomers] = useState([]);

    const [form, setForm] = useState({
        customerId: "",
        name: "",
        email: "",
        city: ""
    });

    const [editId, setEditId] = useState(null);

    // GET - Fetch Customers
    const fetchCustomers = async () => {
        try {
            const response = await getCustomers();
            setCustomers(response.data);
        } catch (error) {
            console.log(error);
            alert("Unable to fetch customers");
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // POST - Add / PATCH - Update Customer
    const handleSubmit = async (e) => {
        e.preventDefault();

        const customerData = {
            ...form,
            customerId: Number(form.customerId)
        };

        try {
            if (editId === null) {
                await addCustomer(customerData);
                alert("Customer added successfully!");
            } else {
                await updateCustomer(editId, customerData);
                alert("Customer updated successfully!");
            }

            fetchCustomers();
            clearForm();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.error || "Operation failed");
        }
    };

    // Edit Customer
    const editCustomer = (customer) => {
        setForm({
            customerId: customer.customerId,
            name: customer.name,
            email: customer.email,
            city: customer.city
        });

        setEditId(customer.customerId);
    };

    // PATCH - Update Only City
    const patchCustomer = async (id) => {
        const newCity = prompt("Enter new city:");

        if (newCity === null || newCity.trim() === "") {
            return;
        }

        try {
            await updateCustomer(id, {
                city: newCity
            });

            alert("City updated successfully!");
            fetchCustomers();

        } catch (error) {
            console.log(error);
            alert("City update failed");
        }
    };

    // DELETE Customer
    const removeCustomer = async (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            try {
                await deleteCustomer(id);
                alert("Customer deleted successfully!");
                fetchCustomers();

            } catch (error) {
                console.log(error);
                alert("Delete failed");
            }
        }
    };

    // Clear form
    const clearForm = () => {
        setForm({
            customerId: "",
            name: "",
            email: "",
            city: ""
        });

        setEditId(null);
    };

    return (
        <div className="section">
            <h2>Customer Management</h2>

            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="customerId"
                    placeholder="Customer ID"
                    value={form.customerId}
                    onChange={handleChange}
                    required
                    disabled={editId !== null}
                />

                <input
                    type="text"
                    name="name"
                    placeholder="Customer Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="city"
                    placeholder="City"
                    value={form.city}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId === null ? "Add Customer" : "Update Customer"}
                </button>

                {editId !== null && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Customer List</h3>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>City</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer) => (
                        <tr key={customer._id}>
                            <td>{customer.customerId}</td>
                            <td>{customer.name}</td>
                            <td>{customer.email}</td>
                            <td>{customer.city}</td>
                            <td>
                                <button onClick={() => editCustomer(customer)}>
                                    Edit
                                </button>

                                <button onClick={() => patchCustomer(customer.customerId)}>
                                    Patch
                                </button>

                                <button onClick={() => removeCustomer(customer.customerId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                    {customers.length === 0 && (
                        <tr>
                            <td colSpan="5">No customers found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Customers;