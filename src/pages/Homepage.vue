<template>
  <div>
    <div class="ml-48">
      <!-- Header Section -->
      <div class="sticky top-0 z-50 bg-white shadow-md">
        <div
          class="container mx-auto px-4 py-3 flex items-center justify-between"
        >
          <!-- Live Clock -->
          <div class="text-gray-700 font-semibold text-xl">
            <span>{{ currentTime }}</span>
          </div>

          <!-- Right Side Icons -->
          <div class="flex items-center space-x-6">
            <!-- Notifications -->
            <div class="relative">
              <button @click="showNotifications = !showNotifications">
                <i
                  class="fas fa-bell text-2xl text-gray-700 hover:text-gray-900"
                ></i>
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
            </div>

            <!-- Profile Dropdown -->
            <div class="relative">
              <button @click="showProfileDropdown = !showProfileDropdown">
                <img
                  :src="userProfileImage"
                  alt="User Profile"
                  class="w-8 h-8 rounded-full cursor-pointer"
                />
              </button>
              <div
                v-if="showProfileDropdown"
                class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg"
              >
                <a
                  href="#"
                  class="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >Profile</a
                >
                <a
                  href="/setting"
                  class="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >Settings</a
                >
                <a
                  href="/login"
                  class="block px-4 py-2 text-gray-800 hover:bg-gray-100"
                  >Logout</a
                >
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <!-- Image with Text and Shop Now Button -->
      <section class="h-[580px]">
        <div class="container mx-auto">
          <div class="relative overflow-hidden h-[650px]">
            <div
              v-for="(slide, index) in img"
              :key="slide.id"
              class="absolute transition-opacity duration-500"
              :class="{
                'opacity-0': index !== currentSlide,
                'opacity-100': index === currentSlide,
              }"
            >
              <img
                :src="slide.image"
                :alt="slide.alt"
                class="w-full h-full object-cover"
              />
              <!-- Content on the Image -->
              <div
                class="absolute inset-0 flex flex-col justify-center items-center text-white bg-black bg-opacity-50"
              >
                <h2 class="text-3xl font-bold">{{ slide.caption }}</h2>
                <p class="mt-4 text-lg">{{ slide.description }}</p>
                <!-- Additional Info -->
                <div class="mt-4 flex space-x-6 text-sm">
                  <div class="flex items-center">
                    <span class="mr-1">⭐</span>
                    <span>{{ slide.rateNumber }}</span>
                  </div>
                  <div class="flex items-center">
                    <span class="mr-1">👁️</span>
                    <span>{{ slide.viewNumber }}</span>
                  </div>
                  <div class="flex items-center">
                    <span class="mr-1">🛒</span>
                    <span>{{ slide.buyNumber }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <!-- end of content image -->

      <!-- Stats Cards -->
      <section class="py-5 mx-10 bg-white">
        <div class="container mx-auto">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <!-- Orders Card -->
            <div class="bg-gray-100 p-6 rounded-lg shadow-md flex items-center">
              <div class="bg-blue-500 p-3 rounded-full text-white">
                <i class="fas fa-box-open text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-gray-600 font-bold">ទំនិញកម្មងសរុប</p>
                <p class="text-2xl font-bold">{{ stats.total_orders || 0 }}</p>
              </div>
            </div>

            <!-- Users Card -->
            <div class="bg-gray-100 p-6 rounded-lg shadow-md flex items-center">
              <div class="bg-green-500 p-3 rounded-full text-white">
                <i class="fas fa-users text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-gray-600">ចំនួនអ្នកប្រើប្រាស់</p>
                <p class="text-2xl font-bold">{{ stats.total_users || 0 }}</p>
              </div>
            </div>

            <!-- Payments Card -->
            <div class="bg-gray-100 p-6 rounded-lg shadow-md flex items-center">
              <div class="bg-purple-500 p-3 rounded-full text-white">
                <i class="fas fa-dollar-sign text-xl"></i>
              </div>
              <div class="ml-4">
                <p class="text-gray-600">ចំនួនទូរទាត់សរុប</p>
                <p class="text-2xl font-bold">
                  {{ stats.total_payments || 0 }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Charts Section -->
      <section class="flex gap-4 mx-10">
        <div class="w-2/3 bg-white p-4 rounded-lg shadow">
          <apexchart
            type="line"
            height="350"
            :options="lineChartOptions"
            :series="lineChartSeries"
          ></apexchart>
        </div>
        <div class="w-1/3 bg-white p-4 rounded-lg shadow">
          <apexchart
            type="pie"
            height="350"
            :options="pieChartOptions"
            :series="pieChartSeries"
          ></apexchart>
        </div>
      </section>

     
    </div>
  </div>
</template>

<script>
import VueApexCharts from "vue3-apexcharts";
import axios from "axios";

export default {
  components: {
    apexchart: VueApexCharts,
  },
  data() {
    return {
      showNotifications: false,
      showProfileDropdown: false,
      hasNotifications: true,
      userProfileImage: "./src/assets/img/pngwing.com (1).png",
      currentSlide: 0,
      currentTime: "",
      stats: {
        total_orders: 0,
        total_users: 0,
        total_payments: 0,
        total_revenue: 0,
      },
      img: [
        {
          id: 1,
          image: "./src/assets/img/store_9.jpg",
          alt: "Mukai",
          caption: "សូមស្វាគមន៌មកកាន់ស្តុកទំនិញ🙏!",
          description: "ប្រព័ន្ធគ្រប់គ្រងស្តុកទំនិញដែលជាទីទុកចិត្ត🛍️",
          rateNumber: 4.5,
          viewNumber: 1200,
          buyNumber: 300,
        },
      ],
      products: [
        {
          id: 1,
          name: "Product 1",
          image: "./src/assets/img/product1.jpg",
          originalPrice: 100,
          price: 80,
          discount: 20,
        },
        {
          id: 2,
          name: "Product 2",
          image: "./src/assets/img/product2.jpg",
          originalPrice: 150,
          price: 120,
          discount: 20,
        },
        {
          id: 3,
          name: "Product 3",
          image: "./src/assets/img/product3.jpg",
          originalPrice: 200,
          price: 160,
          discount: 20,
        },
        {
          id: 4,
          name: "Product 4",
          image: "./src/assets/img/product4.jpg",
          originalPrice: 120,
          price: 96,
          discount: 20,
        },
      ],
      lineChartOptions: {
        chart: {
          type: "line",
          height: 350,
        },
        xaxis: {
          categories: [],
        },
        stroke: {
          curve: "smooth",
        },
        colors: ["#3B82F6"],
        title: {
          text: "ចំណូលប្រចាំខែ",
          align: "left",
        },
      },
      lineChartSeries: [
        {
          name: "Amount",
          data: [],
        },
      ],
      pieChartOptions: {
        chart: {
          type: "pie",
        },
        labels: ["អ្នកកម្មង់", "អ្នកប្រើប្រាស់", "ការទូរទាត់"],
        colors: ["#3B82F6", "#10B981", "#8B5CF6"],
        title: {
          text: "ស្ថិតិសរុប",
          align: "left",
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: 200,
              },
              legend: {
                position: "bottom",
              },
            },
          },
        ],
      },
    };
  },
  computed: {
    pieChartSeries() {
      return [
        this.stats.total_orders,
        this.stats.total_users,
        this.stats.total_payments,
      ];
    },
  },
  mounted() {
    this.updateTime();
    setInterval(this.updateTime, 1000);
    this.fetchStats();
    this.fetchMonthlyRevenue();
  },
  methods: {
    updateTime() {
      const now = new Date();
      this.currentTime = now.toLocaleTimeString("en-US", {
        hour12: true,
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      });
    },
    async fetchStats() {
      try {
        const response = await axios.get(
          "http://localhost/customer_api/stats.php"
        );
        this.stats = response.data;
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    },
    async fetchMonthlyRevenue() {
      try {
        const response = await axios.get(
          "http://localhost/customer_api/monthly_revenue.php"
        );
        this.lineChartOptions = {
          ...this.lineChartOptions,
          xaxis: {
            categories: response.data.dates,
          },
        };
        this.lineChartSeries[0].data = response.data.revenue;
      } catch (error) {
        console.error("Error fetching monthly revenue:", error);
      }
    },
  },
};
</script>

<style scoped>
.chart-wrap {
  display: flex;
  justify-content: center;
}
.actions button {
  cursor: pointer;
}
</style>
