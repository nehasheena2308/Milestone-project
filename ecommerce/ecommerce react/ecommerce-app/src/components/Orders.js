import React, { useState, useEffect } from "react";
import {
    getOrders,
    addOrder,
    updateOrder,
    deleteOrder
} from "../service/apiService";

function Orders() {
    const [orders, setOrders] = useState([]);

    const [form, setForm] = useState({
        orderId: "",
        customerId: "",
        productId: "",
        status: "Pending"
    });

    const [editId, setEditId] = useState(null);

    const fetchOrders = async () => {
        try {
            const response = await getOrders();
            setOrders(response.data);
        } catch (error) {
            console.error("Error fetching orders:", error);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const orderData = {
                orderId: Number(form.orderId),
                customerId: Number(form.customerId),
                productId: Number(form.productId),
                status: form.status
            };

            if (editId) {
                await updateOrder(editId, orderData);
                alert("Order updated successfully!");
            } else {
                await addOrder(orderData);
                alert("Order added successfully!");
            }

            setForm({
                orderId: "",
                customerId: "",
                productId: "",
                status: "Pending"
            });

            setEditId(null);
            fetchOrders();

        } catch (error) {
            alert(error.response?.data?.error || "Error saving order");
        }
    };

    const handleEdit = (order) => {
        setForm({
            orderId: order.orderId,
            customerId: order.customerId,
            productId: order.productId,
            status: order.status
        });

        setEditId(order.orderId);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this order?")) {
            try {
                await deleteOrder(id);
                alert("Order deleted successfully!");
                fetchOrders();
            } catch (error) {
                alert(error.response?.data?.error || "Error deleting order");
            }
        }
    };

    return (
        <div>
            <h2>Order Management</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="orderId"
                    placeholder="Order ID"
                    value={form.orderId}
                    onChange={handleChange}
                    required
                    disabled={editId !== null}
                />

                <input
                    type="number"
                    name="customerId"
                    placeholder="Customer ID"
                    value={form.customerId}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="productId"
                    placeholder="Product ID"
                    value={form.productId}
                    onChange={handleChange}
                    required
                />

                <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                >
                    <option value="Pending">Pending</option>
                    <option value="Processing">Processing</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                </select>

                <button type="submit">
                    {editId ? "Update Order" : "Add Order"}
                </button>
            </form>

            <h3>Order List</h3>

            <table>
                <thead>
                    <tr>
                        <th>Order ID</th>
                        <th>Customer ID</th>
                        <th>Product ID</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map((order) => (
                        <tr key={order._id}>
                            <td>{order.orderId}</td>
                            <td>{order.customerId}</td>
                            <td>{order.productId}</td>
                            <td>{order.status}</td>
                            <td>
                                <button onClick={() => handleEdit(order)}>
                                    Edit
                                </button>

                                <button onClick={() => handleDelete(order.orderId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Orders;