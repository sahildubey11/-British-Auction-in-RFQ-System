const Bid= require("../models/bid.model");
const RFQ= require("../models/rfq.model");
const Log= require("../models/log.model");

const handleBid= async ({ rfqId, supplierName, amount }) => {
  const rfq=await RFQ.findById(rfqId);

  if (!rfq) throw new Error("RFQ not found");
  if (rfq.status !=="ACTIVE") throw new Error("Auction not active");

  const now= new Date();

  if (now>= rfq.forcedCloseTime) {
    rfq.status= "FORCE_CLOSED";
    await rfq.save();
    throw new Error("Auction force closed");
  }

  if (now >=rfq.bidCloseTime) {
    rfq.status ="CLOSED";
    await rfq.save();
    throw new Error("Auction closed");
  }
  
  const prebid= await Bid.find({rfqId}).sort({amount: 1});
  const oldL1= prebid.length? prebid[0].supplierName: null;

  const bid= new Bid({rfqId, supplierName,amount});
  await bid.save();

  await Log.create({
    rfqId,
    message: `${supplierName} placed bid of ${amount}`,
  });
  console.log("Placing bid for:", supplierName, amount);

  const newBids= await Bid.find({rfqId}).sort({amount: 1});
  const newL1= newBids[0].supplierName;

  const timeLeft= rfq.bidCloseTime - now;
  const triggerMs= rfq.triggerWindow*60000;

  let shouldExtend= false;

  if (timeLeft<= triggerMs) {
    if (rfq.extensionType === "BID") shouldExtend = true;
    if (rfq.extensionType === "L1_CHANGE" && oldL1 !== newL1) {
      shouldExtend= true;
    }
  }

  if(shouldExtend){
    let newTime= new Date(
      rfq.bidCloseTime.getTime()+ rfq.extensionDuration * 60000
    );

    if(newTime >rfq.forcedCloseTime) {
      newTime= rfq.forcedCloseTime;
    }

    rfq.bidCloseTime= newTime;
    await rfq.save();

    await Log.create({
      rfqId,
      message:`Auction extended to ${rfq.bidCloseTime}`,
    });
  }
  return{
    message: "Bid placed",
    extended: shouldExtend,
    newCloseTime: rfq.bidCloseTime,
  };
};
module.exports= {handleBid};