import express from "express";
import cors from "cors";

const app = express();
app.use(cors());

app.get("/api/stock/:symbol", async (req, res) => {
    res.json([
        { symbol: "AAPL",name: "Apple Inc.", price: 150.00 ,change: 1.5, currency: "USD"},
        { symbol: "GOOGL",name: "Alphabet Inc.", price: 2800.00 ,change: -10.0, currency: "USD"},
        { symbol: "MSFT",name: "Microsoft Corporation", price: 300.00 ,change: 2.0, currency: "USD"},
    ]);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

