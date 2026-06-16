const mongoose=require('mongoose');

// const {getDB}=require('../config/db');

// const userCollections=()=>{
//     return getDB().collection('users');
// };

// const createuser=async(userdata)=>{
//     return await userCollections().insertOne(userdata);
// };
// const getallusers=async()=>{
//     return await userCollections().find().toArray();
// };
// const getuserbyid=async(id)=>{
//     return await userCollections().findOne({_id:mongoose.Types.ObjectId(id)});

// };

// const updateuser=async(id,data)=>{
//     return await userCollections().updateOne({_id:mongoose.Types.ObjectId(id)},{$set:data});
// }; 

// const deleteuser=async(id)=>{
//     return await userCollections().deleteOne({_id:mongoose.Types.ObjectId(id)});
// };

// module.exports={
//     createuser,
//     getallusers,
//     getuserbyid,
//     updateuser,
//     deleteuser

// };


const userschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    age:{
        type:Number,
    },
    timestamp:{
        type:Date
    }
});

const user=mongoose.model('user',userschema);

module.exports=user;