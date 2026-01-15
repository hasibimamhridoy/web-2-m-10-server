const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

require("dotenv").config();
const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

const uri = `your url`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const database = client.db("m8server");
    const productsCollection = database.collection("products");

    app.get("/product", async (req, res) => {
      const id = req.query.id;

      const query = {
        _id: new ObjectId(id),
      };

      const result = await productsCollection.findOne(query);
      res.send(result);
      console.log("result", result);
    });

    app.get("/product/:id", async (req, res) => {
      const id = req.params.id;

      const query = {
        _id: new ObjectId(id),
      };

      const result = await productsCollection.findOne(query);
      res.send(result);

      console.log("result", result);
    });

    app.get("/products", async (req, res) => {
      let query = {};

      if (req.query.userEmail) {
        query = { userEmail: req.query.userEmail };
      }

      const result = await productsCollection.find(query).toArray();

      console.log("result", result);
      res.send(result);
    });

    app.post("/products", async (req, res) => {
      const product = req.body;

      const result = await productsCollection.insertOne(product);

      console.log("result", result);
      res.send(result);

      //save to database
    });

    app.delete("/products/:id", async (req, res) => {
      const id = req.params.id;

      const query = {
        _id: new ObjectId(id),
      };

      const result = await productsCollection.deleteOne(query);
      res.send(result);
    });

    app.patch("/products/:id", async (req, res) => {
      const body = req.body;
      const id = req.params.id;

      const query = {
        _id: new ObjectId(id),
      };

      const updateDoc = {
        $set: body,
      };

      const result = await productsCollection.updateOne(query, updateDoc);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
