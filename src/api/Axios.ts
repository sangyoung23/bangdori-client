import { useCallback } from 'react'
import axios from 'axios'
import { useAlert } from 'components/Elements/Alert'
import { useUiStateStore } from 'store/UiState'

export interface ApiResult<T> {
    LIST: T[]
    [key: string]: any
}

interface ApiResponse<T> {
    STATUS: string
    RESULT: ApiResult<T>
    MESSAGE: any
}

interface APIResponse<T> {
    valid: boolean
    result?: ApiResult<T>
    message?: string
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
            setIsLoading(true)
            try {
                const params = queries.reduce(
                    (acc, query) => {
                        acc[query.key] = query.value
                        return acc
                    },
                    {} as Record<string, string>,
                )

                const response = await axios.get<ApiResponse<T>>(endpoint, {
                    params,
                })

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
        [errorHandler],
    )

    return { post, get }
}
