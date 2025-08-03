<template>
  <div class="p-6" >
    <!-- عنوان الصفحة -->
    <h1 class="text-3xl font-bold mb-6 text-gray-800 dark:text-white">الرئيسية</h1>

    <!-- قسم الإحصائيات - بطاقات الشبكة -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <!-- بطاقة إجمالي الزوار -->
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center justify-between transition-colors duration-300">
        <div>
          <h2 class="text-lg font-semibold text-gray-700 dark:text-gray-300">إجمالي الزوار</h2>
          <!-- الزوار مؤقتاً يحسبون من إجمالي المحتوى -->
          <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.visitors }}</p>
        </div>
        <div class="p-3 bg-blue-100 rounded-full dark:bg-blue-900">
          <i class="fas fa-users text-blue-600 dark:text-blue-400 text-2xl"></i>
        </div>
      </div>

      <!-- بطاقة إجمالي المشاريع -->
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center justify-between transition-colors duration-300">
        <div>
          <h2 class="text-lg font-semibold text-gray-700 dark:text-gray-300">إجمالي المشاريع</h2>
          <!-- عرض عدد المشاريع من الـ store -->
          <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.projects }}</p>
        </div>
        <div class="p-3 bg-green-100 rounded-full dark:bg-green-900">
          <i class="fas fa-project-diagram text-green-600 dark:text-green-400 text-2xl"></i>
        </div>
      </div>

      <!-- بطاقة إجمالي المقالات -->
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center justify-between transition-colors duration-300">
        <div>
          <h2 class="text-lg font-semibold text-gray-700 dark:text-gray-300">إجمالي المقالات</h2>
          <!-- عرض عدد المقالات من الـ store -->
          <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.blogPosts }}</p>
        </div>
        <div class="p-3 bg-yellow-100 rounded-full dark:bg-yellow-900">
          <i class="fas fa-newspaper text-yellow-600 dark:text-yellow-400 text-2xl"></i>
        </div>
      </div>

      <!-- بطاقة إجمالي الرسائل -->
      <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center justify-between transition-colors duration-300">
        <div>
          <h2 class="text-lg font-semibold text-gray-700 dark:text-gray-300">إجمالي الرسائل</h2>
          <!-- عرض عدد الرسائل من الـ store -->
          <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">{{ stats.submissions }}</p>
        </div>
        <div class="p-3 bg-red-100 rounded-full dark:bg-red-900">
          <i class="fas fa-envelope text-red-600 dark:text-red-400 text-2xl"></i>
        </div>
      </div>
    </div>

    <!-- قسم الرسوم البيانية -->
    <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md transition-colors duration-300">
      <h2 class="text-lg font-semibold text-gray-800 dark:text-white mb-4">الزوار خلال آخر 6 أشهر</h2>
      <!-- تم إضافة div بارتفاع ثابت -->
      <div class="relative h-64">
        <canvas ref="visitorsChartCanvas"></canvas>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue';
import Chart from 'chart.js/auto';
import { useProjectStore } from '@/stores/projects';
import { useBlogStore } from '@/stores/blog';
import { useSubmissionStore } from '@/stores/submissions';

const projectStore = useProjectStore();
const blogStore = useBlogStore();
const submissionStore = useSubmissionStore();

const stats = ref({
  visitors: 0,
  projects: 0,
  blogPosts: 0,
  submissions: 0
});

const visitorsChartCanvas = ref(null);
let visitorsChartInstance = null;

const updateStatsFromStores = () => {
  stats.value.projects = projectStore.projects.length;
  stats.value.blogPosts = blogStore.blogPosts.length;
  stats.value.submissions = submissionStore.submissions.length;
  stats.value.visitors = (stats.value.projects * 100) + (stats.value.blogPosts * 50);

  setupChart();
};

const setupChart = () => {
  if (visitorsChartInstance) {
    visitorsChartInstance.destroy();
  }

  const visitorsChartData = {
    labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
    datasets: [{
      label: 'عدد الزوار',
      data: [
        Math.floor(stats.value.visitors * 0.4),
        Math.floor(stats.value.visitors * 0.5),
        Math.floor(stats.value.visitors * 0.6),
        Math.floor(stats.value.visitors * 0.7),
        Math.floor(stats.value.visitors * 0.9),
        stats.value.visitors
      ],
      backgroundColor: 'rgba(59, 130, 246, 0.5)',
      borderColor: 'rgba(59, 130, 246, 1)',
      borderWidth: 1,
      fill: true,
      tension: 0.4
    }]
  };

  const visitorsChartOptions = {
    responsive: true,
    maintainAspectRatio: false, // يجب أن تكون false ليعمل الارتفاع المحدد
    scales: {
      y: { beginAtZero: true },
      x: { }
    }
  };

  if (visitorsChartCanvas.value) {
    visitorsChartInstance = new Chart(visitorsChartCanvas.value, {
      type: 'line',
      data: visitorsChartData,
      options: visitorsChartOptions
    });
  }
};

onMounted(() => {
  projectStore.fetchProjects();
  blogStore.fetchBlogPosts();
  submissionStore.fetchSubmissions();
  updateStatsFromStores();
});

watch(() => [projectStore.projects, blogStore.blogPosts, submissionStore.submissions], () => {
  updateStatsFromStores();
});
</script>
