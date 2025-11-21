<template>
  <div class="main-container">
    <header class="header">
      <nav class="nav">
        <div class="logo">在线收集表管理系统</div>
        <div class="menu">
          <router-link 
            to="/main/user-management" 
            class="menu-item"
            :class="{ active: $route.path === '/main/user-management' }"
          >
            用户管理
          </router-link>
          <router-link 
            to="/main/form-management" 
            class="menu-item"
            :class="{ active: $route.path === '/main/form-management' }"
          >
            表单管理
          </router-link>
          <router-link 
            to="/main/submission-records" 
            class="menu-item"
            :class="{ active: $route.path === '/main/submission-records' }"
          >
            提交记录
          </router-link>
        </div>
        <div class="user-info">
          <span>{{ currentUser.name || currentUser.username }}</span>
          <button class="logout-btn" @click="logout">退出登录</button>
        </div>
      </nav>
    </header>
    
    <div class="breadcrumb">
      <span>首页</span>
      <span> > </span>
      <span v-if="$route.path === '/main/user-management'">用户管理</span>
      <span v-else-if="$route.path === '/main/form-management'">表单管理</span>
      <span v-else-if="$route.path === '/main/submission-records'">提交记录</span>
      <span v-else-if="$route.path.includes('/main/form-submission')">填写表单</span>
    </div>
    
    <main class="content">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'Main',
  data() {
    return {
      currentUser: {}
    }
  },
  mounted() {
    this.loadCurrentUser()
  },
  methods: {
    loadCurrentUser() {
      const userStr = localStorage.getItem('currentUser')
      if (userStr) {
        this.currentUser = JSON.parse(userStr)
      }
    },
    logout() {
      localStorage.removeItem('isLoggedIn')
      localStorage.removeItem('currentUser')
      this.$router.push('/login')
    }
  },
  watch: {
    $route() {
      // 路由变化时重新加载用户信息
      this.loadCurrentUser()
    }
  }
}
</script>
