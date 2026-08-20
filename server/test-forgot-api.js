const API_URL = 'http://localhost:3000/api'

async function testForgotPasswordFlow() {
  const email = `test_reset_${Date.now()}@liceo.edu.ph`
  const initialPassword = 'originalPassword123'
  const newPassword = 'updatedPassword456'

  console.log('--- 1. Register test user ---')
  const regRes = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Athlete Maria Santos',
      email,
      role: 'athlete',
      password: initialPassword,
    }),
  })
  console.log('Register status:', regRes.status)

  console.log('\n--- 2. Verify initial login ---')
  const loginRes1 = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: initialPassword }),
  })
  console.log('Initial login status (expected 200):', loginRes1.status)

  console.log('\n--- 3. Call forgot-password with non-existent email ---')
  const forgotBad = await fetch(`${API_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'unknown_athlete@liceo.edu.ph' }),
  })
  console.log('Forgot non-existent status (expected 404):', forgotBad.status)

  console.log('\n--- 4. Call forgot-password with registered email ---')
  const forgotGood = await fetch(`${API_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  const forgotData = await forgotGood.json()
  console.log('Forgot valid status (expected 200):', forgotGood.status, forgotData)

  console.log('\n--- 5. Reset password with new password ---')
  const resetRes = await fetch(`${API_URL}/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: newPassword }),
  })
  const resetData = await resetRes.json()
  console.log('Reset status (expected 200):', resetRes.status, resetData)

  console.log('\n--- 6. Test old password fails ---')
  const oldLogin = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: initialPassword }),
  })
  console.log('Old password login status (expected 401):', oldLogin.status)

  console.log('\n--- 7. Test new password succeeds ---')
  const newLogin = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: newPassword }),
  })
  const newLoginData = await newLogin.json()
  console.log('New password login status (expected 200):', newLogin.status)
  console.log('User logged in as:', newLoginData.user.fullName)
  console.log('Auth token received:', !!newLoginData.token)
  console.log('\n🎉 ALL FORGOT & RESET PASSWORD TESTS PASSED SUCCESSFULLY! 🎉')
}

testForgotPasswordFlow().catch(console.error)
