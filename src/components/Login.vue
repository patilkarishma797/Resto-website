<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="login-title">MEMBER LOGIN</h1>
      <input type="text" v-model="email" placeholder="Username" class="login-input" />
      <input type="password" v-model="password" placeholder="Password" class="login-input" />
      <div class="remember-me">
        <input type="checkbox" id="remember" />
        <label for="remember">Remember Me</label>
      </div>
      <button @click="login" class="login-btn">SEND</button>
      <p class="signup-link">
        <router-link to="/sign-up">Sign Up</router-link>
      </p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import { toast } from 'vue3-toastify';

export default {
  name: 'LoginPage',
  data() {
    return {
      email: '',
      password: '',
      rememberMe: false
    };
  },

  methods: {
    async login() {
      const email = this.email.trim();
      const password = this.password.trim();

      if (!email || !password) {
        toast.error('Email and Password are required!');
        return;
      }

      try {
        // Try backend first
        const response = await axios.get(
          `http://localhost:3000/users?email=${email}&password=${password}`
        );

        if (response.status === 200 && response.data.length > 0) {
          const userData = response.data[0];

          // Save in localStorage or sessionStorage based on rememberMe
          if (this.rememberMe) {
            localStorage.setItem('user', JSON.stringify(userData));
          } else {
            sessionStorage.setItem('user', JSON.stringify(userData));
          }

          toast.success('User Login Successfully');
          setTimeout(() => {
            this.$router.push({ name: 'HomePage' });
          }, 1500);
        } else {
          toast.error('Invalid email or password');
        }
      } catch (err) {
        console.warn('Backend unreachable, checking localStorage for offline login...');

        // Try to find user in localStorage (offline mode)
        const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
        if (storedUser.email === email && storedUser.password === password) {
          toast.success('Logged in (offline mode)');
          setTimeout(() => {
            this.$router.push({ name: 'HomePage' });
          }, 1500);
        } else {
          toast.error('Invalid credentials or no offline account found');
        }
      }
    }
  },

  mounted() {
    const user = localStorage.getItem('user') || sessionStorage.getItem('user');
    if (user) {
      this.$router.push({ name: 'HomePage' });
    }
  }
};
</script>
