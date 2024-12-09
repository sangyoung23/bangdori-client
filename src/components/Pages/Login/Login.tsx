import AInput from 'components/Elements/AInput/AInput'
import AButton from 'components/Elements/AButton/AButton'
import logo from 'assets/img/logo.png'
import bangdori from 'assets/img/방도리로고.png'

import {
    Wrapper,
    Logo,
    Form,
    LeftSection,
    RightSection,
    Img,
    LoginBtnDiv,
} from './Login.styles'

const Login = () => {
    return (
        <Wrapper>
            <Form>
                <LeftSection>
                    <Logo src={bangdori} alt="logo" />
                    <AInput
                        label="아이디"
                        type="text"
                        iconType="user"
                        width="100%"
                        placeholder="아이디를 입력 해주세요."
                    />
                    <AInput
                        label="비밀번호"
                        type="password"
                        iconType="password"
                        width="100%"
                        placeholder="비밀번호를 입력 해주세요."
                    />
                    <LoginBtnDiv>
                        <AButton>로그인</AButton>
                    </LoginBtnDiv>
                </LeftSection>
                <RightSection>
                    <Img src={logo} alt="logo" />
                </RightSection>
            </Form>
        </Wrapper>
    )
}

export default Login
