import styled from '@emotion/styled'
import React from 'react'
import AInput from 'components/Elements/AInput'
import AButton from 'components/Elements/AButton'
import logo from 'assets/img/logo.png'

const Wrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: #f7f7fa;
`
const Title = styled.h1`
    font-size: 48px;
    font-weight: 900;
    background: linear-gradient(45deg, #6a11cb 0%, #2575fc 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    letter-spacing: 2px;
    margin-bottom: 20px;
    text-align: center;
`

const Form = styled.form`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #ffffff;
    padding: 30px;
    border-radius: 30px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    width: 1000px;
    height: 700px;

    @media (max-width: 1024px) {
        flex-direction: column;
        width: 90%;
        height: auto;
        padding: 30px 15px;
    }
`

const LeftSection = styled.div`
    display: flex;
    flex-direction: column;
    gap: 30px;
    width: 45%;

    @media (max-width: 1024px) {
        width: 100%;
        margin-bottom: 30px;
    }
`

const RightSection = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 45%;
    height: 100%;

    @media (max-width: 1024px) {
        width: 100%;
    }
`

const Img = styled.img`
    max-width: 100%;
    max-height: 600px;
    object-fit: contain;
    border-radius: 15px;
`

const Login = () => {
    return (
        <Wrapper>
            <Form>
                <LeftSection>
                    <Title>Bangdori</Title>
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
                    <AButton>로그인</AButton>
                </LeftSection>
                <RightSection>
                    <Img src={logo} alt="logo" />
                </RightSection>
            </Form>
        </Wrapper>
    )
}

export default Login
