const express = require("express");
const passport = require("passport");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const authRouter = express.Router();

authRouter.post("/signup", passport.authenticate("signup",{session:false}),
 async (req,res,next) => {
    res.json({
        message: "signup successful",
        student: req.user
    });
 }
);

authRouter.post("/login", (req,res,next) => {
   passport.authenticate("login",{session:false}, async (err,student,info) => {
    try {
      if(err){
        return next(err);
      }
     if(!student){
        return res.status(401).json({
            message:info?.message || "login failed"
        });
     }
     const token = jwt.sign({
        student:{
            _id:student._id,
            email:student.email
        }
     },
     process.env.JWT_SECRET,
     {expiresIn: "1h"}
    );
      return res.json({
                message: "Login successful",
                token
            });
    } catch (error) {
        return next(error)
    }
   }) (req,res,next);
});

module.exports = authRouter;