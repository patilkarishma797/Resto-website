<template>
  <div class="login-page">
    <div class="login-card">
      <!-- <img class="resto-logo" src="../../src/assets/resto-logo.png" alt=""> -->
      <h1 class="login-title">Sign Up</h1>
     
        <div class="">
          <input type="text" v-model="name" placeholder="Enter Name" class="login-input">
          <input type="text" v-model="email" placeholder="Enter Email" class="login-input">
          <input type="password" v-model="password" placeholder="Enter Password" class="login-input">
        </div>
        <div class="w-50">
          <button v-on:click="signUp" class="login-btn">Save</button>
          <p>
            <router-link to="/login"> Login </router-link>
          </p>
        </div>
     
    </div>
  </div>
</template>

 <script>
import axios from 'axios';
import { toast } from 'vue3-toastify';

export default {
  name: 'SignUp',
  data() {
    return {
      name: '',
      email: '',
      password: ''
    }
  },

  methods: {
    async signUp() {
      const name = this.name.trim();
      const email = this.email.trim();
      const password = this.password.trim();

      if (!name || !email || !password) {
        toast.error('Name, Email, and Password are required!');
        return;
      }

      const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
      if (!gmailRegex.test(email)) {
        toast.error('Email must be a valid Gmail address (e.g., user@gmail.com)');
        return;
      }

      try {
        const response = await axios.post('http://localhost:3000/users', {
          name,
          email,
          password
        });

        if (response.status === 201 || response.status === 200) {
          localStorage.setItem('user', JSON.stringify(response.data));
          toast.success('User Sign Up Successfully');
          setTimeout(() => {
            this.$router.push({ name: 'HomePage' });
          }, 1500);
        }
      } catch (error) {
        console.warn('Backend not reachable, saving user locally...', error);

        // Fallback: Store in localStorage if backend is down
        const localUser = { id: Date.now(), name, email, password };
        localStorage.setItem('user', JSON.stringify(localUser));

        toast.success('User saved locally (offline mode)');
        setTimeout(() => {
          this.$router.push({ name: 'HomePage' });
        }, 1500);
      }
    }
  },

  mounted() {
    const user = localStorage.getItem('user');
    if (user) {
      this.$router.push({ name: 'HomePage' });
    }
  }
}
</script>


