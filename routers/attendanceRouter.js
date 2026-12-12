const express=require("express");
const router=express.Router();
const {postAttendance,getAttendance}=require ("../controllers/attendanceController");

router.post("/attendance",postAttendance);
router.get("/getAttendance",getAttendance);

module.exports=router;