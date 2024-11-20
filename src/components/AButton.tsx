import styled from '@emotion/styled'
import React, { ReactNode } from 'react'

const Button = styled.button`
    position: relative;
    border: none;
    display: inline-block;
    padding: 8px 20px;
    border-radius: 10px;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
    text-decoration: none;
    font-weight: 600;
    transition: 0.25s;
    background-color: #ffffff;
    color: #000000;
    border: 1px solid #000000;

    &:hover {
        letter-spacing: 2px;
        transform: scale(1.1);
        cursor: pointer;
    }
`

interface AButtonPropsType {
    children?: ReactNode
    disabled?: boolean
    onClick?: () => void
}

const AButton = ({ children, disabled, onClick }: AButtonPropsType) => {
    return (
        <Button disabled={disabled} onClick={onClick}>
            {children}
        </Button>
    )
}

export default AButton
