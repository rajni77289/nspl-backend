const express=require("express");
const Attendance=require("../models/attendanceModel");

const postAttendance = async (req, res) => {
    try {
        console.log(req.body);

        const { name, present, absent } = req.body;

        const last = await Attendance.findOne().sort({ _id: -1 });
        const Serialno = last ? Number(last.Serialno) + 1 : 1;

        const totalDays = Number(present) + Number(absent);

        const monthlyattenreport = `${present}/${totalDays}`;
        const totalpercentage = Math.floor((present / totalDays) * 100);

        const saveAttendance = new Attendance({
            Serialno,
            name,
            present,
            absent,
            monthlyattenreport,
            totalpercentage
        });

        await saveAttendance.save();

        res.status(200).json({
            message: "Attendance saved successfully",
            status: true
        });

    } catch (err) {
        res.status(500).json({
            message: "Error in saving attendance",
            error: err.message
        });
    }
};

// GET:-
const getAttendance= async (req, res) => {
    try {
        const fetchAttendance = await Attendance.find({})
        if (!fetchAttendance) {
            res.status(200).json({ message: "failed in fetch", attendance: false })
        }
        res
            .status(200)
            .json({ message: "Success", status: true, user: fetchAttendance })
    } catch (error) {
        res.json({ error: error, message: "Error in Fetch Teacg" })
    }
}

module.exports = { postAttendance,getAttendance };

