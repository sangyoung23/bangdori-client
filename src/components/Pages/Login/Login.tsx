import AInput from 'components/Elements/AInput/AInput'
import AButton from 'components/Elements/AButton/AButton'
import logo from 'assets/img/bangtori.png'
import logo2 from 'assets/img/bangdoriLogo.png'

import {
    Wrapper,
    Logo,
    Form,
    LeftSection,
    RightSection,
    Img,
    LoginBtnDiv,
} from './Login.styles'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAxios } from 'api/Axios'
import { useAlert } from 'components/Elements/Alert/Alert'
import { useSession } from 'api/Session'

interface LoginResponse {
    userNo: number
    userId: string
    username: string
    token: string
}

interface LoginFormData {
    id: string
    password: string
}

const Login = () => {
    const [formData, setFormData] = useState<LoginFormData>({
        id: '',
        password: '',
    })

    const { post } = useAxios()
    const { setSession } = useSession()
    const navigate = useNavigate()

    const errorAlert = useAlert({
        icon: 'error',
        title: '알림',
        text: '아이디와 비밀번호를 다시 확인해주세요.',
    })

    const successAlert = useAlert({
        icon: 'success',
        title: '알림',
        text: '로그인 되었습니다.',
    })

    const handleInputChange =
        (field: keyof LoginFormData) => (value: string) => {
            setFormData(prev => ({
                ...prev,
                [field]: value,
            }))
        }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            const response = await post<LoginResponse>(
                '/api/user/login',
                {
                    id: formData.id,
                    password: formData.password,
                },
                true,
            )

            if (response.valid && response.result) {
                saveUserSession(response.result as unknown as LoginResponse)

                successAlert.open(() => {
                    navigate('/home')
                })
            } else {
                errorAlert.open()
            }
        } catch (error) {
            console.error('로그인 에러:', error)
            errorAlert.open()
        }
    }

    const saveUserSession = (userData: LoginResponse) => {
        setSession('auth-token', userData.token)
        setSession('username', userData.username)
        setSession('userId', userData.userId)
        setSession('userNo', userData.userNo)
    }

    return (
        <Wrapper>
            <Form onSubmit={handleSubmit}>
                <LeftSection>
                    <Logo src={logo2} alt="방도리로고" />
                    <AInput
                        onChange={handleInputChange('id')}
                        label="아이디"
                        type="text"
                        iconType="user"
                        width="100%"
                        placeholder="아이디를 입력 해주세요."
                    />
                    <AInput
                        onChange={handleInputChange('password')}
                        label="비밀번호"
                        type="password"
                        iconType="password"
                        width="100%"
                        placeholder="비밀번호를 입력 해주세요."
                    />
                    <LoginBtnDiv>
                        <AButton type="submit">로그인</AButton>
                    </LoginBtnDiv>
                </LeftSection>
                <RightSection>
                    <Img src={logo} alt="방토리 이미지" />
                </RightSection>
            </Form>
        </Wrapper>
    )
}

export default Login
