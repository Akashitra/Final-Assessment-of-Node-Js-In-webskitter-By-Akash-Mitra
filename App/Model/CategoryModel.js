const { required } = require("joi");
const mongoose =require("mongoose");
const { type } = require("os");
const CategorySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    isDeleted:{
          type:Boolean,
          required:true,
          default:false
    },
    slug:{
        type:String,
        lowercase:true
    }
},{
    timestamps:true
});
module.exports = mongoose.model("category",CategorySchema);