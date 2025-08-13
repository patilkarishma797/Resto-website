 <template>
  <div class="restoran-cart">
    <Header />

  <h2 class="section-title">
  🛒 Items in Your Cart
</h2>

<div v-if="products.length" class="cart-container">
  <div v-for="(row, rowIndex) in groupedProducts" :key="rowIndex" class="cart-row">
    <div v-for="item in row" :key="item.id" class="cart-card">
      <img :src="item.image" class="cart-img" alt="Food Image" />

      <div class="cart-details">
        <div class="cart-header">
          <h4 class="cart-title">{{ item.name }}
            <span v-if="item.quantity > 1">× {{ item.quantity }}</span>
          </h4>
          <h4 class="cart-price">₹{{ item.price }}</h4>
        </div>

        <p class="cart-description">{{ item.description }}</p>

        <!-- Optional: Uncomment if needed -->
        <!-- <button class="remove-btn" @click="removeProduct(item.id)">Remove</button> -->
      </div>
    </div>
  </div>
</div>

<div v-else class="no-items">
  <p>No products in cart.</p>
</div>

  </div>
  <Footer/>
</template>





 <script>  
import Header from './Header.vue';
import Footer from './Footer.vue';
import axios from 'axios';

export default {
  name: 'AddPage',
  components: {
    Header,
    Footer
  },
  data() {
    return {
      products: []
    };
  },
  computed: {
    groupedProducts() {
      const productMap = new Map();

      this.products.forEach(product => {
        if (productMap.has(product.name)) {
          productMap.get(product.name).quantity += 1;
        } else {
          productMap.set(product.name, { ...product, quantity: 1 });
        }
      });

      const grouped = Array.from(productMap.values());

      const rows = [];
      for (let i = 0; i < grouped.length; i += 2) {
        rows.push(grouped.slice(i, i + 2));
      }

      return rows;
    }
  },
  mounted() {
    this.loadFromLocalStorage();
    // Optional: If you still want backend fetch
    // this.fetchProducts();
  },
  methods: {
    async fetchProducts() {
      try {
        const response = await axios.get('http://localhost:3000/product');
        this.products = response.data;
        this.saveToLocalStorage(); // Keep storage updated
      } catch (error) {
        console.error('Failed to fetch cart products:', error);
      }
    },

    saveToLocalStorage() {
      localStorage.setItem('cart', JSON.stringify(this.products));
    },

    loadFromLocalStorage() {
      const stored = localStorage.getItem('cart');
      if (stored) {
        this.products = JSON.parse(stored);
      }
    },

    removeProduct(id) {
      this.products = this.products.filter(product => product.id !== id);
      this.saveToLocalStorage();
    }
  }
};
</script>


 <style scoped>

.line-divider {
  border-bottom: 1px solid #ddd;
  margin: 4px 0 8px;
  width: 100%;
}

.price {
  display: flex;
  justify-content: space-between;
  align-items: center; /* ✅ This aligns name and price properly */
  height: 72px;
  gap: 30px;
}
.menu-img {
  width: 150px;
  height: 120px;
  border-radius: 8px;
  object-fit: cover;
}

.menu-row {
  display: flex;
  gap: 45px;
  justify-content: center;
  flex-wrap: wrap; /* ✅ Helps with smaller screens */
}

.menu-card {
  display: flex;
  gap: 22px;
  align-items: flex-start; /* ✅ Makes image and info align from the top */
  width: 500px; /* ✅ Optional: force uniform width for layout consistency */
}

.menu-info {
  flex: 1;
  margin-top: 0; /* ✅ Removed negative margin */
}

.menu-img {
  width: 100%;
  max-width: 150px;
  border-radius: 8px;
  object-fit: cover;
}

.menu-name {
  font-size: 20px;
  font-family: auto;
  font-weight: 700;
  margin: 0; /* Clean vertical spacing */
}

.menu-price {
  font-size: 23px;
  color: orange;
  font-family: auto;
  margin: 0; /* Clean vertical spacing */
}

.remove-btn {
  margin-top: 10px;
  background-color: red;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
}
.cart-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 20px;
}

.cart-row {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 30px;
}

.cart-card {
  background-color: #fff;
  display: flex;
  gap: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 520px;
  padding: 16px;
  transition: transform 0.2s;
}

.cart-card:hover {
  transform: translateY(-5px);
}

.cart-img {
  width: 140px;
  height: 120px;
  object-fit: cover;
  border-radius: 10px;
}

.cart-details {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.cart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cart-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
  color: #333;
}

.cart-price {
  font-size: 20px;
  font-weight: bold;
  color: #f68b1e;
  margin: 0;
}

.cart-description {
  font-size: 14px;
  color: #555;
  margin-top: 8px;
}

.remove-btn {
  margin-top: 12px;
  background-color: #e74c3c;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  align-self: flex-start;
}

.section-title {
  text-align: center;
  font-size: 26px;
  font-weight: bold;
  margin-top: 20px;
  color: #222;
}

.no-items {
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #777;
}
/* Between 420px and 768px */
@media screen and (min-width: 420px) and (max-width: 768px) {
  body{
    overflow-x: hidden;
  }
  .section-title{
    margin-top: 45px;
  }
}

/* Between 325px and 419px */
@media screen and (min-width: 325px) and (max-width: 419px) {
   body{
    overflow-x: hidden;
  }
  .section-title{
    margin-top: 45px;
  }
}

/* Less than 325px */
@media screen and (max-width: 324px) {
   body{
    overflow-x: hidden;
  }
  .section-title{
    margin-top: 45px;
  }
}

</style>





