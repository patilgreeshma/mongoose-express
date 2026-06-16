const userroute=require('./routes/user.routes');
const productroute=require('./routes/product.routes');

const express=require('express');

const app=express();

app.use(express.json());

app.use('/users',userroute);
app.use('/products',productroute);

module.exports=app;