<template>
  <div class="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white">إدارة المشاريع</h1>
      <button @click="goToCreateProject" class="bg-indigo-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-indigo-700 transition duration-300">
        أضف مشروع جديد
      </button>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-if="projects.length === 0" class="col-span-full text-center text-gray-500 dark:text-gray-400">
        <p>لا توجد مشاريع حتى الآن.</p>
      </div>
      <div v-for="project in projects" :key="project.id" class="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
        <img :src="project.imageUrl || 'https://via.placeholder.com/400x200?text=No+Image'" :alt="project.name" class="w-full h-48 object-cover" />
        <div class="p-6">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ project.name }}</h2>
          <p class="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{{ project.description }}</p>
          <div class="flex justify-end space-x-4">
            <button @click="editProject(project.id)" class="text-indigo-600 hover:text-indigo-900 transition duration-300">تعديل</button>
            <button @click="deleteProject(project.id)" class="text-red-600 hover:text-red-900 transition duration-300">حذف</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
// تم تصحيح المسار ليتطابق مع اسم ملفك: localStorage.js
import { getAll, remove } from '@/services/localStorage.js';

const router = useRouter();
const projects = ref([]);

const loadProjects = () => {
  projects.value = getAll('projects');
};

const goToCreateProject = () => {
  router.push({ name: 'ProjectNew' });
};

const editProject = (id) => {
  router.push({ name: 'ProjectEdit', params: { id } });
};

const deleteProject = (id) => {
  if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
    remove('projects', id);
    loadProjects();
  }
};

onMounted(() => {
  loadProjects();
});
</script>
