import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { prisma } from './prisma'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json({ status: 'ok', db: 'connected' })
  } catch (err) {
    res.status(500).json({ status: 'error', db: 'unreachable' })
  }
})

app.listen(PORT, () => {
  console.log(`AL WAHEED STORES API listening on http://localhost:${PORT}`)
})
