const mongoose = require("mongoose");

const Schema = mongoose.Schema

const BookModel = new Schema({
      title:{
        type:String,
        required: true
    },
    year: {
     type: Number,
     required: true,
     max: [2022, 'Year must be less than or equal to 2022']
    },
    isbn:{
        type:String,
        required:true
    },
    createdAt:{
        type: Date,
        default: Date.now
    },
    updateAt:{
        type:Date,
        default: Date.now
    },
     student:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"student",
        required:true
    }
})

module.exports = mongoose.model("book", BookModel);