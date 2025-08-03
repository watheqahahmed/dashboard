import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import ProjectList from '../views/projects/ProjectList.vue';
import ProjectForm from '../views/projects/ProjectForm.vue';
import BlogPostList from '../views/blog/BlogPostList.vue';
import BlogPostForm from '../views/blog/BlogPostForm.vue';
// تم حذف BlogPostView
import SubmissionList from '../views/submissions/SubmissionList.vue';
import SettingsPage from '../views/settings/SettingsPage.vue'; // إضافة مسار صفحة الإعدادات

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/projects',
      name: 'ProjectList',
      component: ProjectList
    },
    {
      path: '/projects/new',
      name: 'ProjectNew',
      component: ProjectForm
    },
    {
      path: '/projects/edit/:id',
      name: 'ProjectEdit',
      component: ProjectForm
    },
    {
      path: '/blog',
      name: 'BlogList',
      component: BlogPostList
    },
    {
      path: '/blog/new',
      name: 'BlogNew',
      component: BlogPostForm
    },
    {
      path: '/blog/edit/:id',
      name: 'BlogEdit',
      component: BlogPostForm
    },
    // تم حذف المسار /blog/:id
    {
      path: '/submissions',
      name: 'SubmissionList',
      component: SubmissionList
    },
    {
      path: '/settings',
      name: 'SettingsPage',
      component: SettingsPage
    }
  ]
});

export default router;
