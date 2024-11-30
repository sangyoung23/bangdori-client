import styled from '@emotion/styled'
import React, { ReactNode } from 'react'

const Button = styled.button<{ btnType?: string }>`
    position: relative;
    border: none;
    height: 42px;
    display: inline-block;
    padding: 8px 30px;
    border-radius: 10px;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
    text-decoration: none;
    font-weight: 600;
    font-size: 13px;
    transition: 0.25s;
    background-color: ${({ btnType }) =>
        btnType === 'close' ? '#FBFBFB' : '#5245cfde'};
    color: ${({ btnType }) => (btnType === 'close' ? '#000000' : '#ffffff')};

    &:hover {
        transform: scale(1.1);
        cursor: pointer;
    }
`

interface AButtonPropsType {
    btnType?: 'normal' | 'close'
    children?: ReactNode
    disabled?: boolean
    onClick?: () => void
}

const AButton = ({
    btnType = 'normal',
    children,
    disabled,
    onClick,
}: AButtonPropsType) => {
    return (
        <Button btnType={btnType} disabled={disabled} onClick={onClick}>
            {children}
        </Button>
    )
}

export default AButton
