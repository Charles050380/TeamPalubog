<template>
  <div class="brand-container">
    <!-- Stylized Emblem Badge matching the reference image -->
    <div class="logo-badge">
      <svg class="runner-svg" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <!-- Head -->
        <circle cx="50" cy="22" r="7.5" fill="#ffffff" />
        
        <!-- Dynamic Golden Accent Splash -->
        <path d="M42 42 L68 28 L56 62 Z" fill="#f59e0b" opacity="0.9" />
        <path d="M52 46 L78 68 L56 62 Z" fill="#eab308" />

        <!-- White Athletic Silhouette Body & Limbs -->
        <!-- Torso & Forward Leaping Arm -->
        <path d="M48 29 L54 44 L40 50 L30 36 L36 32 L44 40 L48 29 Z" fill="#ffffff" />
        <path d="M46 36 L66 22 L70 28 L54 42 Z" fill="#ffffff" />
        
        <!-- Athletic Running Legs -->
        <path d="M42 48 L22 68 L28 74 L48 56 Z" fill="#ffffff" />
        <path d="M48 54 L62 66 L78 68 L78 60 L65 58 L52 48 Z" fill="#ffffff" />
        <path d="M22 68 L15 82 L22 84 L30 72 Z" fill="#ffffff" />
      </svg>
    </div>

    <!-- Title Section with Mirror / Glow Typography effect -->
    <div class="brand-title">
      <div class="title-line">UNIVERSITY SPORTS</div>
      <div class="title-line">TRAINING</div>
      <div class="title-line">MANAGEMENT SYSTEM</div>
    </div>
  </div>
</template>

<style scoped>
.brand-container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
}

.logo-badge {
  width: 92px;
  height: 92px;
  background: #06080e;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.4), inset 0 1px 1px rgba(255, 255, 255, 0.15);
  border: 1px solid rgba(255, 255, 255, 0.08);
  margin-bottom: 28px;
  transition: transform 0.3s ease;
}

.logo-badge:hover {
  transform: scale(1.04);
}

.runner-svg {
  width: 72px;
  height: 72px;
  filter: drop-shadow(0 2px 6px rgba(0, 0, 0, 0.5));
}

.brand-title {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 24px;
}

.title-line {
  font-family: 'Outfit', 'Plus Jakarta Sans', sans-serif;
  font-size: 1.15rem;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #ffffff;
  line-height: 1.25;
  text-transform: uppercase;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.35);
  position: relative;
}

@media (max-width: 768px) {
  .logo-badge {
    width: 72px;
    height: 72px;
    border-radius: 16px;
    margin-bottom: 20px;
  }
  
  .runner-svg {
    width: 56px;
    height: 56px;
  }

  .title-line {
    font-size: 1rem;
  }
}
</style>
