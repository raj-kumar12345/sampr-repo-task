require("dotenv").config()
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors")
const userRouter = require("./routes/user.route");
const cookieParser = require("cookie-parser");
const serviceRouter = require("./routes/service.routes");
const cartRoutes = require("./routes/cart.route");
const bookingRoutes = require("./routes/booking.routes");


const app = express();

connectDB()


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))


app.use(express.json())
app.use(cookieParser())



app.use("/api/auth",userRouter)
app.use("/api/services",serviceRouter)
app.use("/api/cart", cartRoutes);
app.use("/api/bookings", bookingRoutes);


const port= process.env.PORT

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})