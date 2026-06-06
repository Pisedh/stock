<template>
  <main class="ml-48">
    <div class="sticky top-0 z-50 bg-white shadow-md">
    <div class="container mx-auto px-4 py-3 flex items-center justify-between">
      <!-- Search Bar -->
      <div class="relative flex-grow max-w-md">
        <input
          type="text"
          placeholder="Search..."
          class="w-full border rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
      </div>


      <div class="flex items-center space-x-6">
     
        <!-- <div class="relative">
          <button @click="showNotifications = !showNotifications">
            <i class="fas fa-bell text-2xl text-gray-700 hover:text-gray-900"></i>
            <span
              v-if="hasNotifications"
              class="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full"
            ></span>
          </button>
          <div
            v-if="showNotifications"
            class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg"
          >
            <p class="p-2">No new notifications.</p>
          </div>
        </div> -->

        <!-- Profile Dropdown
        <div class="relative">
          <button @click="showProfileDropdown = !showProfileDropdown">
            <div class="flex items-center space-x-2">
              <span class="text-gray-700">Welcome back, {{ username }}!</span>
            </div>
          </button>
          <div
            v-if="showProfileDropdown"
            class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg"
          >
            <a href="#" class="block px-4 py-2 text-gray-800 hover:bg-gray-100">Profile</a>
            <a href="/setting" class="block px-4 py-2 text-gray-800 hover:bg-gray-100">Settings</a>
            <a href="#" class="block px-4 py-2 text-gray-800 hover:bg-gray-100">Logout</a>
          </div>
        </div> -->
      </div>
    </div>
  </div>

    <div class="container mx-auto p-6">
      <!-- Add Customer Button (Admin Only) -->
      <button
        v-if="user?.role === 'admin'"
        @click="openAddCustomerModal"
        class="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition duration-300 mb-6"
      >
        <span class="text-xl">+</span> បន្ថែ​មអតិថិជន
      </button>

      <!-- Customer Table -->
      <div class="overflow-x-auto bg-white rounded-lg shadow">
        <table class="min-w-full">
          <thead class="bg-gray-100">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ល.រ</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ឈ្មោះ</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">នាមខ្លួន</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">តួរនាទី</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ហាងសាខា</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Password</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="customer in customers" :key="customer.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ customer.id }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ customer.name }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ customer.username }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ customer.email }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ customer.role }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ customer.store }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{{ customer.store_password }}
                
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <!-- Edit Button (Admin Only) -->
                <button
                  v-if="user?.role === 'admin'"
                  @click="editCustomer(customer)"
                  class="text-blue-600 hover:text-blue-800 p-2 rounded-md transition"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <!-- Delete Button (Admin Only) -->
                <button
                  v-if="user?.role === 'admin'"
                  @click="deleteCustomer(customer.id)"
                  class="text-red-600 hover:text-red-800 p-2 rounded-md transition"
                >
                  <i class="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Add Customer Modal -->
      <div v-if="isModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
        <div class="bg-white rounded-lg p-6 w-1/3">
          <h2 class="text-xl font-bold mb-4">{{ isEditing ? 'Edit Customer' : 'Add Customer' }}</h2>
          <form @submit.prevent="saveCustomer">
            <div class="space-y-4">
              <input
                v-model="form.name"
                type="text"
                placeholder="Name"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                v-model="form.username"
                type="text"
                placeholder="Username"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <input
                v-model="form.email"
                type="email"
                placeholder="Email"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <!-- Role Dropdown -->
              <select
                v-model="form.role"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="admin">Admin</option>
                <option value="user">User</option>
              </select>
              <input
                v-model="form.store"
                type="text"
                placeholder="Store"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
              <div class="relative">
              <input
                v-model="form.store_password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="Store Password"
                class="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 pr-10"
                required
              />
              <button
                type="button"
                class="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500 hover:text-gray-700"
                @click="togglePasswordVisibility"
              >
                <i :class="showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'"></i>
              </button>
            </div>
            </div>

            <div class="mt-6 flex justify-end space-x-4">
              <button
                type="button"
                @click="closeModal"
                class="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition duration-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition duration-300"
              >
                {{ isEditing ? 'Update' : 'Save' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  data() {
    return {
      user: JSON.parse(localStorage.getItem('user')),
      username: '', // Initialize username as empty
    showNotifications: false,
    showProfileDropdown: false,
    hasNotifications: false,
      customers: [],
      isModalOpen: false,
      isEditing: false,
      showPassword: false,
      form: {
        id: null,
        name: '',
        username: '',
        email: '',
        role: '',
        store: '',
        store_password: '',
      },
    };
  },
  methods: {
    async fetchCustomers() {
      const response = await fetch("http://localhost/customer_api/api.php");
      this.customers = await response.json();
    },
    async saveCustomer() {
      const method = this.isEditing ? "PUT" : "POST";
      await fetch("http://localhost/customer_api/api.php", {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(this.form),
      });
      this.fetchCustomers();
      this.closeModal();
    },
    async deleteCustomer(id) {
      await fetch("http://localhost/customer_api/api.php", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      this.fetchCustomers();
    },
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
    fetchUsername() {
      // Replace `1` with the actual user ID (e.g., from session or login)
      const user_id = '1'; // Example user ID
      fetch(`http://localhost/customer_api/api.php?user_id=${user_id}`)
        .then(response => response.json())
        .then(data => {
          if (data.username) {
            this.username = data.username; // Set the username
          } else {
            console.error("Username not found");
          }
        })
        .catch(error => {
          console.error("Error fetching username:", error);
        });
    },
    openAddCustomerModal() {
      this.isModalOpen = true;
      this.isEditing = false;
      this.resetForm();
    },
    editCustomer(customer) {
      this.isModalOpen = true;
      this.isEditing = true;
      this.form = { ...customer };
    },
    closeModal() {
      this.isModalOpen = false;
      this.resetForm();
    },
    resetForm() {
      this.form = { id: null, name: '', username: '', email: '', role: '', store: '', store_password: '' };
    },
  },
  mounted() {
    this.fetchCustomers();
    this.fetchUsername();
  },
};
</script>

<style scoped>
/* Add custom styles if needed */
</style>