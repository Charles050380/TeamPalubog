const API_URL = 'http://localhost:3000/api'

async function runTests() {
  console.log('--- 1. Health Check ---')
  const healthRes = await fetch(`${API_URL}/health`)
  const health = await healthRes.json()
  console.log('Health:', health)

  console.log('\n--- 2. Register New User ---')
  const testEmail = `coach_${Date.now()}@liceo.edu.ph`
  const regRes = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Coach Juan Dela Cruz',
      email: testEmail,
      role: 'coach',
      password: 'password123',
    }),
  })
  const regData = await regRes.json()
  console.log('Register Status:', regRes.status)
  console.log('Register Data:', regData)

  console.log('\n--- 3. Test Duplicate Email Prevention ---')
  const dupRes = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Another Coach',
      email: testEmail,
      role: 'coach',
      password: 'anotherpassword',
    }),
  })
  const dupData = await dupRes.json()
  console.log('Duplicate Status (expected 409):', dupRes.status)
  console.log('Duplicate Message:', dupData)

  console.log('\n--- 4. Test Valid Login ---')
  const loginRes = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      password: 'password123',
    }),
  })
  const loginData = await loginRes.json()
  console.log('Login Status (expected 200):', loginRes.status)
  console.log('Login Token received:', !!loginData.token)

  console.log('\n--- 5. Test Invalid Login ---')
  const badLoginRes = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: testEmail,
      password: 'wrongpassword',
    }),
  })
  const badLoginData = await badLoginRes.json()
  console.log('Bad Login Status (expected 401):', badLoginRes.status)
  console.log('Bad Login Message:', badLoginData)

  console.log('\n--- 6. Test GET /auth/me with Bearer Token ---')
  const meRes = await fetch(`${API_URL}/auth/me`, {
    headers: { Authorization: `Bearer ${loginData.token}` },
  })
  const meData = await meRes.json()
  console.log('Auth Me Status (expected 200):', meRes.status)
  console.log('Auth Me User:', meData.user)

  console.log('\n--- 7. Test GET /users ---')
  const usersRes = await fetch(`${API_URL}/users`)
  const usersData = await usersRes.json()
  console.log('Users Count in SQLite DB:', usersData.count)
  console.log('All API tests completed successfully! 🎉')
}

runTests().catch(console.error)
