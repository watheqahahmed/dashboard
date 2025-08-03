<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6 text-gray-800 dark:text-white">قائمة الرسائل</h1>

    <div class="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
      <!-- حالة عدم وجود رسائل -->
      <div v-if="submissionStore.submissions.length === 0" class="text-center text-gray-500 dark:text-gray-400">
        <p>لا توجد رسائل حالياً.</p>
      </div>

      <!-- جدول الرسائل -->
      <div v-else class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead class="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                الاسم
              </th>
              <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                البريد الإلكتروني
              </th>
              <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                الرسالة
              </th>
              <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                الإجراءات
              </th>
            </tr>
          </thead>
          <tbody class="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            <tr v-for="submission in submissionStore.submissions" :key="submission.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900 dark:text-white">{{ submission.name }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-500 dark:text-gray-300">{{ submission.email }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm text-gray-500 dark:text-gray-300">{{ submission.message }}</div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button @click="deleteSubmission(submission.id)" class="text-red-600 hover:text-red-900 dark:hover:text-red-400 transition-colors duration-200">
                  حذف
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSubmissionStore } from '@/stores/submissions';
import { onMounted } from 'vue';

const submissionStore = useSubmissionStore();

// دالة لحذف رسالة
const deleteSubmission = (id) => {
  if (confirm('هل أنت متأكد من حذف هذه الرسالة؟')) {
    const index = submissionStore.submissions.findIndex(sub => sub.id === id);
    if (index !== -1) {
      submissionStore.submissions.splice(index, 1);
      localStorage.setItem('submissions', JSON.stringify(submissionStore.submissions));
    }
  }
};

onMounted(() => {
  submissionStore.fetchSubmissions();
});
</script>
