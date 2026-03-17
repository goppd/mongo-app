import express from "express";
import dotenv from "dotenv";
import { connectToDatabase, getDb } from "./db/index.js";
import { ObjectId } from "mongodb";

dotenv.config();

const app = express();

const host = process.env.HOST || "http://127.0.0.1";
const port = process.env.PORT || 3333;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello server!");
});

// app.post("/users", async (req, res) => {
//   try {
//     const db = getDb();
//     const user = req.body;

//     if (!user.name || !user.email) {
//       return res.status(400).json({ message: "Name and email are required!" });
//     }

//     const newUser = await db.collection("users").insertOne(user);

//     res
//       .status(201)
//       .json({ message: "User successfully registred!", data: newUser });
//   } catch (error) {
//     res.status(500).json({ error: "Failed to create user" });
//   }
// });

// app.get("/users", async (req, res) => {
//   try {
//     const db = getDb();

//     const users = await db.collection("users").find().toArray();
//     res.status(200).json(users);
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch users" });
//   }
// });

// app.get("/users/:id", async (req, res) => {
//   try {
//     const db = getDb();
//     const userId = req.params.id;

//     if (!ObjectId.isValid(userId)) {
//       return res.status(400).json({ message: "Invalid user ID" });
//     }

//     const user = await db
//       .collection("users")
//       .findOne({ _id: new ObjectId(userId) });

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.status(200).json({ status: "success", user });
//   } catch (error) {
//     res.status(500).json({ error: "Failed to fetch user" });
//   }
// });

// app.put("/users/:id", async (req, res) => {
//   try {
//     const db = getDb();
//     const userId = req.params.id;
//     const updateData = req.body;

//     if (!ObjectId.isValid(userId)) {
//       return res.status(400).json({ message: "Invalid user ID" });
//     }

//     const result = await db
//       .collection("users")
//       .updateOne({ _id: new ObjectId(userId) }, { $set: updateData });

//     if (result.matchedCount === 0) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.status(200).json({ message: "User successfully updated" });
//   } catch (error) {
//     res.status(500).json({ error: "Failed to update user" });
//   }
// });

// app.delete("/users/:id", async (req, res) => {
//   try {
//     const db = getDb();
//     const userId = req.params.id;

//     if (!ObjectId.isValid(userId)) {
//       return res.status(400).json({ message: "Invalid user ID" });
//     }

//     const result = await db
//       .collection("users")
//       .deleteOne({ _id: new ObjectId(userId) });

//     if (result.matchedCount === 0) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     res.status(200).json({ message: "User has been deleted successfully" });
//   } catch (error) {
//     res.status(500).json({ error: "Failed to delete user" });
//   }
// });

connectToDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running at ${host}:${port}`);
    });
  })
  .catch((err) => {
    console.error("Failed to start server due to MongoDb connection issue.");
  });
