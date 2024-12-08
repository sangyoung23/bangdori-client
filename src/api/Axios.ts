import axios from 'axios'
import { ApiResponse, APIResponse, QueryItem } from 'types/axios.type'
import { useCallback } from 'react'
import { useAlert } from 'components/Elements/Alert/Alert'
import { useUiStateStore } from 'store/UiState'

export const useAxios = () => {
    const setIsLoading = useUiStateStore(state => state.setIsLoading)
    const { open } = useAlert({
        icon: 'error',
        title: '예외 발생',
        text: '일시적인 장애가 발생했습니다. 잠시 후 다시 실행해주세요.',
    })

    const errorHandler = useCallback(
        (error: unknown) => {
            open()
            console.error(error)
        },
        [open],
    )

    const authHeaders = useCallback(() => {
        const token = sessionStorage.getItem('auth-token')
        return token ? { Authorization: token } : {}
    }, [])

    // 일반적인 POST 요청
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

    // FormData를 처리할 수 있는 POST 요청
    const postFormData = useCallback(
        async <T>(
            endpoint: string,
            formData: FormData,
        ): Promise<APIResponse<T>> => {
            setIsLoading(true)
            try {
                const response = await axios.post<ApiResponse<T>>(
                    endpoint,
                    formData,
                    {
                        headers: {
                            ...authHeaders(),
                        },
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

    const get = useCallback(
        async <T>(
            endpoint: string,
            queries: QueryItem[] = [],
        ): Promise<APIResponse<T>> => {
            setIsLoading(true)
            try {
                const params = queries.reduce((acc, query) => {
                    acc[query.key] = query.value
                    return acc
                }, {} as Record<string, string>)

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

    return { post, postFormData, get }
}
