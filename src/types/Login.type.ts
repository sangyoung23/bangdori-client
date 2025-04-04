export interface LoginResponse {
    userNo: number
    userId: string
    username: string
    token: string
    corpNo: number
}

export interface LoginFormData {
    id: string
    password: string
}
