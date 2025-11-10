const path = require('path');

module.exports = {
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
                // 可选：为整个包设置别名
                '@module-federation/runtime-tools': path.resolve(
                    __dirname,
                    'node_modules/@module-federation/runtime-tools'
                ),
                '@module-federation/enhanced': path.resolve(
                    __dirname,
                    'node_modules/@module-federation/enhanced'
                )
            }
        }
    }
};