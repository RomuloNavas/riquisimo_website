<script setup lang="ts">
// Galería del hero: marquee horizontal con capturas de todas las pantallas.
const shots = [
  { src: '/images/comandero-app.png', alt: 'Toma de pedidos' },
  { src: '/images/kds-app.png', alt: 'Pantalla de cocina (KDS)' },
  { src: '/images/factura-app.png', alt: 'Facturación electrónica SRI' },
  { src: '/images/config-app.png', alt: 'Configuración' },
  { src: '/images/stats-1.png', alt: 'Estadísticas: rendimiento' },
  { src: '/images/stats-3.png', alt: 'Estadísticas: platos destacados' },
  { src: '/images/stats-4.png', alt: 'Estadísticas: últimos 30 días' },
  { src: '/images/stats-5.png', alt: 'Estadísticas: equipo y clientes' },
]
</script>

<template>
  <div class="gallery">
    <div class="gallery__row">
      <div class="gallery__track">
        <img
          v-for="(s, i) in [...shots, ...shots]"
          :key="i"
          class="phone"
          :src="s.src"
          :alt="i < shots.length ? s.alt : ''"
          :aria-hidden="i >= shots.length ? 'true' : undefined"
          width="760"
          height="1647"
          loading="lazy"
        >
      </div>
    </div>
  </div>
</template>

<style scoped>
.gallery {
  width: 100%;
  margin-top: clamp(2rem, 5vh, 3.5rem);
}

.gallery__row {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}

.gallery__track {
  display: flex;
  gap: clamp(0.9rem, 2vw, 1.5rem);
  width: max-content;
  will-change: transform;
  animation: gallery-scroll 48s linear infinite;
}

.gallery__row:hover .gallery__track {
  animation-play-state: paused;
}

@keyframes gallery-scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}

.phone {
  flex: none;
  width: clamp(130px, 15vw, 176px);
  aspect-ratio: 1179 / 2556;
  object-fit: cover;
  object-position: top;
  border-radius: 13% / 6%;
  border: 1px solid rgba(255, 255, 255, 0.12);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.5);
}

@media (prefers-reduced-motion: reduce) {
  .gallery__track {
    animation: none;
  }
}
</style>
