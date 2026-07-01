const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

app.use(express.json());
app.use(cors());

const url = "mongodb+srv://prranjalsankhe_db_user:upUi4LW9B9zx6ntG@cluster0.xvbuygl.mongodb.net/movies1july26?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(url);

async function startServer() {

    await client.connect();
    console.log("MongoDB Connected");

    const db = client.db("movies1july26");
    const coll = db.collection("movies");

    app.post("/sm", async (req,res) => {

        try {
            const doc = {
                movie: req.body.movie,
                year: req.body.year,
                watched: false
            };

            const response = await coll.insertOne(doc);
            res.send(response);
        }
        catch(error) {
            res.status(500).send(error);
        }

    });

    app.get("/gm", async (req,res) => {

        try {
            const response = await coll.find().toArray();
            res.send(response);
        }
        catch(error) {
            res.status(500).send(error);
        }

    });

    app.delete("/dm", async (req,res) => {

        try {
            const doc = {
                _id: new ObjectId(req.body._id)
            };

            const response = await coll.deleteOne(doc);
            res.send(response);
        }
        catch(error) {
            res.status(500).send(error);
        }

    });

    app.put("/um", async (req,res) => {

        try {

            const filter = {
                _id: new ObjectId(req.body._id)
            };

            const doc = await coll.findOne(filter);

            const response = await coll.updateOne(
                filter,
                {
                    $set: {
                        watched: !doc.watched
                    }
                }
            );

            res.send(response);

        }
        catch(error) {
            res.status(500).send(error);
        }

    });

    app.listen(9000, () => {
        console.log("Ready @ 9000");
    });

}

startServer().catch(console.error);