import {MongoClient}  from 'mongodb'

const url = "mongodb://admin:YourStrongPassword123@localhost:27017/?authSource=admin";
const dbName = "node-project";
export const collectionName = "todo"
const client = new Mongoclient(url)
export const connection = async () => {

    const connect = await client.connect();
    return await connect.db(dbName)
}