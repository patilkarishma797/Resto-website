<template>
  <div class="d-flex justify-center">
    <div class="signUp-container w-50">
      <img class="resto-logo" src="../../src/assets/resto-logo.png" alt="">
      <h1>Sign Up</h1>
      <div class="main">
        <div class="fields w-50">
          <input type="text" v-model="name" placeholder="Enter Name" class="inputs">
          <input type="text" v-model="email" placeholder="Enter Email" class="inputs">
          <input type="password" v-model="password" placeholder="Enter Password" class="inputs">
        </div>
        <div class="w-50">
          <button v-on:click="signUp" class="btn-save">Save</button>
          <p>
            <router-link to="/login"> Login </router-link>
          </p>
        </div>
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

<style scoped>
body {
  margin: 0;
  padding: 0;
}

/* Orange to light yellow background */
.d-flex {
  height: 100vh;
  background: linear-gradient(135deg, #ff7e00, #fff1b8);
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Glassmorphism effect */
.signUp-container {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 40px 30px;
  width: 380px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.25);
  text-align: center;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Logo styling (optional) */
.resto-logo {
  width: 80px;
  margin-bottom: 10px;
}

/* Input fields */
.inputs {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 8px;
  border: none;
  outline: none;
  font-size: 14px;
}

/* Save button */
.btn-save {
  background-color: #ff6b00;
  color: white;
  border: none;
  padding: 12px 20px;
  width: 100%;
  font-weight: bold;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.3s ease;
}

.btn-save:hover {
  background-color: #e65c00;
}

/* Link */
a {
  color: white;
  text-decoration: underline;
  font-weight: 500;
}
</style>
