const express=require("express");

const router=express.Router();

const orderhandler=require("../handlers/order.handler");

router.get("/",orderhandler.getAllOrders);
router.post("/",orderhandler.createOrder);
router.put("/:id",orderhandler.updateOrder);
router.delete("/:id",orderhandler.deleteOrder);
router.get("/:id",orderhandler.getOrderById);

module.exports=router;