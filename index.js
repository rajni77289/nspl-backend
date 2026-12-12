const express = require('express');
const mongoose = require('mongoose');
const app = express();
const cors = require('cors');
const multer = require("multer")
// const fs = require('fs');
const path = require('path');
const { type } = require('os');
const { create } = require('./models/studentModel');
// const Student = require('./models/studentModel');
require('dotenv').config()

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './uploads/'); // Make sure this folder exists
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)); // Appends timestamp to prevent duplicate names
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 1000000 } // Limits to 1MB
});

main().catch((err) => console.log(err));
async function main() {
    await mongoose.connect("mongodb+srv://Rajni:Rajni77@cluster0.ux7cbp9.mongodb.net/AdminPanel?appName=Cluster0");
    console.log("Database Connected")

}

var corsOptions = {
    origin: ['https://nspl.vercel.app', 'http://localhost:3000'],
    optionsSuccessStatus: 200 // some legacy browsers (IE11, various SmartTVs) choke on 204
}

// middlewheare:
app.use(express.json())

app.use(cors());


// Link router:----
// app.use("/api")  :- ye /signup ya koi nhi link ho agr khule to /signup se phle /api khulega ex(/api uske ba /signup);

// user Router:-
app.use("", require("./routers/userRouter"));
// Student Router:-
app.use("", upload.single('image'), require("./routers/studentRouter"));

// Attendance Router:-
app.use("/api", require("./routers/attendanceRouter"));


// ======== create TechRegistation Form=====================
const techschema = new mongoose.Schema({
    fullname: {
        type: String,
    },
    qualification: {
        type: String,
    },
    contact: {
        type: String,
    },
    age: {
        type: String,
    },
    subject: {
        type: String,
    },
    salary: {
        type: String,
    },
    email: {
        type: String,
    },
    address: {
        type: String,
    },
    experience: {
        type: String,
    },
    gender: {
        type: String,
    },
    date: {
        type: String,
    },
    // image: {
    //     data: Buffer,
    //     ContentType: String,
    // },
})
// create model:--
const Teacher = mongoose.model("Teacher", techschema);

app.post('/teacherdata', upload.single('image'), async (req, res) => {
    console.log(req.body);
    //console.log(req.file);
    try {


        const { fullname, qualification, contact, age, subject, salary, email, address, experience, gender, date } = req.body;

        const createteacher = new Teacher({
            fullname: fullname,
            qualification: qualification,
            contact: contact,
            age: age,
            subject: subject,
            salary: salary,
            email: email,
            address: address,
            experience: experience,
            gender: gender,
            // date: date,
            // image: {
            //     data: fs.readFileSync(req.file.path),
            //     ContentType: req.file.mimetype,
            // }
        })


        const saveteach = await createteacher.save();
        if (saveteach) {
            res
                .status(200)
                .json({ message: "success", status: true, user: saveteach })
        }
        else {
            res.status(500).json({ message: "error", status: false })
        }
    }
    catch (error) {
        res.json({ error: error, message: "Error in Teacher form" });
    }

})
//----------------- All Teacher Get data:---------------------
app.get("/teachergetdata", async (req, res) => {
    try {
        const fetchTeacher = await Teacher.find({})
        if (!fetchTeacher) {
            res.status(200).json({ message: "failed in fetch", teacher: false })
        }
        res
            .status(200)
            .json({ message: "Success", status: true, user: fetchTeacher })
    } catch (error) {
        res.json({ error: error, message: "Error in Fetch Teacg" })
    }
})


// teacher Update-----------------------
app.post("/teacherupdate/:id", async (req, res) => {

    const teacherupdate = await Teacher.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            returnDocument: "after"
        }
    );
    res.json({ message: "success", user: teacherupdate })

})
// delet techer -----------------------------------
app.delete("/deleteteacher/:id", async (req, res) => {
    console.log("delete", req.params);
    const id = req.params.id;
    const delTeacher = await Teacher.deleteOne({ _id: id });
    console.log(delTeacher);
    res.json({ message: "Success", status: true });

})


// to check a server
app.get("", (req, res) => {
    res.json({ message: "Hello" })
})

app.listen(8000, () => {
    console.log("create server")
})








