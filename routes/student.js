const express = require("express");

const passport = require("passport");

const StudentController = require("../controller/student");

const StudentRoute = express.Router();

StudentRoute.get("/", passport.authenticate("jwt",{session:false}),StudentController.getAll);

StudentRoute.get("/profile",passport.authenticate("jwt", {session:false}), StudentController.getOne);

StudentRoute.put("/profile",passport.authenticate("jwt",{session:false}), StudentController.UpdateById);

StudentRoute.delete("/profile",passport.authenticate("jwt",{session:false}), StudentController.DeleteById);

module.exports = StudentRoute;
