const Bid= require("../models/bid.model");
const RFQ= require("../models/rfq.model");

const getrecom= async (req, res) => {
  try {
    const{rfqId} =req.params;
    const rfq =await RFQ.findById(rfqId);
    if(!rfq){
      return res.status(404).json({error: "RFQ not found"});
    }
    const bids =await Bid.find({rfqId}).sort({amount:1});

    if(bids.length== 0){
      return res.json({
        suggestion: "No bids yet"
      });
    }

    const lowestBid=bids[0].amount;
    let suggestedBid;
    if(lowestBid> 1000) {
      suggestedBid= lowestBid-100;
    }else{
      suggestedBid =lowestBid-10;
    }

    res.json({
      currentLowest: lowestBid,
      suggestion: `Try bidding ₹${suggestedBid} to become L1`,
    });
}catch(err) {
    res.status(400).json({error: err.message});
  }
};
module.exports={getrecom};