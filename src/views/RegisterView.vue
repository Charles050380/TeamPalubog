<script setup lang="ts">
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useAuthStore } from '../stores/auth.ts'
import AuthSidebar from '../components/AuthSidebar.vue'
import ToastNotification from '../components/ToastNotification.vue'

const router = useRouter()
const authStore = useAuthStore()
const toastRef = ref<InstanceType<typeof ToastNotification> | null>(null)

const fullName = ref('')
const email = ref('')
const role = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreeTerms = ref(false)

const showPassword = ref(false)
const showConfirmPassword = ref(false)

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}

const toggleConfirmPasswordVisibility = () => {
  showConfirmPassword.value = !showConfirmPassword.value
}

const handleRegister = async () => {
  if (!fullName.value.trim()) {
    toastRef.value?.addToast('Required Field', 'Please enter your full name.', 'error')
    return
  }
  if (!email.value.trim()) {
    toastRef.value?.addToast('Required Field', 'Please enter your email address.', 'error')
    return
  }
  if (!role.value) {
    toastRef.value?.addToast('Required Field', 'Please select your role.', 'error')
    return
  }
  if (!password.value) {
    toastRef.value?.addToast('Required Field', 'Please create a password.', 'error')
    return
  }
  if (password.value.length < 6) {
    toastRef.value?.addToast('Weak Password', 'Password should be at least 6 characters long.', 'error')
    return
  }
  if (password.value !== confirmPassword.value) {
    toastRef.value?.addToast('Mismatch', 'Passwords do not match.', 'error')
    return
  }
  if (!agreeTerms.value) {
    toastRef.value?.addToast('Terms Required', 'Please accept the Terms of Service & Privacy Policy.', 'error')
    return
  }

  const result = await authStore.register({
    fullName: fullName.value,
    email: email.value,
    role: role.value,
    password: password.value,
  })

  if (result.success) {
    toastRef.value?.addToast('Account Created!', 'Registration successful. Setting up your dashboard...', 'success')
    setTimeout(() => {
      router.push('/dashboard')
    }, 900)
  } else {
    toastRef.value?.addToast('Registration Failed', result.message || 'Could not register account.', 'error')
  }
}

const handleGoogleSignUp = () => {
  toastRef.value?.addToast('Google Sign-Up', 'Google OAuth integration ready for production credentials.', 'info')
}
</script>

<template>
  <div class="auth-wrapper">
    <ToastNotification ref="toastRef" />

    <div class="auth-card auth-page-enter">
      <!-- Left Sidebar -->
      <AuthSidebar mode="register" />

      <!-- Right Form Section -->
      <main class="auth-form-section">
        <div class="form-header">
          <h1 class="form-title">Create an Account</h1>
          <p class="form-subtitle">Fill in the details to get started</p>
        </div>

        <form class="auth-form" @submit.prevent="handleRegister">
          <!-- Full Name Input Field -->
          <div class="form-group">
            <div class="input-container">
              <span class="input-icon left">
                <!-- User Icon -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </span>
              <input
                id="fullName"
                v-model="fullName"
                type="text"
                class="form-input has-icon-left"
                placeholder="Enter your full name"
                autocomplete="name"
                required
              />
            </div>
          </div>

          <!-- Email Input Field -->
          <div class="form-group">
            <label for="reg-email" class="form-label">Email Address</label>
            <div class="input-container">
              <span class="input-icon left">
                <!-- Mail Icon -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
              </span>
              <input
                id="reg-email"
                v-model="email"
                type="email"
                class="form-input has-icon-left"
                placeholder="Enter your email"
                autocomplete="email"
                required
              />
            </div>
          </div>

          <!-- Role Selector -->
          <div class="form-group">
            <label for="role" class="form-label">Role</label>
            <div class="select-container">
              <select id="role" v-model="role" class="form-select" required>
                <option value="" disabled selected hidden>Select your role</option>
                <option value="athlete">Athlete</option>
                <option value="coach">Coach</option>
                <option value="trainer">Trainer</option>
                <option value="director">Sports Director</option>
                <option value="medical">Medical Staff</option>
                <option value="admin">System Administrator</option>
              </select>
              <span class="select-arrow">
                <!-- Chevron Down Icon -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </span>
            </div>
          </div>

          <!-- Password Input Field -->
          <div class="form-group">
            <label for="reg-password" class="form-label">Password</label>
            <div class="input-container">
              <span class="input-icon left">
                <!-- Lock Icon -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </span>
              <input
                id="reg-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input has-icon-left has-icon-right"
                placeholder="Create a password"
                autocomplete="new-password"
                required
              />
              <button
                type="button"
                class="input-icon-btn right"
                @click="togglePasswordVisibility"
                :aria-label="showPassword ? 'Hide password' : 'Show password'"
              >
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

          <!-- Confirm Password Input Field -->
          <div class="form-group">
            <label for="confirm-password" class="form-label">Confirm Password</label>
            <div class="input-container">
              <span class="input-icon left">
                <!-- Lock Icon -->
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </span>
              <input
                id="confirm-password"
                v-model="confirmPassword"
                :type="showConfirmPassword ? 'text' : 'password'"
                class="form-input has-icon-left has-icon-right"
                placeholder="Confirm your password"
                autocomplete="new-password"
                required
              />
              <button
                type="button"
                class="input-icon-btn right"
                @click="toggleConfirmPasswordVisibility"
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

          <!-- Terms & Conditions Checkbox -->
          <div class="terms-group">
            <label class="checkbox-container">
              <input type="checkbox" v-model="agreeTerms" required />
              <span class="custom-checkbox"></span>
              <span class="terms-text">
                I agree to the <a href="#" class="inline-link" @click.prevent="toastRef?.addToast('Terms of Service', 'Liceo USTMS standard terms and privacy policies.', 'info')">Terms of Service</a> and <a href="#" class="inline-link" @click.prevent="toastRef?.addToast('Privacy Policy', 'Data is protected according to university privacy regulations.', 'info')">Privacy Policy</a>
              </span>
            </label>
          </div>

          <!-- Submit Button -->
          <button type="submit" class="btn-primary" :disabled="authStore.isLoading">
            <span v-if="authStore.isLoading" class="spinner"></span>
            <template v-else>
              <!-- Register / User Badge Icon -->
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="8.5" cy="7" r="4"></circle>
                <line x1="20" y1="8" x2="20" y2="14"></line>
                <line x1="23" y1="11" x2="17" y2="11"></line>
              </svg>
              <span>Register</span>
            </template>
          </button>

          <!-- Divider -->
          <div class="divider">
            <span class="divider-line-subtle"></span>
            <span class="divider-text">or sign up with</span>
            <span class="divider-line-subtle"></span>
          </div>

          <!-- Google Signup Button -->
          <button type="button" class="btn-google" @click="handleGoogleSignUp">
            <svg class="google-icon" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"/>
              <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"/>
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
            </svg>
            <span>Google</span>
          </button>

          <!-- Footer Login Link -->
          <div class="auth-footer">
            <span>Already have an account?</span>
            <RouterLink to="/login" class="auth-link">Login here</RouterLink>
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
  min-height: 640px;
  overflow: hidden;
  border: 1px solid rgba(226, 232, 240, 0.8);
}

.auth-form-section {
  padding: 40px 46px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: #ffffff;
}

.form-header {
  margin-bottom: 20px;
}

.form-title {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 1.65rem;
  font-weight: 700;
  color: #111827;
  letter-spacing: -0.02em;
  margin-bottom: 4px;
}

.form-subtitle {
  font-size: 0.9rem;
  color: var(--accent-blue);
  font-weight: 500;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.form-label {
  font-size: 0.84rem;
  font-weight: 600;
  color: #1e293b;
}

.input-container, .select-container {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.form-input, .form-select {
  width: 100%;
  height: 44px;
  padding: 0 16px;
  background: #ffffff;
  border: 1.5px solid var(--input-border);
  border-radius: 12px;
  font-size: 0.9rem;
  color: #1e293b;
  box-shadow: var(--input-shadow);
  transition: all 0.2s ease;
}

.form-input::placeholder {
  color: var(--text-placeholder);
  font-weight: 400;
}

.form-input:focus, .form-select:focus {
  border-color: var(--input-border-focus);
  box-shadow: var(--input-shadow-focus);
}

.form-input.has-icon-left {
  padding-left: 42px;
}

.form-input.has-icon-right {
  padding-right: 42px;
}

.form-select {
  appearance: none;
  cursor: pointer;
  padding-right: 40px;
  background-color: #ffffff;
}

.form-select:invalid,
.form-select option[value=""] {
  color: var(--text-placeholder);
}

.select-arrow {
  position: absolute;
  right: 14px;
  pointer-events: none;
  display: flex;
  align-items: center;
  color: #1e293b;
}

.select-arrow svg {
  width: 18px;
  height: 18px;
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
  width: 18px;
  height: 18px;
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
  right: 10px;
  width: 26px;
  height: 26px;
}

.input-icon-btn:hover {
  color: #475569;
}

.input-icon svg,
.input-icon-btn svg {
  width: 18px;
  height: 18px;
}

/* Checkbox */
.terms-group {
  margin: 2px 0 4px 0;
}

.checkbox-container {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
  font-size: 0.76rem;
  color: #475569;
}

.checkbox-container input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.custom-checkbox {
  width: 16px;
  height: 16px;
  border: 1.5px solid #cbd5e1;
  border-radius: 4px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.2s ease;
}

.checkbox-container input:checked ~ .custom-checkbox {
  background-color: var(--primary-blue);
  border-color: var(--primary-blue);
}

.checkbox-container input:checked ~ .custom-checkbox::after {
  content: '';
  width: 4px;
  height: 8px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg) translate(-1px, -1px);
}

.terms-text {
  line-height: 1.4;
}

.inline-link {
  color: var(--accent-blue);
  text-decoration: none;
  font-weight: 500;
}

.inline-link:hover {
  text-decoration: underline;
}

.btn-primary {
  width: 100%;
  height: 46px;
  background: var(--primary-blue);
  color: #ffffff;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  margin-top: 2px;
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
  width: 19px;
  height: 19px;
}

.divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 2px 0;
}

.divider-line-subtle {
  flex: 1;
  height: 1px;
  background: #e2e8f0;
}

.divider-text {
  font-size: 0.78rem;
  color: #64748b;
  font-weight: 500;
  white-space: nowrap;
}

.btn-google {
  width: 100%;
  height: 44px;
  background: #ffffff;
  border: 1.5px solid #e2e8f0;
  border-radius: 12px;
  color: #334155;
  font-size: 0.88rem;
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
  font-size: 0.8rem;
  color: #64748b;
  margin-top: 2px;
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
    padding: 32px 24px;
  }
}
</style>
