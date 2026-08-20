import express from 'express'
import cors from 'cors'
import { findUserByEmail, findUserById, createUser, getAllUsers, updateUserPassword } from './db.js'
import { hashPassword, verifyPassword, generateToken, verifyToken } from './auth.js'

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`)
  next()
})

// Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization']
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.substring(7) : null

  if (!token) {
    return res.status(401).json({ message: 'Authentication required. No token provided.' })
  }

  const payload = verifyToken(token)
  if (!payload) {
    return res.status(403).json({ message: 'Invalid or expired token.' })
  }

  const user = findUserById(payload.userId)
  if (!user) {
    return res.status(404).json({ message: 'User account no longer exists.' })
  }

  req.user = user
  next()
}

// -------------------------------------------------------------
// ROUTES
// -------------------------------------------------------------

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Liceo USTMS Auth API', timestamp: new Date() })
})

// 1. User Registration
app.post('/api/auth/register', (req, res) => {
  try {
    const { fullName, email, role, password } = req.body

    // Basic Validations
    if (!fullName || typeof fullName !== 'string' || !fullName.trim()) {
      return res.status(400).json({ message: 'Full name is required.' })
    }
    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ message: 'A valid email address is required.' })
    }
    if (!role || typeof role !== 'string' || !role.trim()) {
      return res.status(400).json({ message: 'User role selection is required.' })
    }
    if (!password || typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' })
    }

    // Check if user already exists
    const existingUser = findUserByEmail(email)
    if (existingUser) {
      return res.status(409).json({ message: 'An account with this email address already exists.' })
    }

    // Hash password & create user in SQLite
    const { passwordHash, salt } = hashPassword(password)
    const newUser = createUser({
      fullName,
      email,
      role,
      passwordHash,
      salt,
    })

    // Format safe response object
    const user = {
      id: newUser.id,
      fullName: newUser.full_name,
      email: newUser.email,
      role: newUser.role,
      createdAt: newUser.created_at,
    }

    const token = generateToken({ userId: user.id, email: user.email, role: user.role })

    res.status(201).json({
      message: 'Account created successfully!',
      user,
      token,
    })
  } catch (error) {
    console.error('Registration error:', error)
    res.status(500).json({ message: 'Internal server error while creating user account.' })
  }
})

// 2. User Login
app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    // Query user by email from SQLite
    const userRecord = findUserByEmail(email)
    if (!userRecord) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    // Verify cryptographic password hash
    const isValidPassword = verifyPassword(password, userRecord.password_hash, userRecord.salt)
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    const user = {
      id: userRecord.id,
      fullName: userRecord.full_name,
      email: userRecord.email,
      role: userRecord.role,
      createdAt: userRecord.created_at,
    }

    const token = generateToken({ userId: user.id, email: user.email, role: user.role })

    res.json({
      message: 'Login successful!',
      user,
      token,
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Internal server error during login.' })
  }
})

// 3. Forgot Password / Request Reset
app.post('/api/auth/forgot-password', (req, res) => {
  try {
    const { email } = req.body

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ message: 'A valid email address is required.' })
    }

    const userRecord = findUserByEmail(email)
    if (!userRecord) {
      return res.status(404).json({ message: 'No registered account found with this email address.' })
    }

    res.json({
      success: true,
      message: 'Account verified. You may now choose your new password.',
      email: userRecord.email,
      fullName: userRecord.full_name,
    })
  } catch (error) {
    console.error('Forgot password error:', error)
    res.status(500).json({ message: 'Internal server error while processing request.' })
  }
})

// 4. Reset Password
app.post('/api/auth/reset-password', (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and new password are required.' })
    }

    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long.' })
    }

    const userRecord = findUserByEmail(email)
    if (!userRecord) {
      return res.status(404).json({ message: 'Account not found.' })
    }

    const { passwordHash, salt } = hashPassword(password)
    const updated = updateUserPassword(email, passwordHash, salt)

    if (!updated) {
      return res.status(500).json({ message: 'Failed to update password.' })
    }

    res.json({
      success: true,
      message: 'Your password has been successfully reset! You can now log in.',
    })
  } catch (error) {
    console.error('Reset password error:', error)
    res.status(500).json({ message: 'Internal server error while resetting password.' })
  }
})

// 5. Get Current Authenticated User
app.get('/api/auth/me', authenticateToken, (req, res) => {
  res.json({
    user: {
      id: req.user.id,
      fullName: req.user.full_name,
      email: req.user.email,
      role: req.user.role,
      createdAt: req.user.created_at,
    },
  })
})

// 4. List registered users (Public/Admin stats)
app.get('/api/users', (req, res) => {
  try {
    const users = getAllUsers().map((u) => ({
      id: u.id,
      fullName: u.full_name,
      email: u.email,
      role: u.role,
      createdAt: u.created_at,
    }))
    res.json({ count: users.length, users })
  } catch (error) {
    console.error('Fetch users error:', error)
    res.status(500).json({ message: 'Failed to retrieve users.' })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Liceo USTMS Backend API running at http://localhost:${PORT}`)
})
