import { createProxyMiddleware } from 'http-proxy-middleware'
import { Application } from 'express'

// 이 설정 파일은 단순히 서버에 api 호출 시 cors 해결 해주기 위한 파일
// baseUrl endPoint 설정은 package.json에서 해줌

const setupProxy = (app: Application): void => {
    app.use(
        '/api',
        createProxyMiddleware({
            target: 'http://localhost:8080',
            changeOrigin: true,
        }),
    )
}

export default setupProxy
