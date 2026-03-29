const mongoose= require("mongoose");
const bidSchema= new mongoose.Schema(
    {
        rfqId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "RFQ",
        required: true,
    },
    supplierName:{
        type:String,
        required:true,
    },
    amount:{
        type:Number,
        required:true,
    },
    createdAt:{
        type:Date,
        default:Date.now,
    },
    }
    
);
module.exports = mongoose.model("Bid", bidSchema);