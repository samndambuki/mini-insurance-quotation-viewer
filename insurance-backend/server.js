const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Health Basic",
    premium: 3000,
    coverage: "Inpatient up to 500K",
    validity: "1 Year",
  },
  {
    id: 2,
    name: "Health Plus",
    premium: 7000,
    coverage: "Inpatient + Outpatient up to 1M",
    validity: "1 Year",
  },
  {
    id: 3,
    name: "Family Plan",
    premium: 12000,
    coverage: "Family cover up to 2M",
    validity: "1 Year",
  },
];

// routes
app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }
  res.json(product);
});

app.listen(PORT, () => {
  console.log(`app is running at http://localhost:${PORT}`);
});
