<template>
  <div class="flex h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white font-sans transition-colors duration-300">
    <!-- Sidebar -->
    <aside class="flex flex-col w-64 bg-gray-800 dark:bg-gray-950 p-4 shadow-lg transition-colors duration-300">
      <div class="flex items-center justify-between py-6 border-b border-gray-700">
        <h1 class="text-xl font-bold text-white tracking-wide">لوحة التحكم</h1>
      </div>
      <nav class="flex-1 mt-8">
        <ul class="space-y-2">
          <li>
            <router-link to="/" class="flex items-center p-3 rounded-lg text-white font-medium hover:bg-indigo-600 transition-colors duration-200">
              <i class="fas fa-chart-line w-6 text-center"></i>
              <span class="ml-3">الرئيسية</span>
            </router-link>
          </li>
          <li>
            <router-link to="/projects" class="flex items-center p-3 rounded-lg text-white font-medium hover:bg-indigo-600 transition-colors duration-200">
              <i class="fas fa-project-diagram w-6 text-center"></i>
              <span class="ml-3">المشاريع</span>
            </router-link>
          </li>
          <li>
            <router-link to="/blog" class="flex items-center p-3 rounded-lg text-white font-medium hover:bg-indigo-600 transition-colors duration-200">
              <i class="fas fa-newspaper w-6 text-center"></i>
              <span class="ml-3">المدونة</span>
            </router-link>
          </li>
          <li>
            <router-link to="/submissions" class="flex items-center p-3 rounded-lg text-white font-medium hover:bg-indigo-600 transition-colors duration-200">
              <i class="fas fa-envelope w-6 text-center"></i>
              <span class="ml-3">الرسائل</span>
            </router-link>
          </li>
          <li>
            <router-link to="/settings" class="flex items-center p-3 rounded-lg text-white font-medium hover:bg-indigo-600 transition-colors duration-200">
              <i class="fas fa-cog w-6 text-center"></i>
              <span class="ml-3">الإعدادات</span>
            </router-link>
          </li>
        </ul>
      </nav>
      <!-- Return to Site Button -->
      <div class="mt-auto">
        <a href="/" class="flex items-center p-3 rounded-lg text-white font-medium bg-red-600 hover:bg-red-700 transition-colors duration-200">
          <i class="fas fa-sign-out-alt w-6 text-center"></i>
          <span class="ml-3">العودة للموقع</span>
        </a>
      </div>
    </aside>

    <!-- Main Content Area -->
    <main class="flex-1 overflow-y-auto p-8">
      <router-view />
    </main>
  </div>
</template>

<script setup>
// تم حذف منطق الوضع الداكن من هنا
// لأنه سيتم إدارته من خلال صفحة الإعدادات عبر Pinia
</script>
