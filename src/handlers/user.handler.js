const userservice=require('../services/user.service');

const creatuser=async(req,res)=>{
    try{
        const userdata=await userservice.createUser(req.body);
        res.status(201).json(userdata);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getallusers=async(req,res)=>{
    try{
        const users=await userservice.getAllusers();
        res.status(201).json(users);
    }catch(error){
        res.status(400).json({error:error.message});
    }
};

const getuserbyid=async(req,res)=>{
    try{
        const user=await userservice.getuserbyid(req.params.id);
        if(!user){
            return res.status(404).json({error:"user not found"});
        }
        res.status(201).json(user);

    }catch(error){
        res.status(404).json({error:error.message});

    }
};

const updateuser=async(req,res)=>{
    try{
        const user=await userservice.updateuser(req.params.id,req.body);
        res.status(201).json(user);
    }catch(error){
        res.status(404).json({error:error.message});

    }
};

const deleteuser=async(req,res)=>{
    try{
        const user=await userservice.deleteuser(req.params.id);
        res.status(201).json(user);
    }catch(error){
        res.status(404).json({error:error.message});

    }
};

module.exports={
    creatuser,
    getallusers,
    getuserbyid,
    updateuser,
    deleteuser
};
