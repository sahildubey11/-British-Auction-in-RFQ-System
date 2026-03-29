require("dotenv").config();
const cors = require("cors");
const express = require("express");
const connectDB= require("./config/db");
const rfqRoutes= require("./routes/rfq.routes");
const bidRoutes= require("./routes/bid.routes");
const aiRoutes= require("./routes/ai.routes");
const app= express();
app.use(cors());

app.use("/ai", aiRoutes);

app.use(express.json());
connectDB();
app.use("/rfq", rfqRoutes);
app.use("/bid", bidRoutes);

app.get("/", (res)=> {
  res.send("RFQ Auction API Running");
});

const PORT= process.env.PORT || 5000;

app.listen(PORT, ()=> {
  console.log(`Server running on port ${PORT}`);
});

