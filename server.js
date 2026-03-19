import express from 'express'
import dotenv from 'dotenv'
import { connectToDatabase, getDb } from './db/index.js'
import { ObjectId } from 'mongodb'
import cors from 'cors'

dotenv.config()

const app = express()

const host = process.env.HOST || 'http://127.0.0.1'
const port = process.env.PORT || 3333

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => {
  res.send('Hello server!')
})

app.post('/todos', async (req, res) => {
  try {
    const db = getDb()
    const { title } = req.body

    if (!title) {
      return res.status(400).json({ message: 'Title is required!' })
    }

    const newTodo = {
      title,
      completed: false,
      createdAt: new Date(),
    }
    const result = await db.collection('todos').insertOne(newTodo)

    res.status(201).json({ ...newTodo, _id: result.insertedId })
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' })
  }
})

app.get('/todos', async (req, res) => {
  try {
    const db = getDb()

    const todos = await db.collection('todos').find().toArray()
    res.status(200).json(todos)
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' })
  }
})

app.delete('/todos/:id', async (req, res) => {
  try {
    const db = getDb()
    const todoId = req.params.id

    if (!ObjectId.isValid(todoId)) {
      return res.status(400).json({ message: 'Invalid todo ID' })
    }

    const result = await db
      .collection('todos')
      .deleteOne({ _id: new ObjectId(todoId) })

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.status(200).json({ message: 'Todo has been deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' })
  }
})

app.put('/todos/:id', async (req, res) => {
  try {
    const db = getDb()
    const todoId = req.params.id
    const { title, completed } = req.body
    const updateData = {}

    if (title !== undefined) updateData.title = title
    if (completed !== undefined) updateData.completed = completed

    if (!ObjectId.isValid(todoId)) {
      return res.status(400).json({ message: 'Invalid todo ID' })
    }

    const result = await db
      .collection('todos')
      .updateOne({ _id: new ObjectId(todoId) }, { $set: updateData })

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'Todo not found' })
    }

    res.status(200).json({ message: 'Todo successfully updated' })
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' })
  }
})

connectToDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server is running at ${host}:${port}`)
      console.log('Connected to MongoDB')
    })
  })
  .catch((err) => {
    console.error(
      'Failed to start server due to MongoDb connection issue.',
      err,
    )
  })
