import { useState, useCallback } from 'react'
import axios from 'axios'
import { useAlert } from 'components/Alert'

interface APIResponse<T> {
    valid: boolean
    result?: T
}

export const useAxios = () => {
    // 로딩 스피너를 위한 상태
    const [isLoading, setIsLoading] = useState(false)

    // 공통 에러 핸들러 함수
    const errorHandler = useCallback((error: unknown) => {
        const { open } = useAlert({
            icon: 'error',
            title: '예외 발생',
            text: '일시적인 장애가 발생했습니다. 잠시 후 다시 실행해주세요.',
        })
        console.error(error)
        open()
    }, [])

    // api 호출 시 header에 보내줄 토근
    const authHeaders = useCallback(() => {
        const token = sessionStorage.getItem('auth-token')
        return token ? { Authorization: token } : {}
    }, [])

    // post 호출
    const post = useCallback(
        async <T,>(endpoint: string, body: object): Promise<APIResponse<T>> => {
            setIsLoading(true)
            try {
                const response = await axios.post<T>(endpoint, body, {
                    headers: { ...authHeaders() },
                })
                return { valid: true, result: response.data }
            } catch (error) {
                errorHandler(error)
                return { valid: false }
            } finally {
                setIsLoading(false)
            }
        },
        [authHeaders, errorHandler],
    )

    // get 호출
    const get = useCallback(
        async <T,>(
            endpoint: string,
            queries: Record<string, string> = {},
        ): Promise<APIResponse<T>> => {
            setIsLoading(true)
            try {
                const response = await axios.get<T>(endpoint, {
                    params: queries,
                    headers: authHeaders(),
                })
                return { valid: true, result: response.data }
            } catch (error) {
                errorHandler(error)
                return { valid: false }
            } finally {
                setIsLoading(false)
            }
        },
        [authHeaders, errorHandler],
    )

    return { post, get, isLoading }
}
