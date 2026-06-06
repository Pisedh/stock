<template>
  <main class="ml-48">
    <!-- Alert Component -->
    <div v-if="alert.show" class="fixed top-20 right-4 z-50">
      <div class="bg-white p-4 rounded-lg shadow-lg w-64">
        <p class="text-sm font-medium">{{ alert.message }}</p>
        <div class="absolute bottom-0 left-0 h-1 bg-blue-500" :style="{ width: alert.progress + '%' }"></div>
      </div>
    </div>

    <!-- Search Bar and Add Product Button -->
    <div class="sticky top-0 z-50 bg-white shadow-md">
      <div class="container mx-auto px-4 py-3 flex items-center justify-between">
        <div class="relative flex-grow max-w-md">
          <input
            type="text"
            placeholder="ស្វែងរកមមុខទំនិញ..."
            v-model="searchQuery"
            @input="handleSearch"
            class="w-full border rounded-md py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500"></i>
        </div>
      </div>
    </div>

    <!-- Add Product Button -->
    <button v-if="user?.role === 'admin'" @click="openAddProductModal" class="bg-black mt-4 ml-4 text-white px-4 py-2 rounded-md mb-6">
      <span class="text-x">+</span> បន្ថែ​មផលិតផល
    </button>

    <!-- Product List -->
    <div class="grid grid-cols-5 gap-6">
      <div v-for="product in filteredProducts" :key="product.id" class="bg-white rounded-lg p-4 shadow-md">
        <img :src="product.image" alt="Product Image" class="w-full h-48 object-cover mb-4">
        <h3 class="font-semibold text-lg">{{ product.name }}</h3>
        <p class="text-sm text-gray-500">{{ product.description }}</p>
        <p class="font-bold text-blue-500">{{ product.price }}$</p>
        <p class="text-red-500">Discount: {{ product.discount }}%</p>
        <select v-model="product.stock" @change="updateStock(product)" class="mt-2 p-1 border rounded">
          <option value="in_stock">ក្នុងស្តុក</option>
          <option value="out_of_stock">អស់ស្តុក</option>
        </select>
        <div class="mt-4 flex space-x-2">
          <button v-if="user?.role === 'admin'" @click="editProduct(product)" class="bg-blue-500 text-white px-4 py-2 rounded-md">កែប្រែ</button>
          <button v-if="user?.role === 'admin'" @click="deleteProduct(product.id)" class="bg-red-500 text-white px-4 py-2 rounded-md">លុប</button>
          <button @click="orderProduct(product)" class="bg-green-500 text-white px-4 py-2 rounded-md">កម្មង់</button>
        </div>
      </div>
    </div>

    <!-- Add/Edit Product Modal -->
    <div v-if="isModalOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white rounded-lg p-6 w-1/3">
        <h2 class="text-xl font-bold text-center mb-4">{{ isEditing ? 'Edit Product' : 'បញ្ចូលមុខទំនិញ' }}</h2>
        <form @submit.prevent="saveProduct">
          <div class="space-y-4">
            <input v-model="form.name" type="text" placeholder="ឈ្មោះទំនិញ" class="w-full px-4 py-2  border rounded-md" required />
            <input v-model="form.description" type="text" placeholder="ពណ៌នាអំពីទំនិញ" class="w-full px-4 py-2 border rounded-md"  />
            <input v-model="form.price" type="number" step="0.01" placeholder="តម្លៃ" class="w-full px-4 py-2 border rounded-md" required />
            <input v-model="form.discount" type="number" step="0.01" placeholder="បញ្ចុះតម្លៃ" class="w-full px-4 py-2 border rounded-md"  />
            <select v-model="form.stock" class="w-full px-4 py-2 border rounded-md bg-transparent" required>
              <option value="in_stock">ក្នុងស្តុក</option>
              <option value="out_of_stock">អស់ស្តុក</option>
            </select>
            <input type="file" @change="handleFileChange" class="w-full px-4 py-2 border rounded-md" />
            <p v-if="isEditing && !newImage" class="text-sm text-gray-500">Current image: {{ form.image }}</p>
          </div>
          <div class="mt-6 flex justify-end space-x-4">
            <button type="button" @click="closeModal" class="bg-gray-500 text-white px-4 py-2 rounded-md">Cancel</button>
            <button type="submit" class="bg-red-500 text-white px-4 py-2 rounded-md">{{ isEditing ? 'Update' : 'Save' }}</button>
          </div>
        </form>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  data() {
    return {
      user: JSON.parse(localStorage.getItem('user')),
      products: [],
      filteredProducts: [],
      searchQuery: '',
      isModalOpen: false,
      isEditing: false,
      newImage: null,
      form: {
        id: null,
        name: '',
        description: '',
        price: '',
        discount: '',
        image: '',
        stock: 'in_stock',
      },
      alert: {
        show: false,
        message: '',
        progress: 0,
        interval: null,
      },
    };
  },
  methods: {
    async fetchProducts() {
      const response = await fetch("http://localhost/customer_api/productapi.php");
      this.products = await response.json();
      this.filteredProducts = this.products; // Initialize filteredProducts with all products
    },
    handleSearch() {
      const query = this.searchQuery.toLowerCase();
      if (query === '') {
        this.filteredProducts = this.products;
      } else {
        this.filteredProducts = this.products.filter(product => {
          const productName = product.name.toLowerCase();
          return productName.includes(query);
        });

        // Check if there's an exact match
        const exactMatch = this.products.find(product => product.name.toLowerCase() === query);
        if (exactMatch) {
          this.filteredProducts = [exactMatch];
        }
      }
    },
    handleFileChange(event) {
      this.newImage = event.target.files[0];
    },
    async saveProduct() {
      const formData = new FormData();
      formData.append('name', this.form.name);
      formData.append('description', this.form.description);
      formData.append('price', this.form.price);
      formData.append('discount', this.form.discount);
      formData.append('stock', this.form.stock);

      if (this.newImage) {
        formData.append('image', this.newImage);
      } else if (this.isEditing) {
        formData.append('image_path', this.form.image);
      }

      if (this.isEditing) {
        formData.append('id', this.form.id);
      }

      try {
        const response = await fetch("http://localhost/customer_api/productapi.php", {
          method: 'POST',
          body: formData,
        });

        if (!response.ok) throw new Error('Failed to save product');
        this.fetchProducts();
        this.closeModal();
        this.showAlert('Product successfully edited!');
      } catch (error) {
        console.error('Error:', error);
        this.showAlert('Error editing product');
      }
    },
    openAddProductModal() {
      this.isModalOpen = true;
      this.isEditing = false;
      this.resetForm();
    },
    editProduct(product) {
      this.form = { ...product };
      this.isEditing = true;
      this.isModalOpen = true;
      this.newImage = null;
    },
    closeModal() {
      this.isModalOpen = false;
      this.resetForm();
    },
    resetForm() {
      this.form = { id: null, name: '', description: '', price: '', discount: '', image: '', stock: 'in_stock' };
      this.newImage = null;
    },
    async deleteProduct(id) {
      try {
        await fetch("http://localhost/customer_api/productapi.php", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        });
        this.fetchProducts();
        this.showAlert('Product has been deleted');
      } catch (error) {
        console.error('Error:', error);
        this.showAlert('Error deleting product');
      }
    },
    async orderProduct(product) {
      try {
        const response = await fetch("http://localhost/customer_api/orderapi.php", {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            product_id: product.id,
            name: product.name,
            price: product.price,
            discount: product.discount,
            image: product.image,
            quantity: 1 // Default quantity
          }),
        });
        if (!response.ok) throw new Error('Failed to place order');
        this.showAlert('Product ordered successfully!');
      } catch (error) {
        console.error('Error:', error);
        this.showAlert('Error ordering product');
      }
    },
    async updateStock(product) {
      try {
        const response = await fetch("http://localhost/customer_api/productapi.php", {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: product.id, stock: product.stock })
        });
        if (!response.ok) throw new Error('Failed to update stock');
        this.showAlert('Stock status updated!');
      } catch (error) {
        console.error('Error:', error);
        this.showAlert('Error updating stock');
      }
    },
    showAlert(message) {
      this.alert.show = true;
      this.alert.message = message;
      this.alert.progress = 0;

      // Progress bar animation
      this.alert.interval = setInterval(() => {
        if (this.alert.progress >= 100) {
          clearInterval(this.alert.interval);
          this.alert.show = false;
        } else {
          this.alert.progress += 2; // Increase progress
        }
      }, 40); // Update progress every 40ms
    },
  },
  mounted() {
    this.fetchProducts();
  },
};
</script>