const Reciepes = require("../models/reciepe")



const getReciepes = async(req, res) => {
    const reciepes = await Reciepes.find();
    return res.json(reciepes)
}
const getReciepe = async(req, res) => {
    const reciepe = await Reciepes.findById(req.params.id)
    return res.json(reciepe)
}
const addReciepe = async(req, res) => {
    const {title ,  ingredients , instructions} = req.body;

    if(!title ||  !ingredients || !instructions) {
        res.json ({
            message : "Req field cant be emptied"
        })
    }

    const newReciepe = await Reciepes.create ({
        title , ingrediants , instructions
    })

    return res.json ({newReciepe})
}
const editReciepe = async (req, res) => {
    const {title , ingredients , instructions , time} = req.body;
    let reciepe = await Reciepes.findById(req.params.id)
    try{
    if(reciepe) {
        await Reciepes.findByIdAndUpdate(req.params.id , req.body , {new : true})
    }
}  catch(err) {

    return res.status(400).json({
        message : "not found"
    })
}
}
const deleteReciepe = async (req, res) => {
    const reciepe = await Reciepes.findByIdAndDelete(req.params.id)
    if(!reciepe) {
        return res.status(404).json({
            message : "not found"
        })
    }
    return res.json({
        message: "reciepe deleted"
    })
}


module.exports = {getReciepe , getReciepes , addReciepe , editReciepe , deleteReciepe }