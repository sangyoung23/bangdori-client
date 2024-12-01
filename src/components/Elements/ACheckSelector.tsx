import styled from '@emotion/styled'
import React, { useState, useRef, useEffect } from 'react'
import { SelectObjectType } from 'types/select'

const SelectContainer = styled.div<{ mr?: string }>`
    position: relative;
    width: 150px;
    user-select: none;
    margin-right: ${props => props.mr || '0px'};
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
        border-right: 1px solid #000000;
        border-bottom: 1px solid #000000;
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
    gap: 8px;
    cursor: pointer;
    transition: background-color 0.2s;
    font-size: 14px;

    &:hover {
        background-color: #f5f5f5;
    }

    input[type='checkbox'] {
        width: 14px;
        height: 14px;
        cursor: pointer;
    }
`

interface MultiSelectProps {
    options: SelectObjectType[]
    onChange?: (selectedItems: string[]) => void
    placeholder?: string
    mr?: string
}

const ACheckSelector: React.FC<MultiSelectProps> = ({
    options,
    onChange,
    placeholder = '선택해주세요',
    mr,
}) => {
    const [isOpen, setIsOpen] = useState(false)
    const [selectedItems, setSelectedItems] = useState<string[]>([])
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

    const toggleOption = (value: string) => {
        const newSelectedItems = selectedItems.includes(value)
            ? selectedItems.filter(item => item !== value)
            : [...selectedItems, value]

        setSelectedItems(newSelectedItems)
        onChange?.(newSelectedItems)
    }

    const getDisplayText = () => {
        if (selectedItems.length === 0) return placeholder
        if (selectedItems.length === 1) {
            return options.find(opt => opt.value === selectedItems[0])?.text
        }
        return `${selectedItems.length}개 선택됨`
    }

    return (
        <SelectContainer ref={containerRef} mr={mr}>
            <SelectButton onClick={() => setIsOpen(!isOpen)} isOpen={isOpen}>
                {getDisplayText()}
            </SelectButton>

            {isOpen && (
                <DropdownList>
                    {options.map(option => (
                        <DropdownItem
                            key={option.value}
                            onClick={() => toggleOption(option.value)}
                        >
                            <input
                                type="checkbox"
                                checked={selectedItems.includes(option.value)}
                                onChange={() => toggleOption(option.value)}
                            />
                            {option.text}
                        </DropdownItem>
                    ))}
                </DropdownList>
            )}
        </SelectContainer>
    )
}

export default ACheckSelector
