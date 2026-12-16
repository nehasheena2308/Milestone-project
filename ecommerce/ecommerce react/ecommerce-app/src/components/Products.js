import React, { useState, useEffect } from "react";
import {
    getProducts,
    addProduct,
    updateProduct,
    deleteProduct
} from "../service/apiService";

function Products() {
    const [products, setProducts] = useState([]);

    const [form, setForm] = useState({
        productId: "",
        productName: "",
        category: "",
        price: ""
    });

    const [editId, setEditId] = useState(null);

    // GET - Fetch Products
    const fetchProducts = async () => {
        try {
            const response = await getProducts();
            setProducts(response.data);
        } catch (error) {
            console.log(error);
            alert("Unable to fetch products");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // POST - Add / PATCH - Update
    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = {
            ...form,
            productId: Number(form.productId),
            price: Number(form.price)
        };

        try {
            if (editId === null) {
                await addProduct(productData);
                alert("Product added successfully!");
            } else {
                await updateProduct(editId, productData);
                alert("Product updated successfully!");
            }

            fetchProducts();
            clearForm();

        } catch (error) {
            console.log(error);
            alert(error.response?.data?.error || "Operation failed");
        }
    };

    // Edit Product
    const editProduct = (product) => {
        setForm({
            productId: product.productId,
            productName: product.productName,
            category: product.category,
            price: product.price
        });

        setEditId(product.productId);
    };

    // PATCH - Update Only Price
    const patchProduct = async (id) => {
        const newPrice = prompt("Enter new price:");

        if (
            newPrice === null ||
            newPrice.trim() === "" ||
            Number(newPrice) <= 0
        ) {
            return;
        }

        try {
            await updateProduct(id, {
                price: Number(newPrice)
            });

            alert("Price updated successfully!");
            fetchProducts();

        } catch (error) {
            console.log(error);
            alert("Price update failed");
        }
    };

    // DELETE Product
    const removeProduct = async (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            try {
                await deleteProduct(id);
                alert("Product deleted successfully!");
                fetchProducts();
            } catch (error) {
                console.log(error);
                alert("Delete failed");
            }
        }
    };

    const clearForm = () => {
        setForm({
            productId: "",
            productName: "",
            category: "",
            price: ""
        });

        setEditId(null);
    };

    return (
        <div className="section">
            <h2>Product Management</h2>

            <form className="form" onSubmit={handleSubmit}>
                <input
                    type="number"
                    name="productId"
                    placeholder="Product ID"
                    value={form.productId}
                    onChange={handleChange}
                    required
                    disabled={editId !== null}
                />

                <input
                    type="text"
                    name="productName"
                    placeholder="Product Name"
                    value={form.productName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={form.category}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="price"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange}
                    required
                />

                <button type="submit">
                    {editId === null ? "Add Product" : "Update Product"}
                </button>

                {editId !== null && (
                    <button type="button" onClick={clearForm}>
                        Cancel
                    </button>
                )}
            </form>

            <h3>Product List</h3>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {products.map((product) => (
                        <tr key={product._id}>
                            <td>{product.productId}</td>
                            <td>{product.productName}</td>
                            <td>{product.category}</td>
                            <td>{product.price}</td>
                            <td>
                                <button onClick={() => editProduct(product)}>
                                    Edit
                                </button>

                                <button onClick={() => patchProduct(product.productId)}>
                                    Patch
                                </button>

                                <button onClick={() => removeProduct(product.productId)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}

                    {products.length === 0 && (
                        <tr>
                            <td colSpan="5">No products found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default Products;