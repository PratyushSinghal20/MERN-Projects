import e from "express"
import { connection , collection } from "./dbconfig.js";
import { trusted } from "mongoose";
import cors from 'cors'
import {ObjectId} from 'mongodb'

const app = e();
app.use(e.json())
app.use(cors())

app.post("/add-task" , async(req,res) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const result = await collection.insertOne(req.body)
    if(result) {
        res.send({
            message : "New Task added",
            success : true
        })

    }else{
    res.send({
        message : 'task not added',
        success : false,
    })
    }


})



app.get("/tasks" , async(req,res) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const result = await collection.find().toArray()
    if(result) {
        res.send({
            message : "task fetched",
            success : true
        })

    }else{
    res.send({
        message : 'error',
        success : false,
    }) 
    }


})

app.delete("/delete/:id" , async(req,res) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const id = req.params.id
    const result = await collection.deleteOne({
  _id : new Object(id)
    })
    if(result) {
        res.send({
            message : "task delted   ",
            success : true
        })

    }else{
    res.send({
        message : 'error',
        success : false,
    }) 
    }


})


app.get("/tasks/:id" , async(req,res) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const id = req.params.id
    const result = await collection.findOne({_id : new ObjectId(id)}).toArray()
    if(result) {
        res.send({
            message : "task fetched",
            success : true
        })

    }else{
    res.send({
        message : 'error',
        success : false,
    }) 
    }


})




app.listen(3200)