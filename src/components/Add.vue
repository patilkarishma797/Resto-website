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
