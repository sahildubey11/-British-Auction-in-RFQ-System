const RFQ= require("../models/rfq.model");
const Bid=require("../models/bid.model");
const Log =require("../models/log.model");
const createRFQ= async (req, res) => {
  try{
    const rfq = new RFQ(req.body);
    await rfq.save();

    res.status(201).json({
      message: "RFQ created successfully",
      data: rfq,
    });
  }catch(err) {
    res.status(400).json({ error: err.message });
  }
};

const getAllRFQs=async(req, res) => {
  try {
    const rfqs= await RFQ.find();

    const result = [];

    for (let i = 0; i < rfqs.length; i++) {
      const rfq = rfqs[i];
      const bids= await Bid.find({ rfqId: rfq._id }).sort({ amount: 1 });

      const minbid=bids.length> 0 ? bids[0].amount : null;

      result.push({
        id: rfq._id,
        name: rfq.name,
        minbid,
        bidCloseTime: rfq.bidCloseTime,
        forcedCloseTime: rfq.forcedCloseTime,
        status: rfq.status,
      });
    }
    console.log("Fetching RFQs");
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const getdetail= async (req, res) => {
  try {
    const {id} = req.params;
    const rfq = await RFQ.findById(id);
    if (!rfq) {
      return res.status(404).json({ error: "RFQ not found" });
    }

    const bids= await Bid.find({rfqId: id}).sort({amount: 1});

    const rankbids=bids.map((bid, index) => ({
      supplierName: bid.supplierName,
      amount: bid.amount,
      rank: `L${index + 1}`,
    }));

    res.json({
      rfq: rfq,
      bids: rankbids,
    });
  } catch(err) {
    res.status(400).json({error: err.message});
  }
};

const getlog= async (req, res) => {
  try {
    const {rfqId} =req.params;

    const logs= await Log.find({rfqId}).sort({createdAt: -1});

    res.json(logs);
  }catch(err) {
    console.log(err);
    res.status(400).json({error: "Something went wrong"});
  }
};

module.exports= {
  createRFQ,
  getAllRFQs,
  getdetail,
  getlog,
};