// 该服务为 vercel serve跨域处理
const {
    createProxyMiddleware
} = require('http-proxy-middleware')

module.exports = (req, res) => {
    let target = ''

    // 代理目标地址
    // 这里使用 backend 主要用于区分 vercel serverless 的 api 路径
// xxxxx 替换为你跨域请求的服务器 如： http://baidu.com
    if (req.url.startsWith('/openai')) {
        target = 'https://api.openai.com'
    }
    if (req.url.startsWith('/brave')) {
        target = 'https://api.search.brave.com'
    }
    if (req.url.startsWith('/okx')) {
        target = 'https://www.okx.com'
    }
    if (req.url.startsWith('/anthropic')) {
        target = 'https://api.anthropic.com'
    }
    if (req.url.startsWith('/meta')) {
        target = 'https://api.meta.ai'
    }
    // 创建代理对象并转发请求
    createProxyMiddleware({
        target,
        changeOrigin: true,
        pathRewrite: {
            // 通过路径重写，去除请求路径中的 `/backend`
            // 例如 /backend/user/login 将被转发到 http://backend-api.com/user/login
            '^/openai/': '/',
            '^/brave/': '/',
            '^/okx/': '/',
            '^/anthropic/': '/',
            '^/meta/': '/'
        }
    })(req, res)
}