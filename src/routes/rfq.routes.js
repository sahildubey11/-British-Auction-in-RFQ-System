const express = require("express");
const router =express.Router();
const { 
    createRFQ,
    getAllRFQs,
    getdetail,
    getlog } = require("../controllers/rfq.controller");
router.post("/create", createRFQ);
router.get("/",getAllRFQs);
router.get("/logs/:rfqId", getlog);
router.get("/:id", getdetail);
module.exports = router;