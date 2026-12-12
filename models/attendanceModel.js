const mongoose=require ("mongoose");

const Attendanceschema = new mongoose.Schema({
    name: {
        type: String,
    },
    present: {
        type: String,
    },
    absent: {
        type: String,
    },
    monthlyattenreport: {
        type: String,
    },
    totalpercentage: {
        type: String,
    },
    Serialno: {
        type: String,
    }
})
const Attendance=mongoose.model("atten...",Attendanceschema)

module.exports=Attendance