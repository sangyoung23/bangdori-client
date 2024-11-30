import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faLock } from '@fortawesome/free-solid-svg-icons'
import { faPerson } from '@fortawesome/free-solid-svg-icons'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import styled from '@emotion/styled'

interface ATextareaProps {
    width?: string
    iconType?: 'user' | 'password' | 'search' | 'name'
    rows?: number
    cols?: number
    onChange?: (value: string) => void
    placeholder?: string
    maxLength?: number
    mb?: string
    disabled?: boolean
    label?: string
}

const TextareaWrapper = styled.div<{ width?: string; mb?: string }>`
    display: flex;
    flex-direction: column;
    width: ${props => props.width || '250px'};
    margin-bottom: ${props => props.mb || '0px'};
`

const TextareaLabel = styled.label`
    font-size: 14px;
    margin-bottom: 6px;
    color: gray;
    font-weight: 500;
`

const TextareaContainer = styled.div<{ disabled?: boolean }>`
    display: flex;
    align-items: center;
    border-radius: 10px;
    padding: 8px 12px;
    transition: box-shadow 0.3s ease, background-color 0.3s ease;
    cursor: ${props => (props.disabled ? 'not-allowed' : 'default')};
    opacity: ${props => (props.disabled ? 0.6 : 1)};
`

const TextareaIcon = styled.div<{ disabled?: boolean }>`
    margin-right: 8px;
    color: ${props => (props.disabled ? '#aaa' : '#888')};
    font-size: 16px;
    opacity: ${props => (props.disabled ? 0.5 : 1)};
`

const StyledTextarea = styled.textarea<{ disabled?: boolean }>`
    flex: 1;
    border: none;
    background-color: transparent;
    outline: none;
    font-size: 14px;
    color: ${props => (props.disabled ? '#999' : '#0c0707')};
    resize: none;  // textarea 크기 조정 비활성화
    height: auto;
    min-height: 80px;
`

const ATextarea: React.FC<ATextareaProps> = ({
    width = '250px',
    iconType,
    onChange,
    placeholder = '여기에 내용을 입력하세요.',
    maxLength,
    disabled = false,
    mb,
    label = '',
    rows = 4,
    cols = 50,
}) => {
    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
        if (disabled) return
        const parent = e.target.parentElement as HTMLElement
        //parent.style.boxShadow = '0 4px 8px rgba(0, 123, 255, 0.3)'
        //parent.style.border = '1px solid #007bff'
    }

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
        if (disabled) return
        const parent = e.target.parentElement as HTMLElement
        //parent.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)'
        parent.style.border = 'none'
    }

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (disabled) return
        if (onChange) {
            onChange(e.target.value)
        }
    }

    const renderIcon = () => {
        switch (iconType) {
            case 'search':
                return (
                    <TextareaIcon disabled={disabled}>
                        <FontAwesomeIcon icon={faMagnifyingGlass} />
                    </TextareaIcon>
                )
            case 'user':
                return (
                    <TextareaIcon disabled={disabled}>
                        <FontAwesomeIcon icon={faUser} />
                    </TextareaIcon>
                )
            case 'password':
                return (
                    <TextareaIcon disabled={disabled}>
                        <FontAwesomeIcon icon={faLock} />
                    </TextareaIcon>
                )
            case 'name':
                return (
                    <TextareaIcon disabled={disabled}>
                        <FontAwesomeIcon icon={faPerson} />
                    </TextareaIcon>
                )
            default:
                return null
        }
    }

    return (
        <TextareaWrapper width={width} mb={mb}>
            {label && <TextareaLabel>{label}</TextareaLabel>}
            <TextareaContainer disabled={disabled}>
                {renderIcon()}
                <StyledTextarea
                    placeholder={placeholder}
                    maxLength={maxLength}
                    disabled={disabled}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onChange={handleChange}
                    rows={rows}
                    cols={cols}
                />
            </TextareaContainer>
        </TextareaWrapper>
    )
}

export default ATextarea
