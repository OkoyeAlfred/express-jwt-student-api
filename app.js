const express = require("express");
const passport = require("passport");
const BodyParser = require("body-parser");

require("dotenv").config()

const StudentRoute = require("./routes/student");
const authRouter = require("./routes/auth");
const ConnectToMongoDB = require("./db")
const PORT = 2020;


const app = express();

app.use(express.json());
app.use(BodyParser.urlencoded({extended:false}));

require("./authentication/auth");

app.get("/", (req,res)=>{
    res.send("welcome to the student Api");
    
});
app.use("/", authRouter);git a
app.use("/students", passport.authenticate("jwt", { session: false}), StudentRoute);


app.use((err,req,res,next) =>{
    console.log(err);
    res.status(err.status || 500).json({error:err.message});
});

async function startServer() {
    try {
        await ConnectToMongoDB();

        app.listen(PORT, () => {
            console.log(`Server started on PORT: http://localhost:${PORT}`);
        });

    } catch (error) {
        console.log("Unable to start server:", error.message);
    }
}

startServer();