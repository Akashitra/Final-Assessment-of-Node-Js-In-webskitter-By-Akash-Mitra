const mongoose = require("mongoose");
const mongooseConnection = async()=>{
const connection = await mongoose.connect(process.env.Mongo_Url,{dbName:"3rdAssessment"});
if(connection){
    console.log("Connection done successfully.");
    
}
else{
    console.log("Connection Error");
    
}
}
module.exports =mongooseConnection