
const { required } = require("joi");
const mongoose = require("mongoose");
const { type } = require("os");
const ProductSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
   categoryId:{
    type:mongoose.Types.ObjectId,
    ref:'category'
   },
   description:{
    type:String,
    required:true
   },
   slug:{
         type:String,
         lowercase:true
   },
   image:{
    type:String,
    required:true
   },
   isDeleted:{
    type:Boolean,
    required:true,
    default:false
   }
},{
    timestamps:true
});
module.exports = mongoose.model("product",ProductSchema);