<template>
  <div class="user-management">
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
      <h2>用户管理</h2>
      <button class="btn btn-primary" @click="showAddModal = true">添加用户</button>
    </div>
    
    <table class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>用户名</th>
          <th>姓名</th>
          <th>角色</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.username }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.role === 'admin' ? '管理员' : '普通用户' }}</td>
          <td>
            <button class="btn btn-secondary" @click="editUser(user)" style="margin-right: 8px;">
              编辑
            </button>
            <button 
              class="btn btn-danger" 
              @click="deleteUser(user.id)"
              :disabled="user.id === 1" <!-- 禁止删除管理员 -->
            >
              删除
            </button>
          </td>
        </tr>
      </tbody>
    </table>
    
    <!-- 添加/编辑用户模态框 -->
    <div v-if="showAddModal || showEditModal" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <h3>{{ showEditModal ? '编辑用户' : '添加用户' }}</h3>
          <button class="close-btn" @click="closeModal">×</button>
        </div>
        <div class="form-container">
          <div class="form-row">
            <label>用户名</label>
            <input 
              type="text" 
              v-model="formData.username"
              :disabled="showEditModal && formData.id === 1"
              placeholder="请输入用户名"
            >
          </div>
          <div class="form-row">
            <label>姓名</label>
            <input 
              type="text" 
              v-model="formData.name"
              placeholder="请输入姓名"
            >
          </div>
          <div class="form-row">
            <label>密码</label>
            <input 
              type="password" 
              v-model="formData.password"
              placeholder="请输入密码"
              :disabled="showEditModal && formData.id === 1"
            >
          </div>
          <div class="form-row">
            <label>角色</label>
            <select 
              v-model="formData.role"
              :disabled="showEditModal && formData.id === 1"
            >
              <option value="user">普通用户</option>
              <option value="admin">管理员</option>
            </select>
          </div>
          <div style="display: flex; gap: 10px; justify-content: flex-end; margin-top: 20px;">
            <button class="btn btn-secondary" @click="closeModal">取消</button>
            <button class="btn btn-primary" @click="saveUser">保存</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'UserManagement',
  data() {
    return {
      users: [],
      showAddModal: false,
      showEditModal: false,
      formData: {
        id: null,
        username: '',
        name: '',
        password: '',
        role: 'user'
      }
    }
  },
  mounted() {
    this.loadUsers()
  },
  methods: {
    loadUsers() {
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      this.users = users
    },
    editUser(user) {
      this.formData = JSON.parse(JSON.stringify(user))
      this.showEditModal = true
    },
    deleteUser(userId) {
      if (confirm('确定要删除该用户吗？')) {
        const users = JSON.parse(localStorage.getItem('users') || '[]')
        const updatedUsers = users.filter(user => user.id !== userId)
        localStorage.setItem('users', JSON.stringify(updatedUsers))
        this.loadUsers()
      }
    },
    saveUser() {
      if (!this.formData.username || !this.formData.password || !this.formData.name) {
        alert('请填写完整信息')
        return
      }
      
      const users = JSON.parse(localStorage.getItem('users') || '[]')
      
      if (this.showEditModal) {
        // 编辑用户
        const updatedUsers = users.map(user => {
          if (user.id === this.formData.id) {
            return {
              ...user,
              username: this.formData.username,
              name: this.formData.name,
              password: this.formData.password,
              role: this.formData.role
            }
          }
          return user
        })
        localStorage.setItem('users', JSON.stringify(updatedUsers))
      } else {
        // 添加用户
        const maxId = Math.max(...users.map(user => user.id), 0)
        const newUser = {
          id: maxId + 1,
          username: this.formData.username,
          name: this.formData.name,
          password: this.formData.password,
          role: this.formData.role
        }
        users.push(newUser)
        localStorage.setItem('users', JSON.stringify(users))
      }
      
      this.closeModal()
      this.loadUsers()
    },
    closeModal() {
      this.showAddModal = false
      this.showEditModal = false
      this.formData = {
        id: null,
        username: '',
        name: '',
        password: '',
        role: 'user'
      }
    }
  }
}
</script>
