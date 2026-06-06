<template>
  <div class="flex items-center justify-center min-h-screen bg-">
    <div class="bg-white p-6 rounded-lg shadow-lg w-[400px] ">
      <h2 class="text-2xl font-bold text-center mb-4">Login</h2>
      <div v-if="errorMessage" class="text-red-500 text-sm text-center mb-3">
        {{ errorMessage }}
      </div>
      <form @submit.prevent="login">
        <div class="mb-4">
          <label class="block text-gray-700">Email</label>
          <input v-model="email" placeholder="Enter Email" type="email" class="w-full p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300" required>
        </div>
        <div class="mb-4 relative">
          <label  class="block text-gray-700">Password</label>
          <input 

          placeholder="Enter Password"
            v-model="store_password" 
            :type="showPassword ? 'text' : 'password'" 
            class="w-full p-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-300 pr-10" 
            required
          >
          <button 
            type="button" 
            class="absolute inset-y-0 right-0 px-3 flex mt-5 items-center text-gray-500 hover:text-gray-700"
            @click="togglePasswordVisibility"
          >
            <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
          </button>
        </div>
        <button type="submit" class="w-full bg-black p-2 text-white font-bold rounded-lg duration-200 transition hover:bg-gray-800">
          Login
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const email = ref("");
const store_password = ref("");
const errorMessage = ref("");
const showPassword = ref(false); // Toggle password visibility
const router = useRouter();

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};

const login = async () => {
  errorMessage.value = "";
  try {
    const response = await axios.post("http://localhost/customer_api/login.php", {
      email: email.value,
      store_password: store_password.value,
    });

    if (response.data.user) {
      // Store user details in localStorage
      localStorage.setItem("user", JSON.stringify(response.data.user));
      if (response.data.user.role === "admin") {
        router.push("/home"); // Redirect to /home after login
      } else {
        router.push("/order");
      }
    } else {
      errorMessage.value = response.data.error || "Invalid email or password.";
    }
  } catch (error) {
    errorMessage.value = "Failed to connect to the server.";
  }
};
</script>