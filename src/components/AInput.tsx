import React from 'react'

interface AInputProps {
    width?: string
    onChange?: (value: string) => void
    placeholder?: string
    maxLength?: number
    disabled?: boolean
}

const AInput: React.FC<AInputProps> = ({
    width = '250px',
    onChange,
    placeholder = '검색어를 입력하세요.',
    maxLength,
    disabled = false,
}) => {
    const styles = {
        container: {
            display: 'flex',
            alignItems: 'center',
            backgroundColor: disabled ? '#f0f0f0' : '#f7f7fa',
            borderRadius: '10px',
            padding: '8px 12px',
            boxShadow: disabled
                ? '0 1px 2px rgba(0, 0, 0, 0.05)'
                : '0 2px 4px rgba(0, 0, 0, 0.1)',
            width: width,
            transition: 'box-shadow 0.3s ease, background-color 0.3s ease',
            cursor: disabled ? 'not-allowed' : 'default',
            opacity: disabled ? 0.6 : 1,
        },
        icon: {
            marginRight: '8px',
            color: disabled ? '#aaa' : '#888',
            fontSize: '16px',
            opacity: disabled ? 0.5 : 1,
        },
        input: {
            flex: 1,
            border: 'none',
            backgroundColor: 'transparent',
            outline: 'none',
            fontSize: '14px',
            color: disabled ? '#999' : '#333',
            transition: 'color 0.3s ease',
            cursor: disabled ? 'not-allowed' : 'text',
        },
    }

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

    return (
        <div style={styles.container}>
            <i style={styles.icon}>&#128269;</i>
            <input
                style={styles.input}
                placeholder={placeholder}
                onFocus={handleFocus}
                onBlur={handleBlur}
                onChange={handleChange}
                maxLength={maxLength}
                disabled={disabled}
            />
        </div>
    )
}

export default AInput
