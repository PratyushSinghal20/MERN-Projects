const mongoose = require("mongoose")

const reciepeSchema = mongoose.Schema ({
    title: {
        type : String,
        required : true
    },
    ingrediants: {
        type : String,
        required : true
    },
    instructions: {
        type : String,
        required : true
    },
    time: {
        type : String,
        required : true
    },
     coverImage: {
        type : String,
        required : true
    },

} , {timestamps : true})

module.exports = mongoose.model("Reciepes" , reciepeSchema)