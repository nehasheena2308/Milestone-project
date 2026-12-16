// 1. Initialise Express
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = 5000;

// 2. JSON Middleware
app.use(express.json());

// 3. Enable CORS
const corsOption = {
    origin: ["http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH"]
};

app.use(cors(corsOption));

// 4. Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/ecommercedb")
.then(() => {
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch(err => console.log(err));


// ================= PRODUCT MANAGEMENT =================

// 5. Create Product Schema
const productSchema = new mongoose.Schema({
    productId: {
        type: Number,
        required: true,
        unique: true
    },
    productName: String,
    category: String,
    price: Number
}, 
);

// 6. Create Product Model
const Product = mongoose.model("Product", productSchema);


// 7. Health Check
app.get("/", (req, res) => {
    console.log("Request received at /");
    res.send("E-Commerce application is running successfully with MongoDB.");
});


// 8. Add Product
app.post("/products", async (req, res) => {
    try {
        const product = new Product(req.body);
        const result = await product.save();

        console.log(result);
        res.status(201).json({
            message: "Product saved successfully",
            data: result
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// 9. Fetch All Products
app.get("/products", async (req, res) => {
    try {
        const output = await Product.find();
        res.json(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 10. Fetch Product by ID
app.get("/products/:id", async (req, res) => {
    try {
        const product = await Product.findOne({
            productId: Number(req.params.id)
        });

        if (!product) {
            return res.status(404).json({
                error: "Product not found"
            });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 11. Delete Product by ID
app.delete("/products/:id", async (req, res) => {
    try {
        const result = await Product.findOneAndDelete({
            productId: Number(req.params.id)
        });

        if (!result) {
            return res.status(404).json({
                error: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 12. PATCH Product by ID
app.patch("/products/:id", async (req, res) => {
    try {
        const updatedProduct = await Product.findOneAndUpdate(
            { productId: Number(req.params.id) },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                error: "Product not found"
            });
        }

        console.log(updatedProduct);

        res.status(200).json({
            message: "Product updated successfully",
            data: updatedProduct
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 13. Filter Products by Category
// Example: /productsbyCategory?category=Electronics

app.get("/productsbyCategory", async (req, res) => {
    try {
        const category = req.query.category;

        if (!category) {
            return res.status(400).json({
                error: "Missing required query parameter: category"
            });
        }

        const result = await Product.find({
            category: category
        });

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 14. Sort Products by Price
// Example: /productsSort?sort=low
// Example: /productsSort?sort=high

app.get("/productsSort", async (req, res) => {
    try {
        let products;

        if (req.query.sort === "low") {
            products = await Product.find().sort({ price: 1 });
        } else if (req.query.sort === "high") {
            products = await Product.find().sort({ price: -1 });
        } else {
            return res.status(400).json({
                error: "Use sort=low or sort=high"
            });
        }

        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 15. Fetch Product Count
app.get("/productsStats", async (req, res) => {
    try {
        const output = await Product.countDocuments();
        res.json({ totalProducts: output });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 16. Limit Products
// Example: /productsLimit?limit=3

app.get("/productsLimit", async (req, res) => {
    try {
        const limit = Number(req.query.limit) || 5;

        const products = await Product.find().limit(limit);

        res.json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ================= CUSTOMER MANAGEMENT =================


// 17. Create Customer Schema
const customerSchema = new mongoose.Schema({
    customerId: {
        type: Number,
        required: true,
        unique: true
    },
    name: String,
    email: String,
    city: String
}, {
    timestamps: true
});


// 18. Create Customer Model
const Customer = mongoose.model("Customer", customerSchema);


// 19. Add Customer
app.post("/customers", async (req, res) => {
    try {
        const customer = new Customer(req.body);
        const result = await customer.save();

        console.log(result);

        res.status(201).json({
            message: "Customer saved successfully",
            data: result
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// 20. Fetch All Customers
app.get("/customers", async (req, res) => {
    try {
        const output = await Customer.find();
        res.json(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 21. Fetch Customer by ID
app.get("/customers/:id", async (req, res) => {
    try {
        const customer = await Customer.findOne({
            customerId: Number(req.params.id)
        });

        if (!customer) {
            return res.status(404).json({
                error: "Customer not found"
            });
        }

        res.json(customer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 22. Delete Customer by ID
app.delete("/customers/:id", async (req, res) => {
    try {
        const result = await Customer.findOneAndDelete({
            customerId: Number(req.params.id)
        });

        if (!result) {
            return res.status(404).json({
                error: "Customer not found"
            });
        }

        res.status(200).json({
            message: "Customer deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 23. PATCH Customer by ID
app.patch("/customers/:id", async (req, res) => {
    try {
        const updatedCustomer = await Customer.findOneAndUpdate(
            { customerId: Number(req.params.id) },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedCustomer) {
            return res.status(404).json({
                error: "Customer not found"
            });
        }

        console.log(updatedCustomer);

        res.status(200).json({
            message: "Customer updated successfully",
            data: updatedCustomer
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 24. Filter Customers by City
// Example: /customersbyCity?city=Chennai

app.get("/customersbyCity", async (req, res) => {
    try {
        const city = req.query.city;

        if (!city) {
            return res.status(400).json({
                error: "Missing required query parameter: city"
            });
        }

        const result = await Customer.find({
            city: city
        });

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 25. Sort Customers by Created Date
// Example: /customersSort?sort=latest
// Example: /customersSort?sort=oldest

app.get("/customersSort", async (req, res) => {
    try {
        let customers;

        if (req.query.sort === "latest") {
            customers = await Customer.find().sort({ createdAt: -1 });
        } else if (req.query.sort === "oldest") {
            customers = await Customer.find().sort({ createdAt: 1 });
        } else {
            return res.status(400).json({
                error: "Use sort=latest or sort=oldest"
            });
        }

        res.json(customers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 26. Fetch Customer Count
app.get("/customersStats", async (req, res) => {
    try {
        const output = await Customer.countDocuments();
        res.json({ totalCustomers: output });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 27. Limit Customers
// Example: /customersLimit?limit=3

app.get("/customersLimit", async (req, res) => {
    try {
        const limit = Number(req.query.limit) || 5;

        const customers = await Customer.find().limit(limit);

        res.json(customers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// ================= ORDER MANAGEMENT =================


// 28. Create Order Schema
const orderSchema = new mongoose.Schema({
    orderId: {
        type: Number,
        required: true,
        unique: true
    },
    customerId: {
        type: Number,
        required: true
    },
    productId: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        enum: ["Pending", "Processing", "Delivered", "Cancelled"],
        default: "Pending"
    }
}, {
    timestamps: true
});


// 29. Create Order Model
const Order = mongoose.model("Order", orderSchema);


// 30. Add Order
app.post("/orders", async (req, res) => {
    try {
        const order = new Order(req.body);
        const result = await order.save();

        console.log(result);

        res.status(201).json({
            message: "Order saved successfully",
            data: result
        });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// 31. Fetch All Orders
app.get("/orders", async (req, res) => {
    try {
        const output = await Order.find();
        res.json(output);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 32. Fetch Order by ID
app.get("/orders/:id", async (req, res) => {
    try {
        const order = await Order.findOne({
            orderId: Number(req.params.id)
        });

        if (!order) {
            return res.status(404).json({
                error: "Order not found"
            });
        }

        res.json(order);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 33. Delete Order by ID
app.delete("/orders/:id", async (req, res) => {
    try {
        const result = await Order.findOneAndDelete({
            orderId: Number(req.params.id)
        });

        if (!result) {
            return res.status(404).json({
                error: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order deleted successfully"
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 34. PATCH Order by ID
app.patch("/orders/:id", async (req, res) => {
    try {
        const updatedOrder = await Order.findOneAndUpdate(
            { orderId: Number(req.params.id) },
            { $set: req.body },
            { new: true, runValidators: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({
                error: "Order not found"
            });
        }

        console.log(updatedOrder);

        res.status(200).json({
            message: "Order updated successfully",
            data: updatedOrder
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 35. Filter Orders by Status
// Example: /ordersbyStatus?status=Pending

app.get("/ordersbyStatus", async (req, res) => {
    try {
        const status = req.query.status;

        if (!status) {
            return res.status(400).json({
                error: "Missing required query parameter: status"
            });
        }

        const result = await Order.find({
            status: status
        });

        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 36. Sort Orders by Created Date
// Example: /ordersSort?sort=latest
// Example: /ordersSort?sort=oldest

app.get("/ordersSort", async (req, res) => {
    try {
        let orders;

        if (req.query.sort === "latest") {
            orders = await Order.find().sort({ createdAt: -1 });
        } else if (req.query.sort === "oldest") {
            orders = await Order.find().sort({ createdAt: 1 });
        } else {
            return res.status(400).json({
                error: "Use sort=latest or sort=oldest"
            });
        }

        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 37. Fetch Order Count
app.get("/ordersStats", async (req, res) => {
    try {
        const output = await Order.countDocuments();
        res.json({ totalOrders: output });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// 38. Limit Orders
// Example: /ordersLimit?limit=3

app.get("/ordersLimit", async (req, res) => {
    try {
        const limit = Number(req.query.limit) || 5;

        const orders = await Order.find().limit(limit);

        res.json(orders);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});