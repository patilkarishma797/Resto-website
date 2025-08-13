<template>
  <div class="homepage">
    <Header />

    <section class="hero-section">
      <div class="hero-content">
        <h1 class="hero-title">Enjoy Our<br />Delicious Meal</h1>
        <p class="hero-desc">
        Savor every bite with our freshly prepared dishes made from the finest ingredients. Experience the perfect blend of taste and tradition in every meal.
        </p>
        <button class="book-btn" @click="showModal=true">BOOK A TABLE</button>
      </div>
    <div class="hero-image">
  <img
    src="https://themewagon.github.io/restoran/img/hero.png"
    alt="Grill Platter"
    class="rotating-img"
  />
</div>

    </section>
  <section class="section">
  <VueFinalModal v-model="showModal" content-class="modal-content-wrapper">
    <div class="login-card">
          <button class="closebutton" @click="showModal = false">×</button>

      <h3 class="login-title">Book a Table</h3>
      <form @submit.prevent="submitBooking">
        <input class="login-input" v-model="booking.name" placeholder="Name" required />
        <input class="login-input" v-model="booking.email" placeholder="Email" required />
        <input class="login-input" v-model="booking.date" type="date" required />
        <input class="login-input" v-model="booking.time" type="time" required />
        <input class="login-input" v-model="booking.guests" type="number" min="1" placeholder="Guests" required />
        <button class="login-btn" type="submit" >Submit</button>
      </form>
    </div>
  </VueFinalModal>
</section>

 <section class="feature-section">
  <div class="feature-card highlight">
    <div class="icon-box">
      <i class="fas fa-user-tie icon"></i>
    </div>
    <h3>Master Chefs</h3>
    <p>Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam</p>
  </div>

  <div class="feature-card">
    <div class="icon-box orange icon">
      <i class="fas fa-utensils"></i>
    </div>
    <h3>Quality Food</h3>
    <p>Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam</p>
  </div>

  <div class="feature-card">
    <div class="icon-box orange icon">
      <i class="fas fa-cart-plus"></i>
    </div>
    <h3>Online Order</h3>
    <p>Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam</p>
  </div>

  <div class="feature-card">
    <div class="icon-box orange">
      <i class="fas fa-headset icon"></i>
    </div>
    <h3>24/7 Service</h3>
    <p>Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam</p>
  </div>
</section>



  



 <h5 class="menu-subtitle">
        <span class="line"></span>
        <span class="label">Food Menu</span>
        <span class="line"></span>
      </h5>
      <h2 class="menu-title" >🍽️ Most Popular Items</h2>

    <!-- <h1 class="title">🍽️ Explore Delicious Food</h1> -->

    <transition name="fade">
      <div v-if="restarant.length" class="card-container">
        <div
          class="food-card"
          v-for="item in restarant"
          :key="item.id"
        >
          <img
            :src="item.image || 'https://via.placeholder.com/300x200?text=Food+Image'"
            class="food-image"
            alt="Food Image"
          />

          <div class="card-content">
            <h2>{{ item.name }}</h2>
            <p class="desc">{{ item.description || 'Tasty and freshly made for you!' }}</p>

            <div class="info-row">
              <span class="price">₹{{ item.price }}</span>
              <span class="rating" @click="increaseRating(item)">⭐ {{ item.rating || '4.5' }}</span>
            </div>

            <button class="add-btn" @click="addToCart(item)">Add to Cart</button>
          </div>
        </div>
      </div>
    </transition>
  </div>
  <Footer/>
</template>

<script>
import Header from './Header.vue'
import { VueFinalModal } from 'vue-final-modal'
import { toast } from 'vue3-toastify'
import Footer from './Footer.vue'

export default {
  name: 'HomePage',
  components: {
    Header,
    Footer,
    VueFinalModal
  },
  
  data() {
    return {
      restarant: [],
      showModal: false,
      booking: {
        name: '',
        email: '',
        date: '',
        time: '',
        guests: 1
      }
    }
  },

  methods: {
    increaseRating(item) {
      if (item.rating < 5) {
        item.rating = Math.round((item.rating + 0.1) * 10) / 10;
        localStorage.setItem('restaurantData', JSON.stringify(this.restarant)); // Save updated rating
      }
    },

    submitBooking() {
      // Get existing bookings or create empty array
      let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
      bookings.push(this.booking);

      // Save back to localStorage
      localStorage.setItem('bookings', JSON.stringify(bookings));

      toast.success('User Table Booking Confirmed!');
      
      this.showModal = false;
      this.booking = { name: '', email: '', date: '', time: '', guests: 1 };
    },

    addToCart(item) {
      const user = localStorage.getItem('user');

      if (!user) {
        localStorage.setItem('pendingCartItem', JSON.stringify(item));
        this.$router.push({ name: 'SignUp' });
        return;
      }

      let cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push(item);
      localStorage.setItem('cart', JSON.stringify(cart));

      toast.success('Product Added Successfully in Cart');
      setTimeout(() => {
        this.$router.push({ name: 'AddPage' });
      }, 1500);
    }
  },

mounted() {
  // If a pending cart item exists after login
  const user = localStorage.getItem('user');
  const pendingItem = localStorage.getItem('pendingCartItem');

  if (user && pendingItem) {
    const item = JSON.parse(pendingItem);
    this.addToCart(item);
    localStorage.removeItem('pendingCartItem');
  }

  // Load restaurant data from localStorage or use static data
  const storedData = localStorage.getItem('restaurantData');
  if (storedData) {
    this.restarant = JSON.parse(storedData);
  } else {
    // 6 static items
   this.restarant = [
  { 
    id: 1, 
    name: 'Paneer Butter Masala', 
    description: 'Rich & creamy curry.', 
    price: 250, 
    rating: 4.5, 
    image: require('@/assets/Paneer.jpeg') 
  },
  { 
    id: 2, 
    name: 'Veg Biryani', 
    description: 'Spicy and aromatic.', 
    price: 200, 
    rating: 4.3, 
    image: require('@/assets/vegbiryani.jpeg') 
  },
  { 
    id: 3, 
    name: 'Margherita Pizza', 
    description: 'Classic Italian with fresh mozzarella.', 
    price: 350, 
    rating: 4.6, 
    image: require('@/assets/pizaa.jpeg') 
  },
  { 
    id: 4, 
    name: 'Masala Dosa', 
    description: 'South Indian crispy dosa with potato filling.', 
    price: 180, 
    rating: 4.4, 
    image: require('@/assets/dosa.jpeg') 
  },
  { 
    id: 5, 
    name: 'Chole Bhature', 
    description: 'North Indian spicy chickpeas with fried bread.', 
    price: 150, 
    rating: 4.2, 
    image: require('@/assets/bature.jpeg') 
  },
  { 
    id: 6, 
    name: 'Gulab Jamun', 
    description: 'Sweet dessert soaked in sugar syrup.', 
    price: 120, 
    rating: 4.8, 
    image: require('@/assets/jamun.jpeg') 
  }
];



    localStorage.setItem('restaurantData', JSON.stringify(this.restarant));
  }
}


}
</script>

<style scoped>
/* Center the modal content */
/* .login-card {
  background: #fff;
  border-radius: 10px;
  padding: 30px;
  max-width: 400px;
  width: 100%;
  position: relative;
  box-shadow: 0 0 15px rgba(0, 0, 0, 0.2);
} */
 @media screen and (max-width: 425px) {
  .homepage{
    max-width: 100%;
  flex-wrap: wrap;
  overflow-x: hidden;

  }
  body{
    overflow-x: hidden;
  }
   ::v-deep .feature-section{
    flex-direction: column;
    justify-content: center;
    display: flex
;
    flex-wrap: nowrap;
   margin-left: 29px;
  }


 

  .hero-image {
    order: 1;
    text-align: center;
    margin-bottom: 20px;
  }

  .hero-image img {
    max-width: 250px;
    width: 100%;
  }

  .hero-title {
    font-size: 32px;
    text-align: center;
  }

  .hero-desc {
    font-size: 14px;
    text-align: center;
    max-width: 100%;
  }
 .hero-section{
  flex-direction:  column-reverse;
 }
  .book-btn {
    float: none;
    margin: 0 auto;
  }
 }
   @media screen and (max-width: 768px) {
  .homepage{
    max-width: 100%;
  flex-wrap: wrap;
  overflow-x: hidden;

  }
  body{
    overflow-x: hidden;
  }
   ::v-deep .feature-section{
    flex-direction: column;
    justify-content: center;
    display: flex
;
    flex-wrap: nowrap;
    margin-left: 39px;
  }
 .hero-section{
  flex-direction:  column-reverse;
 }
  .hero-image {
    order: 1;
    text-align: center;
    margin-bottom: 20px;
  }

  .hero-image img {
    max-width: 250px;
    width: 100%;
  }

  .hero-title {
    font-size: 32px;
    text-align: center;
  }

  .hero-desc {
    font-size: 14px;
    text-align: center;
    max-width: 100%;
  }

  .book-btn {
    float: none;
    margin: 0 auto;
  }
 }
  @media screen and (max-width: 375px) {
  .homepage{
    max-width: 100%;
  flex-wrap: wrap;
  overflow-x: hidden;

  }
  body{
    overflow-x: hidden;
  }
  ::v-deep .feature-section{
    flex-direction: column;
    justify-content: center;
    display: flex
;
    flex-wrap: nowrap;
    /* margin-left: 39px; */
  }
 .hero-section{
  flex-direction:  column-reverse;
 }
  .hero-image {
    order: 1;
    text-align: center;
    margin-bottom: 20px;
  }

  .hero-image img {
    max-width: 250px;
    width: 100%;
  }

  .hero-title {
    font-size: 32px;
    text-align: center;
  }

  .hero-desc {
    font-size: 14px;
    text-align: center;
    max-width: 100%;
  }

  .book-btn {
    float: none;
    margin: 0 auto;
  }
 }

.modal-content-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
.closebutton {
  position: absolute;
  top: 10px;
  right: 15px;
  border: none;
  background: transparent;
  font-size: 24px;
  cursor: pointer;
  color: #333;
}

/* Optional: blur background when modal is open */
.vue-final-modal-overlay {
  backdrop-filter: blur(4px);
}

.container {
  padding: 20px;
}
input, button {
  display: block;
  margin: 10px 0;
  padding: 8px;
  width: 100%;
  max-width: 300px;
}
.menu-subtitle {
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'Cursive', sans-serif;
  color: #ff9f0d;
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 10px;
}

.menu-subtitle .line {
  width: 40px;
  height: 2px;
  background: #ff9f0d;
  margin: 0 1px;
}

.menu-subtitle .label {
  color: #faae00;
    padding: 1px 8px;
    border-radius: 4px;
    font-family: cursive;
}

.menu-title {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 30px;
  color: #222;
}

.menu-tabs {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
}

.menu-tab {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  font-size: 16px;
  color: #555;
  border-bottom: 2px solid transparent;
  padding-bottom: 8px;
  transition: all 0.3s ease;
}

.menu-tab.active {
  color: #ff9f0d;
  border-bottom: 2px solid #ff9f0d;
}

.menu-tab i {
  font-size: 20px;
}
.feature-section {
  display: flex;
  justify-content: center;
  gap: 24px;
  padding: 40px 5%;
  /* flex-wrap: wrap; */
}

.feature-card {
  background: #fff;
  padding: 24px;
  border-radius: 9px;
  width: 240px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  text-align: center;
  box-shadow: rgba(0, 0, 0, 0.08) 0px 0px 45px;
    transition: 0.5s;
    height: 230px;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-card.highlight {
  background: #fea116;
  color: white;
}

.feature-card .icon {
  font-size: 50px;
  margin-bottom: 12px;
  color: #fea116;
}

.feature-card.highlight .icon {
  color: white;
}

.feature-card h3 {
  margin: 10px 0;
    font-size: 22px;
    font-family: auto;
}

.feature-card p {
  font-size: 14px;
  color: #555;
  margin: 0;
}

.feature-card.highlight p,
.feature-card.highlight h3 {
  color: white;
}

.homepage {
  font-family: 'Segoe UI', sans-serif;
  background: #fdfdfd;
}
.rotating-img {
  width: 300px;
  height: auto;
  animation: spin 10s linear infinite;
}

/* Keyframe to rotate the image around its center */
@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}


/* Circular motion animation */
@keyframes rotateAround {
  0% {
    transform: rotate(0deg) translateX(100px) rotate(0deg);
  }
  100% {
    transform: rotate(360deg) translateX(100px) rotate(-360deg);
  }
}

/* === Hero Section === */
.hero-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0f172b;
  color: white;
  padding: 60px 5%;
  flex-wrap: wrap;
}

.hero-content {
  flex: 1;
  min-width: 300px;
}

.hero-title {
font-size: 56px;
    font-weight: bold;
    margin-bottom: 20px;
    line-height: 1.2;
    font-family: cursive;
    text-align: justify;
}

.hero-desc {
  font-size: 16px;
  color: #ccc;
  margin-bottom: 24px;
  max-width: 500px;
  text-align: justify;
}

.book-btn {
  padding: 12px 24px;
  background-color: #fea116;
  color: #fff;
  font-size: 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.3s ease;
  float: left;
}

.book-btn:hover {
  background-color: #e6950d;
}

.hero-image {
  flex: 1;
  /* text-align: right; */
  min-width: 300px;
}

.hero-image img {
     max-width: 400px;
    height: auto;
    width: 100%;

}

/* === Cards === */
.title {
  text-align: center;
  margin: 40px 0 30px;
  font-size: 32px;
  color: #333;
}

.card-container {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  justify-content: center;
}

.food-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  width: 280px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.food-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.15);
}

.food-image {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.card-content {
  padding: 16px;
}

.card-content h2 {
  font-size: 20px;
  margin: 0 0 8px;
}

.desc {
  font-size: 14px;
  color: #555;
  margin-bottom: 12px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-weight: 600;
}

.price {
  color: #27ae60;
}

.rating {
  color: #f39c12;
  cursor: pointer;
}

.add-btn {
  width: 100%;
  background: #fea116;
  color: white;
  border: none;
  padding: 10px;
  font-size: 15px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.add-btn:hover {
  background: #e74c3c;
}

/* Fade transition */
.fade-enter-active,
.fade-leave-active {
  transition: all 0.5s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
