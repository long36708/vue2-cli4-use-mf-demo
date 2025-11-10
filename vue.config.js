const path = require('path');

module.exports = {
    // 需要 babel 编译的三方依赖
    // babel-loader 默认忽略 node_modules 中的文件，需要在配置中添加
    // 添加 @module-federation/ 开头的依赖，因为它使用了es6语法，比如可选链运算符等
    transpileDependencies: [
        /@module-federation/,
    ],
    lintOnSave: false,
    configureWebpack: {
        resolve: {
            alias: {
                // 关键别名配置：确保 runtime-tools 的路径正确
                '@module-federation/runtime-tools/runtime': path.resolve(
                    __dirname,
                    'node_modules/@module-federation/runtime-tools/dist/runtime.cjs.cjs'
                ),
                // 确保 enhanced 的路径正确
                '@module-federation/enhanced/runtime': path.resolve(
                    __dirname,
                    'node_modules/@module-federation/enhanced/dist/src/runtime.js'
                ),
                // // 可选：为整个包设置别名
                // '@module-federation/runtime-tools': path.resolve(
                //     __dirname,
                //     'node_modules/@module-federation/runtime-tools'
                // ),
                // '@module-federation/enhanced': path.resolve(
                //     __dirname,
                //     'node_modules/@module-federation/enhanced'
                // )
            }
        }
    }
};