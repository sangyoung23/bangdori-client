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

    // 로그인 요청일 경우 Authorization 헤더를 비우고, 그 외 요청에서 토큰을 추가하는 함수
    const authHeaders = useCallback((isLoginRequest = false) => {
        if (isLoginRequest) {
            return {}
        }

        let token = sessionStorage.getItem('auth-token')

        if (!token) {
            return {}
        }
        token = token.replace(/"/g, '')
        return { Authorization: `Bearer ${token}` }
    }, [])

    // 일반적인 POST 요청
    const post = useCallback(
        async <T>(
            endpoint: string,
            body: object,
            isLoginRequest = false,
        ): Promise<APIResponse<T>> => {
            setIsLoading(true)
            try {
                const response = await axios.post<ApiResponse<T>>(
                    endpoint,
                    body,
                    {
                        headers: { ...authHeaders(isLoginRequest) },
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
            isLoginRequest = false,
        ): Promise<APIResponse<T>> => {
            setIsLoading(true)
            try {
                const response = await axios.post<ApiResponse<T>>(
                    endpoint,
                    formData,
                    {
                        headers: {
                            ...authHeaders(isLoginRequest),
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
            isLoginRequest = false,
        ): Promise<APIResponse<T>> => {
            setIsLoading(true)
            try {
                const params = queries.reduce((acc, query) => {
                    acc[query.key] = query.value
                    return acc
                }, {} as Record<string, string>)

                const response = await axios.get<ApiResponse<T>>(endpoint, {
                    params,
                    headers: { ...authHeaders(isLoginRequest) }, // 로그인 요청에서는 Authorization 제외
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
        [authHeaders, errorHandler],
    )

    return { post, postFormData, get }
}
