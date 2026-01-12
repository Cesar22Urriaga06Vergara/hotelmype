<template>
  <div class="login-wrap">
    <v-img class="bg" cover src="/src/assets/valhalla-bg.jpg" alt="Hotel Valhalla" />

    <div class="shade"></div>

    <div class="center-container">
      <v-card class="glass elevation-12 center-layer" max-width="520">
        <v-card-text class="card-content">
          <!-- Branding -->
          <div class="text-center mb-4">
            <v-icon size="28" class="mb-2">mdi-star-four-points-outline</v-icon>
            <h1 class="text-h5 font-weight-bold">Hotel Valhalla</h1>
            <div class="text-medium-emphasis mt-n1">welcome</div>
          </div>

          <!-- Error -->
          <v-alert v-if="errorMsg" type="error" variant="tonal" class="mb-4">
            {{ errorMsg }}
          </v-alert>

          <!-- Form -->
          <v-form ref="formRef" @submit.prevent="onSubmit">
            <v-text-field
              v-model="user"
              label="Email"
              variant="outlined"
              prepend-inner-icon="mdi-email-outline"
              :rules="[rules.required]"
              class="mb-3"
            />
            <v-text-field
              v-model="pass"
              label="Password"
              :type="show ? 'text' : 'password'"
              variant="outlined"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="show ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
              @click:append-inner="show = !show"
              :rules="[rules.required]"
              class="mb-3"
            />

            <div class="controls-row">
              <v-checkbox v-model="remember" label="Remember" hide-details density="compact" />
              <v-btn variant="text" size="small">Forgot Password?</v-btn>
            </div>

            <v-btn
              type="submit"
              :loading="loading"
              block
              size="large"
              class="btn-pill mb-3"
              color="primary"
            >
              Log In
            </v-btn>

            <v-btn
              block
              size="large"
              class="btn-pill btn-outline"
              prepend-icon="mdi-earth"
              variant="outlined"
            >
              Log in with Email
            </v-btn>
          </v-form>
        </v-card-text>
      </v-card>
    </div>

    <div class="brand-footer">
      <v-icon size="18" class="me-1">mdi-shield-crown-outline</v-icon>
      Valhalla · Hospitalidad con honor
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const formRef = ref(null)

const user = ref('')
const pass = ref('')
const remember = ref(false)
const show = ref(false)
const loading = ref(false)
const errorMsg = ref('')

const rules = { required: v => !!v || 'Requerido' }

async function onSubmit () {
  // validar de forma segura (vuetify puede devolver objeto/boolean)
  const validResult = formRef.value?.validate ? await formRef.value.validate() : { valid: true }
  const valid = validResult?.valid ?? !!validResult
  if (!valid) return
  loading.value = true
  errorMsg.value = ''

  try {
    if (user.value === 'Admin' && pass.value === 'Admin') {
      router.push('/admin/dashboard')
    } else {
      errorMsg.value = 'Usuario o contraseña incorrectos'
    }
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* Hace que el componente siempre ocupe la ventana y centre el contenido */
.login-wrap {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f0f0f;
  overflow: hidden;
  padding: 24px;
  z-index: 0;
}

/* Fondo y filtro */
.bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(.35) contrast(.95);
  transform: scale(1.03);
  z-index: 0;
}
.shade {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 60% at 50% 40%, rgba(0,0,0,.08), rgba(0,0,0,.7));
  z-index: 1;
}

/* Contenedor del centro para evitar márgenes de v-container */
.center-container {
  position: relative;
  z-index: 10;
  width: 150%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
}

/* Tarjeta */
.glass {
  width: min(92vw, 520px);
  max-width: 520px;
  border-radius: 20px;
  background: rgba(255,255,255,0.96);
  backdrop-filter: blur(6px);
  padding: 0;
  overflow: visible;
  box-shadow: 0 10px 30px rgba(0,0,0,0.55);
  position: relative;
}

/* Espaciado del contenido */
.card-content {
  padding: 28px 28px;
}

/* Filas de control */
.controls-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 12px 0;
}

/* Botones */
.btn-pill {
  border-radius: 999px;
  font-weight: 600;
}
.btn-outline {
  background: rgba(255,255,255,0.6);
}

/* Cabecera */
.text-center h1 {
  margin: 0;
  line-height: 1;
}
.text-center .text-medium-emphasis {
  color: rgba(0,0,0,0.6);
  text-transform: none;
}

/* Pie fijo centrado */
.brand-footer {
  position: fixed;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  color: rgba(255,255,255,0.9);
  font-size: 12px;
  letter-spacing: .3px;
  display: inline-flex;
  align-items: center;
  z-index: 11;
}

/* Ajustes móviles */
@media (max-width: 420px) {
  .card-content { padding: 18px; }
  .brand-footer { font-size: 11px; bottom: 8px; }
  .glass { border-radius: 14px; }
}
</style>