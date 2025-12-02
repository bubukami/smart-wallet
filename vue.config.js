// vue.config.js
const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  // 设置公共路径，根据你的仓库名调整
  publicPath: process.env.NODE_ENV === 'production'
    ? '/SmartWallet/' // 替换为你的仓库名
    : '/',
  
  // 配置输出目录
  outputDir: 'dist',
  
  // 配置静态资源路径
  assetsDir: 'assets',
  
  // 是否生成 source map
  productionSourceMap: false,
  
  // 开发服务器配置
  devServer: {
    port: 8080,
    host: 'localhost',
    open: true,
    hot: true,
    historyApiFallback: true
  }
})