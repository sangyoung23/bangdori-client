import { useCallback } from 'react'
import axios from 'axios'
import { useAlert } from 'components/Elements/Alert'
import { useUiStateStore } from 'store/UiState'

interface APIResponse<T> {
    valid: boolean
    result?: T
    message?: string
}

interface ApiResponse<T> {
    STATUS: string
    RESULT: T
    MESSAGE: any
}

export interface QueryItem {
    key: string
    value: string
}

export const useAxios = () => {
    const setIsLoading = useUiStateStore(state => state.setIsLoading)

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
        async <T>(endpoint: string, body: object): Promise<APIResponse<T>> => {
            setIsLoading(true)
            try {
                const response = await axios.post<ApiResponse<T>>(
                    endpoint,
                    body,
                    {
                        headers: { ...authHeaders() },
                    },
                )
                return {
                    valid: response.data.STATUS === '200',
                    result: response.data.RESULT,
                    message: response.data.MESSAGE,
                }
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
        async <T>(
            endpoint: string,
            queries: QueryItem[] = [],
        ): Promise<APIResponse<T>> => {
            try {
                const params = queries.reduce((acc, query) => {
                    acc[query.key] = query.value
                    return acc
                }, {} as Record<string, string>)

                console.log('Request:', endpoint, params) // 요청 로그 추가
                const response = await axios.get<ApiResponse<T>>(endpoint, {
                    params,
                })
                console.log('Response:', response) // 응답 로그 추가

                return {
                    valid: response.data.STATUS === '200',
                    result: response.data.RESULT,
                    message: response.data.MESSAGE,
                }
            } catch (error) {
                console.error('Error:', error) // 에러 로그 추가
                errorHandler(error)
                return { valid: false }
            }
        },
        [errorHandler],
    )

    return { post, get }
}
