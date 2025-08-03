import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useBlogStore = defineStore('blog', () => {
  const blogPosts = ref([]);

  const fetchBlogPosts = () => {
    const storedData = localStorage.getItem('admin_dashboard_data');
    if (storedData) {
      try {
        const data = JSON.parse(storedData);
        blogPosts.value = data.blogPosts || [];
      } catch (e) {
        console.error("فشل في تحليل بيانات المدونات", e);
        blogPosts.value = [];
      }
    }
  };

  return { blogPosts, fetchBlogPosts };
});

