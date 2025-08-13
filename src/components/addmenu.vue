<template>
  <div>
    <Header />

    <div class="add-menu-form">
      <h2>Add New Menu Item</h2>
      <form @submit.prevent="submitForm">
        <input type="text" v-model="product.name" placeholder="Product Name" required />
        <input type="number" v-model="product.price" placeholder="Price" required />
        <textarea v-model="product.description" placeholder="Description" required></textarea>
        <input type="number" v-model="product.rating" placeholder="Rating (1 to 5)" min="1" max="5" required />

        <input type="file" @change="handleImageUpload" accept="image/*" />

        <button type="submit">Add Product</button>
      </form>
    </div>
    <Footer />
  </div>
</template>

<script>
import Header from './Header.vue';
import Footer from './Footer.vue';
import { toast } from 'vue3-toastify';

export default {
  name: 'AddMenu',
  components: {
    Header,
    Footer,
  },
  data() {
    return {
      product: {
        name: '',
        price: '',
        description: '',
        rating: '',
        image: '', // base64 string
      },
    };
  },
  methods: {
    handleImageUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = () => {
        this.product.image = reader.result; // store image as base64
      };
      reader.readAsDataURL(file);
    },

    submitForm() {
      try {
        // Get existing data from localStorage
        let menuItems = JSON.parse(localStorage.getItem('restaurantData')) || [];

        // Give each product a unique id
        const newItem = { 
          ...this.product, 
          id: Date.now() 
        };

        // Add new product
        menuItems.push(newItem);

        // Save back to localStorage
        localStorage.setItem('restaurantData', JSON.stringify(menuItems));

        toast.success('Product added successfully!');

        // Reset form
        this.product = { name: '', price: '', description: '', rating: '', image: '' };
      } catch (error) {
        console.error('Error adding product:', error);
        toast.error('Failed to add product.');
      }
    },
  }
};
</script>

<style scoped>
.add-menu-form {
  max-width: 500px;
  margin: 30px auto;
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 0 12px rgba(0, 0, 0, 0.1);
}
.add-menu-form h2 {
  margin-bottom: 20px;
  font-size: 24px;
  text-align: center;
}
.add-menu-form input,
.add-menu-form textarea,
.add-menu-form button {
  width: 100%;
  margin: 10px 0;
  padding: 12px;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 14px;
}
.add-menu-form button {
  background-color: #ff6b00;
  color: white;
  font-weight: bold;
  cursor: pointer;
  border: none;
}
@media screen and (min-width: 420px) and (max-width: 768px) {
  body {
    overflow-x: hidden;
  }
}
@media screen and (min-width: 325px) and (max-width: 419px) {
  body {
    overflow-x: hidden;
  }
}
@media screen and (max-width: 324px) {
  body {
    overflow-x: hidden;
  }
}
</style>
