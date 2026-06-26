const mongoose = require("mongoose")

const connectDB = async (req,res) =>{
    try {
        const res = await mongoose.connect(process.env.MONGO_URI);
        if(res){
            console.log('DATABASE Connected Successfully');
        }

    
    } catch (error) {
        console.log('error while connecting to DATABASE');
    }
}

module.exports = connectDB