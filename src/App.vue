<template>
  <router-view />
</template>

<script>
// import  SignUp  from './components/SignUp.vue';
export default {
  name: 'App',
//  components :{
//   SignUp
//  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  /* margin-top: 10px; */
}
body{
  padding: 0;
  margin: 0;
}
.sevillana-regular {
  font-family: "Sevillana", cursive;
  font-weight: 400;
  font-style: normal;
}

.d-flex{
  display: flex;
}
.justidfy-bet{
  justify-content: space-between;
}
.signUp-container{
    box-shadow: 5px 1px 1px -2px; 
    border: 2px solid #d89f9f;;
    border-radius: 6px;
   
    padding: 28px;
  
}
.resto-logo{
    width: 20%;
    border-radius: 95px;
  
    height: 116px;
}
.main{
    display: grid;
}
.inputs{
    margin-bottom: 5px;
    border-radius: 4px;
    border-radius: 1px solid gray;
    border: 2px solid #d89f9f;;
    padding: 8px;
    width: 50%;
    color: black;
}
.btn-save{
    width: 18%;
    padding: 11px;
    border-radius: 6px;
    border: none;
    background-color: black;
    color: white;
    font-size: 13px;
    font-weight: 400;
    font-family: sans-serif;
    cursor: pointer;

}
.d-flex {
display: flex;
}
.justify-center{
  justify-content: center !important;
}

.login-page {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #ff7e00, #fff1b8); /* orange to light yellow */
}

.login-card {
  background: rgba(255, 255, 255, 0.15);
  border-radius: 16px;
  padding: 40px;
  width: 320px;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  text-align: center;
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.login-title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
}

.login-input {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 8px;
  border: none;
  outline: none;
  font-size: 14px;
}

.remember-me {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  color: white;
  font-size: 14px;
  margin: 10px 0 20px;
}

.login-btn {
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

.login-btn:hover {
  background-color: #e05d00;
}

.signup-link {
  margin-top: 12px;
}

.signup-link a {
  color: white;
  text-decoration: underline;
}
</style>

