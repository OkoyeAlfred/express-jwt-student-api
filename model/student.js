const mongoose = require("mongoose");

const bcrypt = require("bcrypt");

const Schema = mongoose.Schema

const studentModel = new Schema({
    firstName:{
        type: String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    dateofBirth:{
        type:Date,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    department:{
        type:String,
        required:true,
        enum:["Science", "Art","Commercial"],
    }
   
});

studentModel.pre("save", async function(next) {
    const student = this;
    const hash = await bcrypt.hash(this.password, 10);

    this.password = hash;
    
});

studentModel.methods.isValidPassword = async function (password) {
    const student = this;
    const compare = await bcrypt.compare(password, student.password);
    return compare;
}

module.exports = mongoose.model("student",studentModel)