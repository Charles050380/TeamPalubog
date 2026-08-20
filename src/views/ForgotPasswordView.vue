<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth.ts'
import AuthSidebar from '../components/AuthSidebar.vue'
import ToastNotification from '../components/ToastNotification.vue'

const router = useRouter()
const authStore = useAuthStore()
const toastRef = ref<InstanceType<typeof ToastNotification> | null>(null)

// Step state: 1 = Email submission, 2 = New password entry
const step = ref<1 | 2>(1)

const email = ref('')
const verifiedEmail = ref('')
const newPassword = ref('')
const confirmPassword = ref('')

const showNewPassword = ref(false)
const showConfirmPassword = ref(false)

const toggleNewPassword = () => {
  showNewPassword.value = !showNewPassword.value
}

const toggleConfirmPassword = () => {
  showConfirmPassword.value = !showConfirmPassword.value
}

// Step 1: Verify Email
const handleVerifyEmail = async () => {
  if (!email.value.trim()) {
    toastRef.value?.addToast('Required Field', 'Please enter your registered email address.', 'error')
    return
  }

  const result = await authStore.requestPasswordReset(email.value)

  if (result.success) {
    verifiedEmail.value = email.value
    step.value = 2
    toastRef.value?.addToast('Account Found', 'Please set your new password below.', 'success')
  } else {
    toastRef.value?.addToast('Account Not Found', result.message || 'No account matching this email.', 'error')
  }
}

// Step 2: Reset Password
const handleResetPassword = async () => {
  if (!newPassword.value) {
    toastRef.value?.addToast('Required Field', 'Please enter your new password.', 'error')
    return
  }
  if (newPassword.value.length < 6) {
    toastRef.value?.addToast('Weak Password', 'Password must be at least 6 characters long.', 'error')
    return
  }
  if (newPassword.value !== confirmPassword.value) {
    toastRef.value?.addToast('Mismatch', 'New passwords do not match.', 'error')
    return
  }

  const result = await authStore.resetPassword({
    email: verifiedEmail.value,
    password: newPassword.value,
  })

  if (result.success) {
    toastRef.value?.addToast('Password Reset!', 'Your password was updated. Redirecting to login...', 'success')
    setTimeout(() => {
      router.push('/login')
    }, 1200)
  } else {
    toastRef.value?.addToast('Reset Failed', result.message || 'Could not reset password.', 'error')
  }
}
</script>

<template>
  <div class="auth-wrapper">
    <ToastNotification ref="toastRef" />

    <div class="auth-card auth-page-enter">
      <!-- Left Sidebar -->
      <AuthSidebar mode="forgot" />

      <!-- Right Form Section -->
      <main class="auth-form-section">
        <!-- Step 1: Email Form -->
        <div v-if="step === 1" class="step-container">
          <div class="form-header">
            <h1 class="form-title">Forgot Password?</h1>
            <p class="form-subtitle">Enter your email to reset your account password</p>
          </div>

          <form class="auth-form" @submit.prevent="handleVerifyEmail">
            <div class="form-group">
              <label for="recovery-email" class="form-label">Registered Email Address</label>
              <div class="input-container">
                <span class="input-icon left">
                  <!-- Mail Icon -->
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                  </svg>
                </span>
                <input
                  id="recovery-email"
                  v-model="email"
                  type="email"
                  class="form-input has-icon-left"
                  placeholder="Enter your registered email"
                  autocomplete="email"
                  required
                />
              </div>
            </div>

            <button type="submit" class="btn-primary" :disabled="authStore.isLoading">
              <span v-if="authStore.isLoading" class="spinner"></span>
              <template v-else>
                <!-- Key / Check Icon -->
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"></path>
                  <path d="m21 2-9.6 9.6"></path>
                  <circle cx="7.5" cy="15.5" r="5.5"></circle>
                </svg>
                <span>Continue</span>
              </template>
            </button>

            <div class="auth-footer">
              <span>Remembered your password?</span>
              <RouterLink to="/login" class="auth-link">Back to Login</RouterLink>
            </div>
          </form>
        </div>

        <!-- Step 2: New Password Form -->
        <div v-else class="step-container">
          <div class="form-header">
            <h1 class="form-title">Reset Password</h1>
            <p class="form-subtitle">Setting new password for <strong>{{ verifiedEmail }}</strong></p>
          </div>

          <form class="auth-form" @submit.prevent="handleResetPassword">
            <!-- New Password -->
            <div class="form-group">
              <label for="new-password" class="form-label">New Password</label>
              <div class="input-container">
                <span class="input-icon left">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </span>
                <input
                  id="new-password"
                  v-model="newPassword"
                  :type="showNewPassword ? 'text' : 'password'"
                  class="form-input has-icon-left has-icon-right"
                  placeholder="Enter new password (min. 6 characters)"
                  autocomplete="new-password"
                  required
                />
                <button
                  type="button"
                  class="input-icon-btn right"
                  @click="toggleNewPassword"
                  :aria-label="showNewPassword ? 'Hide password' : 'Show password'"
                >
                  <svg v-if="!showNewPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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

            <!-- Confirm New Password -->
            <div class="form-group">
              <label for="confirm-new-password" class="form-label">Confirm New Password</label>
              <div class="input-container">
                <span class="input-icon left">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                  </svg>
                </span>
                <input
                  id="confirm-new-password"
                  v-model="confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  class="form-input has-icon-left has-icon-right"
                  placeholder="Confirm new password"
                  autocomplete="new-password"
                  required
                />
                <button
                  type="button"
                  class="input-icon-btn right"
                  @click="toggleConfirmPassword"
                  :aria-label="showConfirmPassword ? 'Hide password' : 'Show password'"
                >
                  <svg v-if="!showConfirmPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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

            <button type="submit" class="btn-primary" :disabled="authStore.isLoading">
              <span v-if="authStore.isLoading" class="spinner"></span>
              <template v-else>
                <!-- Shield Check Icon -->
                <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                  <polyline points="9 12 11 14 15 10"></polyline>
                </svg>
                <span>Reset Password</span>
              </template>
            </button>

            <div class="auth-footer">
              <button type="button" class="btn-link-subtle" @click="step = 1">← Change Email</button>
              <span>or</span>
              <RouterLink to="/login" class="auth-link">Cancel & Login</RouterLink>
            </div>
          </form>
        </div>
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
  min-height: 520px;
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

.step-container {
  display: flex;
  flex-direction: column;
  animation: fadeInScale 0.3s ease;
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

.form-subtitle strong {
  color: #1e293b;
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

.form-label {
  font-size: 0.88rem;
  font-weight: 600;
  color: #1e293b;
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
  margin-top: 6px;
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

.btn-icon {
  width: 20px;
  height: 20px;
}

.auth-footer {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.84rem;
  color: #64748b;
  margin-top: 8px;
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

.btn-link-subtle {
  background: transparent;
  color: #64748b;
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
}

.btn-link-subtle:hover {
  color: var(--text-main);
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
