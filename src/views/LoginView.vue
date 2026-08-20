<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth.ts'
import AuthSidebar from '../components/AuthSidebar.vue'
import ToastNotification from '../components/ToastNotification.vue'

const router = useRouter()
const authStore = useAuthStore()
const toastRef = ref<InstanceType<typeof ToastNotification> | null>(null)

const email = ref('')
const password = ref('')
const showPassword = ref(false)

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

const handleLogin = async () => {
  if (!email.value.trim()) {
    toastRef.value?.addToast('Required Field', 'Please enter your email address.', 'error')
    return
  }
  if (!password.value) {
    toastRef.value?.addToast('Required Field', 'Please enter your password.', 'error')
    return
  }

  const result = await authStore.login({
    email: email.value,
    password: password.value,
  })

  if (result.success) {
    toastRef.value?.addToast('Welcome Back!', `Logged in successfully as ${authStore.user?.fullName}.`, 'success')
    setTimeout(() => {
      router.push('/dashboard')
    }, 800)
  } else {
    toastRef.value?.addToast('Login Failed', result.message || 'Invalid credentials.', 'error')
  }
}

const handleGoogleLogin = () => {
  toastRef.value?.addToast('Google Sign-In', 'Google OAuth integration ready for production credentials.', 'info')
}
</script>

<template>
  <div class="auth-wrapper">
    <ToastNotification ref="toastRef" />

    <div class="auth-card auth-page-enter">
      <!-- Left Sidebar -->
      <AuthSidebar mode="login" />

      <!-- Right Form Section -->
      <main class="auth-form-section">
        <div class="form-header">
          <h1 class="form-title">Welcome Back!</h1>
          <p class="form-subtitle">sign in to continue to your account</p>
        </div>

        <form class="auth-form" @submit.prevent="handleLogin">
          <!-- Email Input Field -->
          <div class="form-group">
            <label for="email" class="form-label">Email Address</label>
            <div class="input-container">
              <span class="input-icon left">
                <!-- Mail / Envelope Icon -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </span>
              <input
                id="email"
                v-model="email"
                type="email"
                class="form-input has-icon-left"
                placeholder="Enter your email"
                autocomplete="email"
                required
              />
            </div>
          </div>

          <!-- Password Input Field -->
          <div class="form-group">
            <div class="form-label-row">
              <label for="password" class="form-label">Password</label>
              <RouterLink to="/forgot-password" class="forgot-link">Forgot password?</RouterLink>
            </div>
            <div class="input-container">
              <span class="input-icon left">
                <!-- Lock Icon -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </span>
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input has-icon-left has-icon-right"
                placeholder="Enter your password"
                autocomplete="current-password"
                required
              />
              <button
                type="button"
                class="input-icon-btn right"
                @click="togglePasswordVisibility"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
                <!-- Eye open / closed icon -->
                <svg v-if="!showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
                  <line x1="2" x2="22" y1="2" y2="22"></line>
                </svg>
              </button>
            </div>
          </div>

          <!-- Submit Button -->
          <button type="submit" class="btn-primary" :disabled="authStore.isLoading">
            <span v-if="authStore.isLoading" class="spinner"></span>
            <template v-else>
              <!-- Login / Entrance Icon -->
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path>
                <polyline points="10 17 15 12 10 7"></polyline>
                <line x1="15" x2="3" y1="12" y2="12"></line>
              </svg>
              <span>Login</span>
            </template>
          </button>

          <!-- Divider -->
          <div class="divider">
            <span class="divider-line-subtle"></span>
            <span class="divider-text">or continue with</span>
            <span class="divider-line-subtle"></span>
          </div>

          <!-- Google Login Button -->
          <button type="button" class="btn-google" @click="handleGoogleLogin">
            <svg class="google-icon" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
            </svg>
            <span>Login with Google</span>
          </button>

          <!-- Footer Register Link -->
          <div class="auth-footer">
            <span>Don't have an account?</span>
            <RouterLink to="/register" class="auth-link">Register here</RouterLink>
          </div>
        </form>
      </main>
    </div>
  </div>
</template>

<style scoped>
.auth-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px 0;
}

.auth-card {
  display: grid;
  grid-template-columns: 380px 480px;
  background: var(--card-bg);
  border-radius: 24px;
  box-shadow: var(--card-shadow);
  width: 100%;
  max-width: 860px;
  min-height: 560px;
  overflow: hidden;
  border: 1px solid rgba(226, 232, 240, 0.8);
}

.auth-form-section {
  padding: 48px 46px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #ffffff;
}

.form-header {
  margin-bottom: 28px;
}

.form-title {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 1.75rem;
  font-weight: 700;
  color: #111827;
  letter-spacing: -0.02em;
  margin-bottom: 6px;
}

.form-subtitle {
  font-size: 0.92rem;
  color: var(--accent-blue);
  font-weight: 500;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.form-label-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.form-label {
  font-size: 0.88rem;
  font-weight: 600;
  color: #1e293b;
}

.forgot-link {
  font-size: 0.8rem;
  color: var(--accent-blue);
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

.forgot-link:hover {
  text-decoration: underline;
}

.input-container {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.form-input {
  width: 100%;
  height: 48px;
  padding: 0 16px;
  background: #ffffff;
  border: 1.5px solid var(--input-border);
  border-radius: 12px;
  font-size: 0.92rem;
  color: #1e293b;
  box-shadow: var(--input-shadow);
  transition: all 0.2s ease;
}

.form-input::placeholder {
  color: var(--text-placeholder);
  font-weight: 400;
}

.form-input:focus {
  border-color: var(--input-border-focus);
  box-shadow: var(--input-shadow-focus);
}

.form-input.has-icon-left {
  padding-left: 44px;
}

.form-input.has-icon-right {
  padding-right: 44px;
}

.input-icon {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  pointer-events: none;
}

.input-icon.left {
  left: 14px;
  width: 20px;
  height: 20px;
}

.input-icon-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: #94a3b8;
  padding: 4px;
  border-radius: 6px;
  transition: color 0.2s ease;
}

.input-icon-btn.right {
  right: 12px;
  width: 28px;
  height: 28px;
}

.input-icon-btn:hover {
  color: #475569;
}

.input-icon svg,
.input-icon-btn svg {
  width: 19px;
  height: 19px;
}

.btn-primary {
  width: 100%;
  height: 48px;
  background: var(--primary-blue);
  color: #ffffff;
  border-radius: 12px;
  font-size: 0.98rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 4px;
  box-shadow: 0 4px 14px rgba(25, 118, 210, 0.35);
  transition: all 0.2s ease;
}

.btn-primary:hover:not(:disabled) {
  background: var(--primary-blue-hover);
  box-shadow: 0 6px 18px rgba(25, 118, 210, 0.42);
  transform: translateY(-1px);
}

.btn-primary:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-primary:active:not(:disabled) {
  background: var(--primary-blue-active);
  transform: translateY(0);
}

.btn-icon {
  width: 20px;
  height: 20px;
}

.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 4px 0;
}

.divider-line-subtle {
  flex: 1;
  height: 1px;
  background: #e2e8f0;
}

.divider-text {
  font-size: 0.8rem;
  color: #64748b;
  font-weight: 500;
  white-space: nowrap;
}

.btn-google {
  width: 100%;
  height: 46px;
  background: #ffffff;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  color: #334155;
  font-size: 0.9rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.04);
  transition: all 0.2s ease;
}

.btn-google:hover {
  background: #f8fafc;
  border-color: #cbd5e1;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.07);
}

.btn-google:active {
  background: #f1f5f9;
}

.google-icon {
  width: 18px;
  height: 18px;
}

.auth-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.82rem;
  color: #64748b;
  margin-top: 4px;
}

.auth-link {
  color: var(--primary-blue);
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s ease;
}

.auth-link:hover {
  color: var(--primary-blue-hover);
  text-decoration: underline;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2.5px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 900px) {
  .auth-card {
    grid-template-columns: 1fr;
    max-width: 480px;
    border-radius: 20px;
  }

  .auth-form-section {
    padding: 36px 28px;
  }
}
</style>
