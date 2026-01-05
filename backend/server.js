import express from "express";
import cors from "cors";
import { MongoClient, ObjectId } from "mongodb";

const app = express();
const port = 3000;
const URL = "mongodb://localhost:27017/";
const client = new MongoClient(URL);
const dbname = "passOP";
await client.connect();
const db = client.db(dbname);
const collection = db.collection("passwords");

app.use(express.json());
app.use(cors());

app.get("/get", async (req, res) => {
    let passwords = await collection.find({}).toArray();
    console.log(passwords);
    res.json(passwords);
});

app.post("/save", async (req, res) => {
    let data = req.body;
    let r = await collection.insertOne(data);
    res.json({ success: r.acknowledged });
});

app.delete("/delete", async (req, res) => {
    let {id} = req.body;
    let r = await collection.deleteOne({ _id: new ObjectId(id) });
    if(r.deletedCount == 1){
        res.json({ success: true });
    }else{
        res.json({ success: false });
    }
});

app.post("/del",async(req,res)=>{
    let {id} = req.body;
    let r = await collection.deleteOne({_id : new ObjectId(id)});
    if(r.deletedCount == 1){
        res.json({ success: true });
    }else{
        res.json({ success: false });
    }
});

app.listen(port, () => {
    console.log(`This is running on ` + port);
})