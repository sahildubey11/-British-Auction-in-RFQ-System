const mongoose= require("mongoose");
const logSchema= new mongoose.Schema({
  rfqId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "RFQ",
  },
  message: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
module.exports= mongoose.model("Log", logSchema);