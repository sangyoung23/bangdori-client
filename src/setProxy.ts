import { createProxyMiddleware } from 'http-proxy-middleware'
import { Application } from 'express'

const apiTarget = process.env.REACT_APP_API_URL || 'http://localhost:8080'
const apiPrefix = process.env.REACT_APP_API_PREFIX || '/api'

const setupProxy = (app: Application): void => {
    app.use(
        apiPrefix,
        createProxyMiddleware({
            target: apiTarget,
            changeOrigin: true,
            pathRewrite: path => path,
        }),
    )
}

export default setupProxy
