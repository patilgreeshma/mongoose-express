const userhandler=require('../handlers/user.handler');

const express=require('express');

const router=express.Router();

router.post('/',userhandler.creatuser);
router.get('/',userhandler.getallusers);

router.get('/:id',userhandler.getuserbyid);
router.put('/:id',userhandler.updateuser);
router.delete('/:id',userhandler.deleteuser);

module.exports=router;