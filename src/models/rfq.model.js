const mongoose = require("mongoose");

const rfqSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    bidStartTime: {
      type: Date,
      required: true,
    },
    bidCloseTime: {
      type: Date,
      required: true,
    },
  
    forcedCloseTime: {
      type: Date,
      required: true,
    },
    triggerWindow: {
      type: Number, 
      required: true,
    },
    extensionDuration: {
      type: Number,
      required: true,
    },

    extensionType: {
      type: String,
      enum: ["BID","RANK_CHANGE","L1_CHANGE"],
      required: true,
    },

    status: {
      type: String,
      enum: ["ACTIVE","CLOSED","FORCE_CLOSED"],
      default: "ACTIVE",
    },
  },
  {timestamps: true}
);

module.exports= mongoose.model("RFQ", rfqSchema);
rfqSchema.pre("save", function(next) {
  if (this.forcedCloseTime <= this.bidCloseTime) {
    return next(new Error("Forced close must be after bid close"));
  }
  next();
});
