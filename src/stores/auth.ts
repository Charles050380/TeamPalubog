import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface User {
  id: number
  fullName: string
  email: string
  role: string
  createdAt: string
}

export interface AuthResponse {
  message: string
  user: User
  token: string
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(localStorage.getItem('ustms_token'))
  const user = ref<User | null>(
    localStorage.getItem('ustms_user') ? JSON.parse(localStorage.getItem('ustms_user') as string) : null
  )
  const isLoading = ref(false)

  const isAuthenticated = computed(() => !!token.value && !!user.value)

  const setAuth = (userData: User, authToken: string) => {
    user.value = userData
    token.value = authToken
    localStorage.setItem('ustms_token', authToken)
    localStorage.setItem('ustms_user', JSON.stringify(userData))
  }

  const clearAuth = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('ustms_token')
    localStorage.removeItem('ustms_user')
  }

  const register = async (userData: { fullName: string; email: string; role: string; password: string }) => {
    isLoading.value = true
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Failed to register account.')
      }

      setAuth(data.user, data.token)
      return { success: true, data }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred during registration.'
      return { success: false, message }
    } finally {
      isLoading.value = false
    }
  }

  const login = async (credentials: { email: string; password: string }) => {
    isLoading.value = true
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Invalid email or password.')
      }

      setAuth(data.user, data.token)
      return { success: true, data }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred during login.'
      return { success: false, message }
    } finally {
      isLoading.value = false
    }
  }

  const fetchCurrentUser = async () => {
    if (!token.value) return null
    try {
      const response = await fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token.value}` },
      })
      if (!response.ok) {
        clearAuth()
        return null
      }
      const data = await response.json()
      user.value = data.user
      localStorage.setItem('ustms_user', JSON.stringify(data.user))
      return data.user
    } catch {
      clearAuth()
      return null
    }
  }

  const requestPasswordReset = async (email: string) => {
    isLoading.value = true
    try {
      const response = await fetch('/api/auth/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Account verification failed.')
      }

      return { success: true, data }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred during password recovery.'
      return { success: false, message }
    } finally {
      isLoading.value = false
    }
  }

  const resetPassword = async (payload: { email: string; password: string }) => {
    isLoading.value = true
    try {
      const response = await fetch('/api/auth/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await response.json()
      if (!response.ok) {
        throw new Error(data.message || 'Failed to reset password.')
      }

      return { success: true, data }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred while resetting password.'
      return { success: false, message }
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    clearAuth()
  }

  return {
    user,
    token,
    isLoading,
    isAuthenticated,
    register,
    login,
    logout,
    requestPasswordReset,
    resetPassword,
    fetchCurrentUser,
  }
})
