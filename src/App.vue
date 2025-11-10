<template>
  <div id="app">
    <img alt="Vue logo" src="./assets/logo.png">
<!--    <HelloWorld msg="Welcome to Your Vue.js App"/>-->
    <VueButton/>
  </div>
</template>

<script>
import HelloWorld from './components/HelloWorld.vue'
// import { loadRemote } from '@module-federation/enhanced/runtime';
// import { loadRemote } from '@module-federation/enhanced/dist/runtime';
// import enhanced from '@module-federation/enhanced';
// const {loadRemote} = enhanced.runtime

// loadRemote('remote1');

// 如果没有使用构建插件，那么可以创建新的实例，并注册模块
import { createInstance } from '@module-federation/enhanced/runtime';

const mf = createInstance({
  name: 'mf_host',
  remotes: [
    {
      name: 'remote1',
      alias: 'remote-1',
      entry: 'http://localhost:9000/mf-manifest.json',
    }
  ]
});

const VueButton = ()=>mf.loadRemote('vue2App/Button')
export default {
  name: 'App',
  components: {
    HelloWorld,
    VueButton
  }
}
</script>

<style>
#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
