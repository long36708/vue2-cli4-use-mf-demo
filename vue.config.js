const path = require('path');

module.exports = {
    transpileDependencies: [
        '@module-federation/runtime-tools',
        '@module-federation/enhanced',
        '@module-federation/enhanced/runtime',
        '@module-federation/runtime-core',
    ],
    lintOnSave: false,
    configureWebpack: {
        module: {
            rules: [
                {
                    test: /\.js$/,
                    include: [
                        path.resolve(__dirname, 'src'),
                        // 显式包含需要转译的模块
                        path.resolve(__dirname, 'node_modules/@module-federation'),
                        path.resolve(__dirname, 'node_modules/@module-federation/runtime-core'),
                    ],
                    use: {
                        loader: 'babel-loader',
                        options: {
                            presets: [
                                ['@babel/preset-env', {
                                    targets: {
                                        browsers: ['> 1%', 'last 2 versions', 'not dead'],
                                    },
                                    // 启用所有必要的插件
                                    include: [
                                        '@babel/plugin-proposal-optional-chaining',
                                        '@babel/plugin-proposal-nullish-coalescing-operator',
                                    ],
                                }],
                            ]
                        },
                    },
                },
            ],
        },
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