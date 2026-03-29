const express = require("express");
const router = express.Router();

const {getrecom} =require("../controllers/ai.controller");

router.get("/recommend/:rfqId", getrecom);

module.exports = router;