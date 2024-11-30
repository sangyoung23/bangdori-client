import styled from '@emotion/styled'
import React, { useState, useRef, useEffect } from 'react'
import { SelectObjectType } from 'types/select'

const SelectContainer = styled.div`
    position: relative;
    width: 100%;
    user-select: none;
    margin : 0 2px;
`

const SelectButton = styled.div`
    padding: 8px 10px;
    border: 1px solid #ddd;
    border-radius: 6px;
    background-color: white;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 14px;

    &:hover {
        border-color: #999;
    }

    &::after {
        content: '';
        width: 6px;
        height: 6px;
        border-right: 1px solid #333;
        border-bottom: 1px solid #333;
        transform: rotate(45deg);
        margin-left: 8px;
        transition: transform 0.3s ease;
    }

    ${({ isOpen }: { isOpen: boolean }) =>
        isOpen &&
        `
        &::after {
            transform: rotate(-135deg);
        }
    `}
`

const DropdownList = styled.div`
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background-color: white;
    border: 1px solid #ddd;
    border-radius: 6px;
    margin-top: 4px;
    max-height: 180px;
    overflow-y: auto;
    z-index: 1000;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
`

const DropdownItem = styled.div`
    padding: 6px 8px;
    display: flex;
    align-items: center;
    cursor: pointer;
    transition: background-color 0.2s;
    font-size: 14px;

    &:hover {
        background-color: #f5f5f5;
    }
`

interface ASelectorProps {
    options: SelectObjectType[]
    onChange?: (option: SelectObjectType) => void
    placeholder?: string
    value?: string
}

const ASelector: React.FC<ASelectorProps> = ({
    options,
    onChange,
    placeholder = '선택해주세요',
    value,
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const getDisplayText = () => {
        if (!value) return placeholder
        const selectedOption = options.find(opt => opt.value === value)
        return selectedOption ? selectedOption.text : placeholder
    }

    const handleSelect = (option: SelectObjectType) => {
        onChange?.(option)
        setIsOpen(false)
    }

    return (
        <SelectContainer ref={containerRef}>
            <SelectButton onClick={() => setIsOpen(!isOpen)} isOpen={isOpen}>
                {getDisplayText()}
            </SelectButton>

            {isOpen && (
                <DropdownList>
                    {options.map(option => (
                        <DropdownItem
                            key={option.value}
                            onClick={() => handleSelect(option)}
                            style={{
                                backgroundColor:
                                    value === option.value
                                        ? '#f0f0f0'
                                        : 'transparent',
                            }}
                        >
                            {option.text}
                        </DropdownItem>
                    ))}
                </DropdownList>
            )}
        </SelectContainer>
    )
}

export default ASelector
