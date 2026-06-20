const mongoose=require("mongoose");

const orderSchema=new mongoose.Schema(
    {
        Customername:{
            type:String,
            required:true

        },
        
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:"Product",
                required:true

            },
            quantity:{
                type:Number,
                required:true,

            },
            totalAmount:{
                type:Number,
                required:true
            },
            status:{
                type:String,
                enum:["Pending","Processing","Delivered","Cancelled"],
                default:"Pending"
            }   
    },
    {
        timestamp:true
    }
);

module.exports=mongoose.model("Order",orderSchema);