<template>
  <header class="custom-header">
    <!-- Logo -->
    <div class="logo-badge">
      <span>Restoran</span>
    </div>

    <!-- Hamburger icon (only visible on mobile) -->
    <div class="hamburger" @click="toggleMenu">
      <i class="fas fa-bars"></i>
    </div>

    <!-- Navigation Menu -->
    <nav :class="['nav-links', { open: menuOpen }]">
      <router-link to="/" exact-active-class="active">Home</router-link>
      <router-link to="/menu" active-class="active">Menu</router-link>
      <a @click="logout">Logout</a>

      <!-- Cart -->
      <router-link to="/Add" class="cart-link">
        <i class="fas fa-cart-plus card-icon">
          <span class="cart-count">{{ products.length }}</span>
        </i>
      </router-link>

      <!-- Profile -->
      <div class="profile">
        <i class="fas fa-user-circle profile-icon"></i>
        <span class="username">{{ userName }}</span>
      </div>
    </nav>
  </header>
</template>

<script>
import axios from 'axios';
import { toast } from 'vue3-toastify';

export default {
  name: 'HeaderPage',
  data() {
    return {
      cartCount: 0,
      products: [],
      userName: '',
      menuOpen: false,
    };
  },
  mounted() {
    this.fetchProducts();
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.name) {
      this.userName = user.name;
    }
  },
  created() {
    this.loadCartCount();
    // Listen to cart update
    window.addEventListener('cart-updated', this.loadCartCount);
  },
  beforeUnmount() {
    window.removeEventListener('cart-updated', this.loadCartCount);
  },
  methods: {
    logout() {
      localStorage.clear();
      this.$router.push({ name: 'LoginPage' });
      toast.success('User Logout Successfully');
    },
    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    },
    loadCartCount() {
      const cart = JSON.parse(localStorage.getItem('cartItems')) || [];
      this.cartCount = cart.length;
    },
    async fetchProducts() {
      try {
        const response = await axios.get('http://localhost:3000/product');
        this.products = response.data;
      } catch (error) {
        console.error('Failed to fetch cart products:', error);
      }
    },
  },
};
</script>

<style>
.custom-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #0f0f0f;
  color: white;
  padding: 6px 40px;
  position: sticky;
  top: 0;
  z-index: 1000;
}

/* Logo */
.logo-badge {
  font-size: 22px;
  font-weight: bold;
  padding: 8px 14px;
  border-radius: 8px;
  color: #faae00;
  font-family: "Sevillana", cursive;
  font-style: italic;
}
.logo-badge span {
  margin-left: 6px;
  text-transform: uppercase;
}

/* Nav Links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
}
.nav-links a {
  color: white;
  font-weight: 500;
  font-size: 14px;
  text-decoration: none;
  position: relative;
  padding-bottom: 5px;
  transition: all 0.3s ease;
  font-family: "Roboto Condensed", sans-serif;
}
.nav-links a::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  height: 2px;
  width: 0%;
  background: #faae00;
  transition: width 0.3s;
}
.nav-links a:hover::after,
.nav-links a.active::after {
  width: 100%;
}
.nav-links a:hover,
.nav-links a.active {
  color: #faae00;
}

/* Cart */
.cart-link {
  position: relative;
  margin-left: 20px;
}
.card-icon {
  font-size: 23px;
  color: #faae00;
}
.cart-count {
  background: red;
  color: #fff;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 50%;
  position: absolute;
  top: -8px;
  right: -10px;
}

/* Profile */
.profile {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 20px;
  font-weight: 500;
  color: #fff;
}
.profile-icon {
  font-size: 22px;
  color: #ffc107;
}
.username {
  font-size: 16px;
  color: #fff;
}

/* Hamburger (mobile only) */
.hamburger {
  display: none;
  font-size: 1.5rem;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 768px) {
  .hamburger {
    display: block;
  }
  .nav-links {
    position: absolute;
    top: 60px;
    right: 0;
    background: #0f0f0f;
    flex-direction: column;
    align-items: flex-start;
    width: 220px;
    padding: 15px;
    display: none;
  }
  .nav-links.open {
    display: flex;
  }
  .nav-links a {
    padding: 10px 0;
    width: 100%;
  }
  .profile{
  display: flex
;
        align-items: center;
        gap: 8px;
        margin-left: 99px;
        font-weight: 500;
        color: #fff;
  }
  .cart-link{
    margin-left:0px
  }
  .cart-count {
  display: none;
}
}
</style>
