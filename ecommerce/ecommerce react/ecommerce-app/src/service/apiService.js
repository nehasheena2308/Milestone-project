import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000"
});

// PRODUCT APIs
export const getProducts = () => API.get("/products");

export const addProduct = (product) =>
    API.post("/products", product);

export const updateProduct = (id, product) =>
    API.patch(`/products/${id}`, product);

export const deleteProduct = (id) =>
    API.delete(`/products/${id}`);


// CUSTOMER APIs
export const getCustomers = () => API.get("/customers");

export const addCustomer = (customer) =>
    API.post("/customers", customer);

export const updateCustomer = (id, customer) =>
    API.patch(`/customers/${id}`, customer);

export const deleteCustomer = (id) =>
    API.delete(`/customers/${id}`);


// ORDER APIs
export const getOrders = () => API.get("/orders");

export const addOrder = (order) =>
    API.post("/orders", order);

export const updateOrder = (id, order) =>
    API.patch(`/orders/${id}`, order);

export const deleteOrder = (id) =>
    API.delete(`/orders/${id}`);

export default API;