import Vue from 'vue'
import VueRouter from 'vue-router'
import Login from './components/Login.vue'
import Main from './components/Main.vue'
import UserManagement from './components/UserManagement.vue'
import FormManagement from './components/FormManagement.vue'
import FormSubmission from './components/FormSubmission.vue'
import SubmissionRecords from './components/SubmissionRecords.vue'

Vue.use(VueRouter)

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', component: Login },
  { 
    path: '/main', 
    component: Main,
    children: [
      { path: 'user-management', component: UserManagement },
      { path: 'form-management', component: FormManagement },
      { path: 'form-submission/:formId', component: FormSubmission },
      { path: 'submission-records', component: SubmissionRecords }
    ]
  }
]

const router = new VueRouter({
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true'
  
  if (to.path !== '/login' && !isLoggedIn) {
    next('/login')
  } else {
    next()
  }
})

export default router
