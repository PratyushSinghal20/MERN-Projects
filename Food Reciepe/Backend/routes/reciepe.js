const express = require ("express")
const router = express.Router()
const {getReciepes, getReciepe  , addReciepe , editReciepe , deleteReciepe} = require("../controller/reciepe")

router.get('/', getReciepes);
router.get('/:id', getReciepe);
router.post("/",addReciepe);
router.put("/:id", editReciepe);
router.delete("/:id" , deleteReciepe);


module.exports = router