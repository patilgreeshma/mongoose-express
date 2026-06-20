const orders=require("../models/orders.model");

const createOrder=async(orderdata)=>{
    return await orders.create(orderdata);
}

const getAllOrders=async()=>{
    return await orders.find();
}

const getOrderById=async(id)=>{
    return await orders.findById(id).populate("product");

}

const updateOrder=async(id,data)=>{
    return await orders.findByIdAndUpdate(id,data,{new:true});
}

const deleteOrder=async(id)=>{
    return await orders.findByIdAndDelete(id);
}

module.exports={
    createOrder,
    getAllOrders,
    getOrderById,
    updateOrder,
    deleteOrder
};