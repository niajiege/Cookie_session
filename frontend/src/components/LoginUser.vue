<template>
  <div style="margin: 20px 0;padding: 20px; border: 1px solid #eeeeee ">
    <h3>电商登录场景示例(后端session时间给60秒)</h3>

    <!--    登录表单:未登录时显示-->
    <div v-if="!isLogin" style="margin: 20px 0">

      <div style="margin-bottom:  15px">
        <label>用户:</label>
        <input
            v-model="loginForm.username"
            type="text"
            placeholder="输入用户名(测试:dhj)"
            style="padding: 8px;margin-left: 10px; width: 200px"
        >
      </div>

      <div style="margin-bottom:  15px">
        <label>密码:</label>
        <input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码(测试:Dhj@2026)"
            @keyup.enter="login"
            style="padding: 8px;margin-left: 10px; width: 200px"
        >
      </div>

      <!--      记住我复选框-->
      <div style="margin-bottom: 15px">
        <input
            v-model="loginForm.rememberMe"
            type="checkbox"
            id="rememberMe"
            style="margin-right: 8px"
        >
        <label for="rememberMe"> 记住我（7天内免登录）</label>
      </div>

      <button @click="login">登录</button>
      <div style="color: red; margin-top: 10px">{{ loginMsg }}</div>
    </div>

    <!--    个人中心:已登录时显示-->
    <div v-if="isLogin" style="margin: 20px 0;">
      <h1>登录成功时的主页面</h1>
      <h4>个人中心</h4>
      <div style="margin: 10px 0">昵称:{{ userInfo.nickname }}</div>
      <div style="margin: 10px 0">用户名:{{ userInfo.username }}</div>
      <div style="margin: 10px 0">手机号:{{ userInfo.phone }}</div>
      <div style="margin: 10px 0">用户ID:{{ userInfo.id }}</div>
      <button @click="logout" style="padding: 8px 20px; cursor:pointer; margin-top: 10px ">退出登录</button>
    </div>

    <!--    通用操作按钮-->
    <div>
      <!--      没登录时就禁止按钮-->
      <button
          @click="getUserInfo"
          style="padding: 8px 20px;cursor: pointer; margin-right: 10px"
          :disabled="!isLogin"
      >
        刷新个人信息
      </button>
      <div style="margin-top: 10px; color:#666;">{{ tipMsg }}</div>
    </div>

  </div>
</template>


<script setup>


import {onMounted, reactive, ref} from "vue";
import request from "@/utils/request.js";
import { message } from 'ant-design-vue';


//登录表单数据
const loginForm = reactive({
  username: '',
  password: '',
  rememberMe: false
})

//状态管理
const isLogin = ref(false)
const loginMsg = ref('')      //登录提示
const tipMsg = ref('')        //通用提示
const userInfo = reactive({}) //用户信息

//页面初始化时，自动校验登录状态（刷新/重启浏览器后）
onMounted(() => {
  getUserInfo();//自动校验Session是否有效
})

//1.登录请求
const login = async () => {
  message.destroy()
  //清空提醒
  loginMsg.value = '';
  tipMsg.value = ''

  //简单校验一下
  if (!loginForm.username || !loginForm.password) {
    loginMsg.value = "请输入账号和密码";
    return
  }

  try {
    //传递参数给后端
    const res = await request.post('/user/login', {
      username: loginForm.username,
      password: loginForm.password,
      rememberMe: loginForm.rememberMe
    })

    if (res.code === 200) {
      loginMsg.value = res.msg;
      message.success("登录成功")
      isLogin.value = true;
      //可选：记住用户名（非敏感信息），下次登录自动填充
      if (loginForm.rememberMe) {
        localStorage.setItem("rememberedUsername", loginForm.username)
      } else {
        localStorage.removeItem("rememberedUsername")
      }

    } else {
      //后端返回来的数据
      loginMsg.value = res.msg;
    }
  } catch (err) {
    loginMsg.value = "登录失败" + err.message
  }

};

//2.获取个人信息
const getUserInfo = async () => {
  message.destroy()
  tipMsg.value = '';
  try {
    const res = await request.get('/user/info');
    if (res.code === 200) {
      //赋值用户信息(响应式,批量赋值属性)
      isLogin.value = true
      Object.assign(userInfo, res.data)
      message.success("获取信息成功")

      //自动填充记住的用户名
      const rememberedName = localStorage.getItem("rememberedUsername")
      if (rememberedName) {
        loginForm.username = rememberedName
      }

    } else if (res.code === 401) {
      //未登录或者Session失效
      tipMsg.value = res.msg
      message.warn("未登录或者Session失效")
      isLogin.value = false
      Object.assign(userInfo, {});
      loginForm.username=''
      loginForm.password=''
    }
  } catch (err) {
    tipMsg.value = '获取信息失败' + err.message
  }
}

//3.退出登录
const logout = async () => {
  message.destroy()
  try {
    const res = await request.get('/user/logout');
    if (res.code === 200) {
      tipMsg.value = res.msg
      isLogin.value = false
      Object.assign(userInfo, {})
      //清空登录表单
      loginForm.username = ''
      loginForm.password = ''
      loginForm.rememberMe = false
      //清除本地存储的用户名
      localStorage.removeItem("rememberedUsername")

      message.success("退出成功")
    }
  } catch (err) {
    tipMsg.value = '退出失败:' + err.message
  }
};

</script>


<style scoped>
button:disabled {
  cursor: not-allowed;
  background-color: #eee;
  color: #999;
  border: 1px solid #ccc;
}
</style>