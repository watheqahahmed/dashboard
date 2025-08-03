<template>
  <div class="p-6 bg-gray-100 dark:bg-gray-900 min-h-screen">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white">إدارة المدونة</h1>
      <button @click="goToCreateBlogPost" class="bg-indigo-600 text-white font-semibold py-2 px-6 rounded-full hover:bg-indigo-700 transition duration-300">
        أضف مقال جديد
      </button>
    </div>

    <!-- قائمة المقالات -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-if="blogPosts.length === 0" class="col-span-full text-center text-gray-500 dark:text-gray-400">
        <p>لا توجد مقالات حتى الآن.</p>
      </div>
      <div v-for="post in blogPosts" :key="post.id" class="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
        <img :src="post.imageUrl || 'https://via.placeholder.com/400x200?text=No+Image'" :alt="post.title" class="w-full h-48 object-cover" />
        <div class="p-6">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ post.title }}</h2>
          <p class="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-3">{{ post.content }}</p>
          <div class="flex justify-end space-x-4">
            <button @click="editBlogPost(post.id)" class="text-indigo-600 hover:text-indigo-900 transition duration-300">تعديل</button>
            <button @click="deleteBlogPost(post.id)" class="text-red-600 hover:text-red-900 transition duration-300">حذف</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
// Ensure the correct file name is used: localStorage.js
import { getAll, remove } from '@/services/localStorage.js';

const router = useRouter();
const blogPosts = ref([]);

// Function to load all blog posts from localStorage
const loadBlogPosts = () => {
  blogPosts.value = getAll('blogPosts');
};

// Navigates to the new blog post creation form
const goToCreateBlogPost = () => {
  router.push({ name: 'BlogNew' });
};

// Navigates to the edit form for a specific blog post
const editBlogPost = (id) => {
  router.push({ name: 'BlogEdit', params: { id } });
};

// Deletes a blog post after confirmation
const deleteBlogPost = (id) => {
  if (confirm('هل أنت متأكد من حذف هذا المقال؟')) {
    remove('blogPosts', id);
    loadBlogPosts(); // Reload posts after deletion
  }
};

// Load posts when the component is mounted
onMounted(() => {
  loadBlogPosts();
});
</script>
