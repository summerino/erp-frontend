<template>
  <section class="laras-login">
    <h1 class="laras-login__title">Masuk</h1>
    <p class="laras-login__sub">Gunakan akun perusahaan Anda untuk membuka Laras.</p>

    <v-form ref="form" v-model="isFormValid" lazy-validation @submit.prevent="submit">
      <v-alert
        v-if="errorProvider"
        dense
        dismissible
        tile
        text
        color="error"
        close-icon="mdi-close"
        type="error"
        class="text-body-2"
      >{{ errorProviderMessages }}</v-alert>

      <v-text-field
        v-model="username"
        :rules="[rules.required]"
        :validate-on-blur="false"
        :error="error"
        label="Nama pengguna"
        name="username"
        autocomplete="username"
        outlined
        @change="resetErrors"
      ></v-text-field>

      <v-text-field
        v-model="password"
        :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
        :rules="[rules.required]"
        :type="showPassword ? 'text' : 'password'"
        :error="error"
        :error-messages="errorMessages"
        label="Kata sandi"
        name="password"
        autocomplete="current-password"
        outlined
        @change="resetErrors"
        @click:append="showPassword = !showPassword"
      ></v-text-field>

      <v-btn
        :loading="isLoading"
        :disabled="isLoading"
        type="submit"
        block
        x-large
        depressed
        tile
        color="primary"
      >Masuk</v-btn>
    </v-form>
  </section>
</template>

<script>
export default {
  data() {
    return {
      // sign in buttons
      isLoading: false,

      // form
      isFormValid: true,
      username: '',
      password: '',

      // form error
      error: false,
      errorMessages: '',

      errorProvider: false,
      errorProviderMessages: '',

      // show password field
      showPassword: false,

      // input rules
      rules: {
        required: (value) => (value && Boolean(value)) || 'Wajib diisi'
      }
    }
  },
  methods: {
    submit() {
      if (this.$refs.form.validate()) {
        this.isLoading = true
        this.signIn(this.username, this.password)
      }
    },
    signIn(username, password) {
      this.$store.dispatch('auth/login', { username, password })
        .then(() => { 
          this.isLoading = false
        })
        .catch(error => {
          this.isLoading = false
          this.errorProvider = true
          this.errorProviderMessages = error.message || 'Terjadi kesalahan. Coba lagi.'
        })
    },
    resetErrors() {
      this.error = false
      this.errorMessages = ''

      this.errorProvider = false
      this.errorProviderMessages = ''
    }
  }
}
</script>

<style scoped>
.laras-login {
  padding: 32px;
  background: #fff;
  border-top: 4px solid #0E4D3A;
}

.laras-login__title {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.2;
  color: #15201B;
}

.laras-login__sub {
  margin: 6px 0 24px !important;
  font-size: 13px;
  color: #4A5A52;
}

@media (max-width: 599px) {
  .laras-login {
    padding: 24px 20px;
  }
}
</style>
