import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 5000

app.use(
  cors({
    origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  }),
)
app.use(express.json())

// In-memory data store (for demo only – replace with DB in production)
let nextCourseId = 8
let nextPlacementId = 1

const courses = [
  { id: 1, name: 'Java Full Stack', mode: 'Offline + Online' },
  { id: 2, name: 'MEAN Full Stack', mode: 'Online' },
  { id: 3, name: 'MERN Full Stack', mode: 'Online' },
  { id: 4, name: 'Python Full Stack', mode: 'Offline + Online' },
  { id: 5, name: 'AI / ML', mode: 'Online' },
  { id: 6, name: 'Data Science', mode: 'Online' },
  { id: 7, name: 'Data Analytics', mode: 'Offline + Online' },
]

const placements = [
  {
    id: nextPlacementId++,
    studentName: 'Rahul Sharma',
    company: 'Infosys',
    role: 'Java Full Stack Engineer',
    packageLpa: 6.5,
    year: 2025,
  },
  {
    id: nextPlacementId++,
    studentName: 'Ananya Verma',
    company: 'TCS',
    role: 'Data Analyst',
    packageLpa: 5.2,
    year: 2025,
  },
  {
    id: nextPlacementId++,
    studentName: 'Mohit Kumar',
    company: 'Product Startup',
    role: 'MERN Developer',
    packageLpa: 8.0,
    year: 2024,
  },
]

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Tech-Lion API' })
})

// Courses APIs
app.get('/api/courses', (req, res) => {
  res.json(courses)
})

app.post('/api/courses', (req, res) => {
  const { name, mode } = req.body
  if (!name) {
    return res.status(400).json({ error: 'Course name is required' })
  }

  const course = {
    id: nextCourseId++,
    name,
    mode: mode || 'Online',
  }
  courses.push(course)
  res.status(201).json(course)
})

app.put('/api/courses/:id', (req, res) => {
  const id = Number(req.params.id)
  const { name, mode } = req.body

  const course = courses.find((c) => c.id === id)
  if (!course) {
    return res.status(404).json({ error: 'Course not found' })
  }

  if (name) course.name = name
  if (mode) course.mode = mode

  res.json(course)
})

app.delete('/api/courses/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = courses.findIndex((c) => c.id === id)
  if (index === -1) {
    return res.status(404).json({ error: 'Course not found' })
  }

  const [removed] = courses.splice(index, 1)
  res.json(removed)
})

// Placement APIs
app.get('/api/placements', (req, res) => {
  res.json(placements)
})

app.post('/api/placements', (req, res) => {
  const { studentName, company, role, packageLpa, year } = req.body
  if (!studentName || !company || !role) {
    return res
      .status(400)
      .json({ error: 'studentName, company and role are required' })
  }

  const placement = {
    id: nextPlacementId++,
    studentName,
    company,
    role,
    packageLpa: Number(packageLpa) || null,
    year: year || new Date().getFullYear(),
  }
  placements.push(placement)
  res.status(201).json(placement)
})

app.put('/api/placements/:id', (req, res) => {
  const id = Number(req.params.id)
  const placement = placements.find((p) => p.id === id)
  if (!placement) {
    return res.status(404).json({ error: 'Placement not found' })
  }

  const { studentName, company, role, packageLpa, year } = req.body
  if (studentName) placement.studentName = studentName
  if (company) placement.company = company
  if (role) placement.role = role
  if (packageLpa !== undefined) placement.packageLpa = Number(packageLpa) || null
  if (year) placement.year = year

  res.json(placement)
})

app.delete('/api/placements/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = placements.findIndex((p) => p.id === id)
  if (index === -1) {
    return res.status(404).json({ error: 'Placement not found' })
  }

  const [removed] = placements.splice(index, 1)
  res.json(removed)
})

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Tech-Lion API running on http://localhost:${PORT}`)
})

