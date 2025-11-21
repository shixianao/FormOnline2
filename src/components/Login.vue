<template>
  <div class="login-container">
    <div class="login-form">
      <h2>在线收集表管理系统</h2>
      <div class="form-group">
        <label for="username">用户名</label>
        <input 
          type="text" 
          id="username" 
          v-model="username"
          placeholder="请输入用户名"
          @keyup.enter="login"
        >
      </div>
      <div class="form-group">
        <label for="password">密码</label>
        <input 
          type="password" 
          id="password" 
          v-model="password"
          placeholder="请输入密码"
          @keyup.enter="login"
        >
      </div>
      <button class="login-btn" @click="login">登录</button>
      <div v-if="error" style="color: #ff4336; text-align: center; margin-top: 15px; font-size: 14px;">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: '',
      error: ''
    }
  },
  methods: {
    login() {
      // 内置管理员账号
      if (this.username === 'admin' && this.password === '123456') {
        localStorage.setItem('isLoggedIn', 'true')
        localStorage.setItem('currentUser', JSON.stringify({
          id: 1,
          username: 'admin',
          role: 'admin'
        }))
        this.$router.push('/main/user-management')
      } else {
        // 检查是否有其他用户
        const users = JSON.parse(localStorage.getItem('users') || '[]')
        const user = users.find(u => u.username === this.username && u.password === this.password)
        
        if (user) {
          localStorage.setItem('isLoggedIn', 'true')
          localStorage.setItem('currentUser', JSON.stringify(user))
          this.$router.push('/main/form-submission/1') // 默认跳转到第一个表单
        } else {
          this.error = '用户名或密码错误'
        }
      }
    }
  },
  mounted() {
    // 初始化内置数据
    this.initData()
  },
  methods: {
    initData() {
      // 初始化用户数据
      if (!localStorage.getItem('users')) {
        const defaultUsers = [
          { id: 1, username: 'admin', password: '123456', role: 'admin', name: '系统管理员' },
          { id: 2, username: 'user1', password: '123456', role: 'user', name: '普通用户1' }
        ]
        localStorage.setItem('users', JSON.stringify(defaultUsers))
      }
      
      // 初始化表单数据
      if (!localStorage.getItem('forms')) {
        const defaultForms = [
          { 
            id: 1, 
            title: '基本信息收集表', 
            description: '收集用户基本信息',
            fields: [
              { id: 1, label: '姓名', type: 'text', required: true },
              { id: 2, label: '年龄', type: 'number', required: true },
              { id: 3, label: '性别', type: 'select', options: ['男', '女'], required: true },
              { id: 4, label: '邮箱', type: 'email', required: true },
              { id: 5, label: '电话', type: 'tel', required: true },
              { id: 6, label: '地址', type: 'textarea', required: false }
            ],
            statusOptions: ['待审核', '返修', '拒绝', '待付款', '已付款'],
            createTime: new Date().toISOString()
          }
        ]
        localStorage.setItem('forms', JSON.stringify(defaultForms))
      }
      
      // 初始化提交记录
      if (!localStorage.getItem('submissions')) {
        localStorage.setItem('submissions', JSON.stringify([]))
      }
    }
  }
}
</script>
