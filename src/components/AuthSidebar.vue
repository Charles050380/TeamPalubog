<script setup lang="ts">
import SportsLogo from './SportsLogo.vue'

defineProps<{
  mode: 'login' | 'register' | 'forgot'
}>()
</script>

<template>
  <aside class="auth-sidebar">
    <div class="sidebar-content">
      <SportsLogo />

      <div class="divider-line"></div>

      <div class="sidebar-text" v-if="mode === 'login'">
        <p class="description">
          Manage athletes, teams, training schedules, competitions, and performance — all in one place.
        </p>
      </div>

      <div class="sidebar-text" v-else-if="mode === 'register'">
        <h3 class="register-tagline">Create your account</h3>
        <p class="description">
          Join the system to manage and achieve excellence in university sports.
        </p>
      </div>

      <div class="sidebar-text" v-else>
        <h3 class="register-tagline">Account Recovery</h3>
        <p class="description">
          Reset your password securely to regain access to your athletic training records and team schedules.
        </p>
      </div>
    </div>

    <!-- Decorative subtle ambient glow -->
    <div class="glow-sphere"></div>
  </aside>
</template>

<style scoped>
.auth-sidebar {
  position: relative;
  background: var(--sidebar-gradient);
  padding: 48px 40px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  color: #ffffff;
  overflow: hidden;
  border-top-left-radius: 24px;
  border-bottom-left-radius: 24px;
  min-height: 100%;
}

.sidebar-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.divider-line {
  width: 72px;
  height: 2px;
  background: rgba(255, 255, 255, 0.45);
  margin: 10px 0 28px 0;
  border-radius: 2px;
}

.sidebar-text {
  margin-top: 4px;
}

.register-tagline {
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 12px;
  letter-spacing: -0.01em;
}

.description {
  font-size: 0.88rem;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.82);
  max-width: 290px;
  font-weight: 400;
}

.glow-sphere {
  position: absolute;
  top: -60px;
  left: -60px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.35) 0%, rgba(24, 75, 216, 0) 70%);
  pointer-events: none;
  z-index: 1;
}

@media (max-width: 900px) {
  .auth-sidebar {
    border-radius: 24px 24px 0 0;
    padding: 36px 28px 30px;
  }

  .divider-line {
    margin: 8px 0 18px 0;
  }

  .description {
    max-width: 100%;
  }
}
</style>
