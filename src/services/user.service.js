const userModel=require('../models/user.model');

const createUser=async(userdata)=>{
    if(!userdata.name){
        throw new Error("Name is required");
    }
    return await userModel.create(userdata);
};

const getAllusers=async()=>{
    return await userModel.find();
};

const getuserbyid=async(id)=>{
    return await userModel.findById(id);
};

const updateuser=async(id,data)=>{
    return await userModel.findByIdAndUpdate(id,data,{new:true});
};

const deleteuser=async(id)=>{
    return await userModel.findByIdAndDelete(id);
};

module.exports={
    createUser,
    getAllusers,
    getuserbyid,
    updateuser,
    deleteuser
};