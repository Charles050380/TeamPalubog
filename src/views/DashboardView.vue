<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth.ts'
import ToastNotification from '../components/ToastNotification.vue'
import { ref } from 'vue'

const router = useRouter()
const authStore = useAuthStore()
const toastRef = ref<InstanceType<typeof ToastNotification> | null>(null)

const handleLogout = () => {
  authStore.logout()
  toastRef.value?.addToast('Logged Out', 'You have been successfully logged out.', 'info')
  setTimeout(() => {
    router.push('/login')
  }, 600)
}

const formatRole = (role?: string) => {
  if (!role) return 'Member'
  return role.charAt(0).toUpperCase() + role.slice(1)
}
</script>

<template>
  <div class="dashboard-container">
    <ToastNotification ref="toastRef" />

    <!-- Top Navigation Header -->
    <header class="dashboard-header">
      <div class="header-brand">
        <div class="brand-badge-mini">
          <svg viewBox="0 0 100 100" fill="none" class="mini-svg">
            <circle cx="50" cy="22" r="7.5" fill="#ffffff" />
            <path d="M42 42 L68 28 L56 62 Z" fill="#f59e0b" />
            <path d="M48 29 L54 44 L40 50 L30 36 L36 32 L44 40 L48 29 Z" fill="#ffffff" />
            <path d="M42 48 L22 68 L28 74 L48 56 Z" fill="#ffffff" />
          </svg>
        </div>
        <div class="brand-text-mini">
          <span class="univ-name">LICEO USTMS</span>
          <span class="univ-sub">Sports Management</span>
        </div>
      </div>

      <div class="header-user-menu">
        <div class="user-chip">
          <div class="user-avatar">{{ authStore.user?.fullName?.charAt(0) || 'U' }}</div>
          <div class="user-info">
            <span class="user-name">{{ authStore.user?.fullName || 'User' }}</span>
            <span class="user-role-badge">{{ formatRole(authStore.user?.role) }}</span>
          </div>
        </div>
        <button class="btn-logout" @click="handleLogout" title="Logout">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
            <polyline points="16 17 21 12 16 7"></polyline>
            <line x1="21" y1="12" x2="9" y2="12"></line>
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </header>

    <!-- Main Dashboard Content -->
    <main class="dashboard-content">
      <!-- Welcome Banner -->
      <section class="welcome-card">
        <div class="welcome-left">
          <span class="welcome-greeting">Hello, {{ authStore.user?.fullName || 'Athlete' }}! 👋</span>
          <h1 class="welcome-headline">Welcome to University Sports Training Management</h1>
          <p class="welcome-desc">
            Your centralized portal for training logs, team rosters, competition schedules, and performance diagnostics.
          </p>
          <div class="account-meta">
            <span class="meta-tag">
              <strong>Email:</strong> {{ authStore.user?.email }}
            </span>
            <span class="meta-tag">
              <strong>Role:</strong> {{ formatRole(authStore.user?.role) }}
            </span>
            <span class="meta-tag">
              <strong>Status:</strong> Active Member
            </span>
          </div>
        </div>
      </section>

      <!-- Sports Management Stats Cards -->
      <section class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon-wrapper blue">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-label">Active Athletes</span>
            <h3 class="stat-value">148</h3>
            <span class="stat-trend positive">↑ 12% this semester</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-wrapper amber">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-label">Training Sessions</span>
            <h3 class="stat-value">24</h3>
            <span class="stat-sub">Scheduled this week</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-wrapper indigo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-label">Upcoming Tournaments</span>
            <h3 class="stat-value">6</h3>
            <span class="stat-sub">National & Regional</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon-wrapper emerald">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
            </svg>
          </div>
          <div class="stat-info">
            <span class="stat-label">Fitness Index</span>
            <h3 class="stat-value">94.8%</h3>
            <span class="stat-trend positive">Optimal readiness</span>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<style scoped>
.dashboard-container {
  width: 100%;
  max-width: 1120px;
  min-height: 90vh;
  margin: 20px auto;
  background: #ffffff;
  border-radius: 24px;
  box-shadow: 0 20px 45px -15px rgba(15, 23, 42, 0.12), 0 0 1px 1px rgba(15, 23, 42, 0.04);
  overflow: hidden;
  border: 1px solid rgba(226, 232, 240, 0.8);
  display: flex;
  flex-direction: column;
}

.dashboard-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 32px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
}

.header-brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.brand-badge-mini {
  width: 42px;
  height: 42px;
  background: #06080e;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mini-svg {
  width: 30px;
  height: 30px;
}

.brand-text-mini {
  display: flex;
  flex-direction: column;
}

.univ-name {
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  font-size: 1rem;
  color: #0f172a;
  letter-spacing: 0.05em;
}

.univ-sub {
  font-size: 0.75rem;
  color: #64748b;
}

.header-user-menu {
  display: flex;
  align-items: center;
  gap: 18px;
}

.user-chip {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(135deg, #184bd8 0%, #0d2e8e 100%);
  color: #ffffff;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95rem;
}

.user-info {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 0.88rem;
  font-weight: 700;
  color: #1e293b;
}

.user-role-badge {
  font-size: 0.72rem;
  color: #2563eb;
  font-weight: 600;
  text-transform: uppercase;
}

.btn-logout {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  background: #f1f5f9;
  color: #475569;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.84rem;
  transition: all 0.2s ease;
}

.btn-logout:hover {
  background: #fee2e2;
  color: #ef4444;
}

.btn-logout svg {
  width: 16px;
  height: 16px;
}

.dashboard-content {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 28px;
  flex: 1;
}

.welcome-card {
  background: linear-gradient(135deg, #184bd8 0%, #0d2e8e 60%, #06164d 100%);
  border-radius: 18px;
  padding: 32px;
  color: #ffffff;
  position: relative;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(24, 75, 216, 0.25);
}

.welcome-greeting {
  font-size: 0.95rem;
  color: #fde047;
  font-weight: 600;
  letter-spacing: 0.02em;
  display: block;
  margin-bottom: 8px;
}

.welcome-headline {
  font-family: 'Plus Jakarta Sans', sans-serif;
  font-size: 1.65rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

.welcome-desc {
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.85);
  max-width: 600px;
  line-height: 1.6;
  margin-bottom: 20px;
}

.account-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.meta-tag {
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(8px);
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.stat-card {
  background: #ffffff;
  border: 1.5px solid #e2e8f0;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.2s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
  border-color: #cbd5e1;
}

.stat-icon-wrapper {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.stat-icon-wrapper svg {
  width: 24px;
  height: 24px;
}

.stat-icon-wrapper.blue {
  background: #eff6ff;
  color: #2563eb;
}

.stat-icon-wrapper.amber {
  background: #fef3c7;
  color: #d97706;
}

.stat-icon-wrapper.indigo {
  background: #e0e7ff;
  color: #4f46e5;
}

.stat-icon-wrapper.emerald {
  background: #d1fae5;
  color: #059669;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 0.8rem;
  color: #64748b;
  font-weight: 500;
}

.stat-value {
  font-size: 1.45rem;
  font-weight: 800;
  color: #0f172a;
  line-height: 1.2;
}

.stat-trend {
  font-size: 0.72rem;
  font-weight: 600;
}

.stat-trend.positive {
  color: #10b981;
}

.stat-sub {
  font-size: 0.72rem;
  color: #94a3b8;
}

@media (max-width: 768px) {
  .dashboard-header {
    padding: 16px 20px;
  }

  .dashboard-content {
    padding: 20px;
  }

  .welcome-headline {
    font-size: 1.3rem;
  }
}
</style>
