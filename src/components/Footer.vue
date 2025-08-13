<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <!-- Logo & Tagline -->
        <div class="footer-logo">
          <h2>RESTORAN</h2>
          <p>Serving taste & tradition with every meal.</p>
        </div>

        <!-- Quick Links -->
        <div class="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">About Us</a></li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div class="footer-contact">
          <h3>Contact Us</h3>
          <p>Email: support@restoran.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Address: Mumbai, India</p>
        </div>
      </div>

      <!-- Bottom Line -->
      <div class="footer-bottom">
        <p>© 2025 RESTORAN. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "FooterComponent",
};
</script>

<style scoped>
.footer {
  background-color: #000;
  color: #fff;
  padding: 40px 20px 20px;
}

.container {
  max-width: 1200px;
  margin: auto;
}

.footer-content {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 30px;
}

.footer-logo h2 {
  font-family: 'Sevillana', cursive;
  color: #FFA500;
  font-size: 28px;
}

.footer-logo p {
  margin-top: 8px;
  font-size: 14px;
  line-height: 1.4;
}

.footer-links,
.footer-contact {
  min-width: 200px;
}

.footer-links h3,
.footer-contact h3 {
  margin-bottom: 10px;
  color: #FFA500;
  font-size: 18px;
}

.footer-links ul {
  list-style: none;
  padding: 0;
}

.footer-links ul li {
  margin-bottom: 6px;
}

.footer-links ul li a {
  text-decoration: none;
  color: #fff;
  transition: color 0.3s;
  font-size: 14px;
}

.footer-links ul li a:hover {
  color: #FFA500;
}

.footer-contact p {
  font-size: 14px;
  margin: 4px 0;
}

.footer-bottom {
  text-align: center;
  border-top: 1px solid #333;
  padding-top: 15px;
  margin-top: 30px;
  font-size: 14px;
}

/* RESPONSIVE STYLES */
@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .footer-links,
  .footer-contact {
    margin-top: 15px;
  }
}

@media (max-width: 480px) {
  .footer {
    padding: 30px 15px 15px;
  }

  .footer-logo h2 {
    font-size: 24px;
  }

  .footer-links h3,
  .footer-contact h3 {
    font-size: 16px;
  }

  .footer-links ul li a,
  .footer-contact p {
    font-size: 13px;
  }
}
</style>
