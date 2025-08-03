<template>
  <div class="container mx-auto p-6">
    <div class="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-white mb-6">
        {{ isEditing ? 'تعديل المقال' : 'إضافة مقال جديد' }}
      </h1>

      <form @submit.prevent="saveBlogPost" class="space-y-6">
        <!-- حقل عنوان المقال -->
        <div>
          <label for="postTitle" class="block text-sm font-medium text-gray-700 dark:text-gray-300">عنوان المقال</label>
          <input type="text" id="postTitle" v-model="post.title" required class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white" />
        </div>

        <!-- حقل محتوى المقال -->
        <div>
          <label for="postContent" class="block text-sm font-medium text-gray-700 dark:text-gray-300">محتوى المقال</label>
          <textarea id="postContent" v-model="post.content" rows="8" required class="mt-1 block w-full rounded-md border-gray-300 dark:border-gray-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white"></textarea>
        </div>

        <!-- حقل تحميل الصورة -->
        <div>
          <label for="postImage" class="block text-sm font-medium text-gray-700 dark:text-gray-300">صورة المقال</label>
          <input type="file" id="postImage" @change="handleImageUpload" accept="image/*" class="mt-1 block w-full text-sm text-gray-900 dark:text-gray-200 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100" />
          <div v-if="post.imageUrl" class="mt-4 w-48 h-auto rounded-lg overflow-hidden shadow-lg">
            <img :src="post.imageUrl" alt="Post Image Preview" class="w-full h-full object-cover">
          </div>
        </div>

        <!-- أزرار الإجراءات -->
        <div class="flex justify-end space-x-4 mt-6">
          <button type="button" @click="goBack" class="py-2 px-6 rounded-full text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition duration-300">
            إلغاء
          </button>
          <button type="submit" class="py-2 px-6 rounded-full bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition duration-300">
            {{ isEditing ? 'تحديث' : 'حفظ' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
// Ensure the correct file name is used: localStorage.js
import { getAll, getById, create, update } from '@/services/localStorage.js';

const route = useRoute();
const router = useRouter();

const post = ref({
  id: null,
  title: '',
  content: '',
  imageUrl: ''
});
const isEditing = ref(false);

// Function to load a single blog post by its ID
const loadBlogPost = (id) => {
  const foundPost = getById('blogPosts', parseInt(id));
  if (foundPost) {
    post.value = { ...foundPost };
    isEditing.value = true;
  }
};

// Saves the blog post (create or update)
const saveBlogPost = () => {
  if (isEditing.value) {
    update('blogPosts', post.value);
  } else {
    create('blogPosts', post.value);
  }
  router.push({ name: 'BlogList' });
};

// Handles image upload and converts it to a data URL
const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      post.value.imageUrl = e.target.result;
    };
    reader.readAsDataURL(file);
  } else {
    post.value.imageUrl = '';
  }
};

// Navigates back to the blog list
const goBack = () => {
  router.push({ name: 'BlogList' });
};

// Load the post data if in edit mode
onMounted(() => {
  if (route.params.id) {
    loadBlogPost(route.params.id);
  }
});
</script>
