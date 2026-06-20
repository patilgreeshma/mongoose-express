const userroute=require('./routes/user.routes');
const productroute=require('./routes/product.routes');
const orderroute=require('./routes/order.routes');
const express=require('express');
const cors = require("cors");
const app=express();

app.use(express.json());
app.use(cors())
app.use('/users',userroute);
app.use('/products',productroute);
app.use('/order',orderroute);
module.exports=app;