<template>
  <div style="padding: 20px">
    <h2>Session/Cookie 示例</h2>

    <!--cookie操作-->
    <div style="margin: 20px 0;">
      <h3>cookie 操作</h3>
      <button @click="setCookie" style="margin-right: 10px">设置cookie</button>
      <button @click="getCookie">获取cookie</button>
      <div style="margin-right: 10px; padding: 10px;border: 1px solid #eeeeee">
        Cookie结果:{{ cookieResult }}
      </div>
    </div>

    <!--session操作-->
    <div style="margin: 20px 0;">
      <h3>session 操作</h3>
      <button @click="setSession" style="margin-right: 10px">设置session</button>
      <button @click="getSession">获取session</button>
      <button @click="destroySession">销毁session</button>
      <div style="margin-right: 10px; padding: 10px;border: 1px solid #eeeeee">
        session结果:{{ sessionResult }}
      </div>
    </div>

  </div>

</template>


<script setup>
import {ref} from "vue";
import request from "@/utils/request.js";

//存储cookie操作结果
const cookieResult = ref('')
//存储session操作结果
const sessionResult = ref('')

//1.设置cookie
const setCookie = async () => {
  try {
    const res = await request.get('set-cookie');
    cookieResult.value = JSON.stringify(res, null, 2)
  } catch (err) {
    cookieResult.value = '设置失败' + err.message
  }
};

//2.获取cookie
const getCookie = async () => {
  try {
    const res = await request.get('get-cookie');
    cookieResult.value = JSON.stringify(res, null, 2)
    console.log(res)
  } catch (err) {
    cookieResult.value = '获取失败' + err.message
  }
};

//3.设置session
const setSession = async () => {
  try {
    const res = await request.get('set-session');
    alert("已发送")
    sessionResult.value = JSON.stringify(res, null, 2)
  } catch (err) {
    sessionResult.value = '设置失败' + err.message
  }
};

//4.获取session
const getSession = async () => {
  try {
    const res = await request.get('get-session');
    alert("已发送")
    sessionResult.value = JSON.stringify(res, null, 2)
  } catch (err) {
    sessionResult.value = '获取失败' + err.message
  }
};

//4.销毁session
const destroySession = async () => {
  try {
    const res = await request.get('destroy-session');
    sessionResult.value = JSON.stringify(res, null, 2)
  } catch (err) {
    sessionResult.value = '销毁失败' + err.message
  }
};
</script>


<style scoped>
button {
  padding: 8px 16px;
  cursor: pointer;
}
</style>