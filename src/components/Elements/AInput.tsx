import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import { faPerson } from '@fortawesome/free-solid-svg-icons'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import styled from '@emotion/styled'

interface AInputProps {
    width?: string
    iconType?: 'user' | 'password' | 'search' | 'name'
    type?: 'text' | 'password' | 'email'
    onChange?: (value: string) => void
    placeholder?: string
    maxLength?: number
    mb?: string
    disabled?: boolean
    label?: string
}

const InputWrapper = styled.div<{ width?: string; mb?: string }>`
    display: flex;
    flex-direction: column;
    width: ${props => props.width || '250px'};
    margin-bottom: ${props => props.mb || '0px'};
`

const InputLabel = styled.label`
    font-size: 14px;
    margin-bottom: 6px;
    color: gray;
    font-weight: 500;
`

const InputContainer = styled.div<{ disabled?: boolean }>`
    display: flex;
    align-items: center;
    background-color: ${props => (props.disabled ? '#f0f0f0' : '#f7f7fa')};
    border-radius: 10px;
    padding: 8px 12px;
    box-shadow: ${props =>
        props.disabled
            ? '0 1px 2px rgba(0, 0, 0, 0.05)'
            : '0 2px 4px rgba(0, 0, 0, 0.1)'};
    transition: box-shadow 0.3s ease, background-color 0.3s ease;
    cursor: ${props => (props.disabled ? 'not-allowed' : 'default')};
    opacity: ${props => (props.disabled ? 0.6 : 1)};
`

const InputIcon = styled.div<{ disabled?: boolean }>`
    margin-right: 8px;
    color: ${props => (props.disabled ? '#aaa' : '#888')};
    font-size: 16px;
    opacity: ${props => (props.disabled ? 0.5 : 1)};
`

const StyledInput = styled.input<{ disabled?: boolean }>`
    flex: 1;
    border: none;
    background-color: transparent;
    outline: none;
    font-size: 14px;
    height: 28px;
    color: ${props => (props.disabled ? '#999' : '#0c0707')};
    transition: color 0.3s ease;
    cursor: ${props => (props.disabled ? 'not-allowed' : 'text')};
`

const AInput: React.FC<AInputProps> = ({
    width = '250px',
    iconType,
    onChange,
    type = 'text',
    placeholder = '검색어를 입력하세요.',
    maxLength,
    disabled = false,
    mb,
    label = '',
}) => {
    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
        if (disabled) return
        const parent = e.target.parentElement as HTMLElement
        parent.style.boxShadow = '0 4px 8px rgba(0, 123, 255, 0.3)'
        parent.style.border = '1px solid #007bff'
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        if (disabled) return
        const parent = e.target.parentElement as HTMLElement
        parent.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)'
        parent.style.border = 'none'
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (disabled) return
        if (onChange) {
            onChange(e.target.value)
        }
    }

    const renderIcon = () => {
        switch (iconType) {
            case 'search':
                return (
                    <InputIcon disabled={disabled}>
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </InputIcon>
                )
            case 'user':
                return (
                    <InputIcon disabled={disabled}>
                        <FontAwesomeIcon icon={faUser} />
                    </InputIcon>
                )
            case 'password':
                return (
                    <InputIcon disabled={disabled}>
                        <FontAwesomeIcon icon={faLock} />
                    </InputIcon>
                )
            case 'name':
                return (
                    <InputIcon disabled={disabled}>
                        <FontAwesomeIcon icon={faPerson} />
                    </InputIcon>
                )
            default:
                return null
        }
    }

    return (
        <InputWrapper width={width} mb={mb}>
            {label && <InputLabel>{label}</InputLabel>}
            <InputContainer disabled={disabled}>
                {renderIcon()}
                <StyledInput
                    type={type}
                    placeholder={placeholder}
                    maxLength={maxLength}
                    disabled={disabled}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onChange={handleChange}
                />
            </InputContainer>
        </InputWrapper>
    )
}

export default AInput
