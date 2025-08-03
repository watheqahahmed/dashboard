// src/stores/projects.js
import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useProjectStore = defineStore('projects', () => {
  const projects = ref([]);

  const fetchProjects = () => {
    const storedData = localStorage.getItem('admin_dashboard_data');
    if (storedData) {
      try {
        const data = JSON.parse(storedData);
        projects.value = data.projects || [];
      } catch (e) {
        console.error("فشل في تحليل بيانات المشاريع", e);
        projects.value = [];
      }
    }
  };

  return { projects, fetchProjects };
});
