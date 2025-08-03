import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useSubmissionStore = defineStore('submissions', () => {
  const submissions = ref([]);

  const fetchSubmissions = () => {
    const adminData = localStorage.getItem('admin_dashboard_data');
    if (adminData) {
      try {
        const parsed = JSON.parse(adminData);
        submissions.value = parsed.submissions || [];
      } catch (e) {
        console.error("Failed to parse admin_dashboard_data", e);
        submissions.value = [];
      }
    }
  };

  const saveToLocalStorage = () => {
    const adminData = JSON.parse(localStorage.getItem('admin_dashboard_data')) || {};
    adminData.submissions = submissions.value;
    localStorage.setItem('admin_dashboard_data', JSON.stringify(adminData));
  };

  const deleteSubmission = (id) => {
    const index = submissions.value.findIndex(sub => sub.id === id);
    if (index !== -1) {
      submissions.value.splice(index, 1);
      saveToLocalStorage();
    }
  };

  return {
    submissions,
    fetchSubmissions,
    deleteSubmission
  };
});
