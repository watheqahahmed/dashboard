<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6 text-gray-800 dark:text-white">الإعدادات</h1>

    <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md mb-6">
      <h2 class="text-lg font-semibold mb-4 text-gray-800 dark:text-white">الوضع الداكن</h2>
      <div class="flex items-center space-x-4">
        <label for="theme-toggle" class="text-gray-700 dark:text-gray-300 cursor-pointer">تفعيل الوضع الداكن</label>
        <button 
          @click="toggleTheme" 
          :aria-pressed="themeStore.isDarkMode.toString()" 
          class="relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          :class="{'bg-indigo-600': themeStore.isDarkMode, 'bg-gray-200': !themeStore.isDarkMode}"
        >
          <span class="sr-only">Toggle dark mode</span>
          <span 
            aria-hidden="true" 
            class="pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200"
            :class="{'translate-x-5': themeStore.isDarkMode, 'translate-x-0': !themeStore.isDarkMode}"
          ></span>
        </button>
      </div>
    </div>

    <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 class="text-lg font-semibold mb-4 text-gray-800 dark:text-white">إدارة البيانات</h2>
      <p class="text-gray-700 dark:text-gray-300 mb-4">تحذير: هذه العملية ستحذف جميع البيانات المخزنة بشكل دائم ولا يمكن التراجع عنها.</p>
      <button 
        @click="resetData" 
        class="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
      >إعادة تعيين بيانات الموقع</button>
    </div>
  </div>
</template>

<script setup>
import { useThemeStore } from '@/stores/theme';
import { toast } from 'vue3-toastify';
import { resetAllData } from '@/services/localStorage';

const themeStore = useThemeStore();

const toggleTheme = () => {
  themeStore.isDarkMode = !themeStore.isDarkMode;
  localStorage.setItem('darkMode', themeStore.isDarkMode);
  
  if (themeStore.isDarkMode) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
};

const resetData = () => {
  if (confirm('هل أنت متأكد من أنك تريد إعادة تعيين جميع بيانات الموقع؟')) {
    resetAllData();
    toast.success('تمت إعادة تعيين بيانات الموقع بنجاح!');
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }
};
</script>
