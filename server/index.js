const express = require("express");
const app = express();
const cors = require("cors");
app.use(cors(
    {
        origin: "http://localhost:3001",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    }
));
app.use(express.json());
const pincodeRoutes = require("./routes/pincoderoutes");

app.use("/api/pincode", pincodeRoutes);

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});