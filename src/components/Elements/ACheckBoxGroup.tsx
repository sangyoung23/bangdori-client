import React, { useState } from 'react'
import styled from '@emotion/styled'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'

interface CheckData {
    id: number
    label: string
}

interface ACheckBoxGroupProps {
    items: CheckData[]
    // 초기 선택 값
    defaultValues?: CheckData[]
    // 아이템 갯수에 맞게 설정 해주면 됨
    cols?: number
    w?: string
    p?: string
    designBorder?: string
    designBorderRight?: string
    bg?: string
    borderRight?: string
    disabled?: boolean
    showRadio?: boolean
    designAlign?: string
    onChange?: (selectedItems: CheckData[]) => void // 선택 변경 시 실행
}

// Styled Components
const CheckBoxContainer = styled.div<{ w?: string; designAlign?: string }>`
    width: ${({ w }) => w || '100%'};
    display: flex;
    flex-wrap: wrap;
    gap: 3px 2px;
    text-align: ${({ designAlign }) => designAlign || 'center'};
    border-radius: 3px;
    box-sizing: border-box;
    user-select: none;
`

const CheckBoxItem = styled.div<{
    designBorder?: string
    bg?: string
    flex: string
    p?: string
    designAlign?: string
    designBorderRight?: string
    borderRight?: string
    disabled?: boolean
}>`
    border: ${({ designBorder }) => designBorder || 'none'};
    background: ${({ bg }) => bg || '#ffffff'};
    flex: ${({ flex }) => flex};
    padding: ${({ p }) => p || '0px'};
    display: flex;
    justify-content: ${({ designAlign }) => designAlign || 'center'};
    align-items: center;
    border-right: ${({ designBorderRight }) =>
        designBorderRight || '1px solid #ccd2e1'};
    cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
    opacity: ${({ disabled }) => (disabled ? '0.5' : '1')};
    font-size: 15px;
    color: #000;

    &:last-child {
        border-right: ${({ borderRight }) => borderRight || 'none'};
    }
`

const RadioIcon = styled.span`
    width: 13px;
    height: 13px;
    border: 1px solid gray;
    border-radius: 50%;
    background-color: #ffffff;
    margin-right: 5px;
`

// Component
const ACheckBoxGroup: React.FC<ACheckBoxGroupProps> = ({
    items,
    defaultValues = [],
    cols,
    w = '100%',
    p = '0px',
    designBorder = 'none',
    designBorderRight = '1px solid #ccd2e1',
    bg = '#ffffff',
    borderRight = 'none',
    disabled = false,
    showRadio = true,
    designAlign = 'center',
    onChange,
}) => {
    const [selectedValues, setSelectedValues] =
        useState<CheckData[]>(defaultValues)

    const flex = cols
        ? `0 0 calc((100% - ${cols - 1} * 2px) / ${cols})`
        : '1 1 0'

    const handleClick = (id: number) => {
        if (disabled) return

        // 클릭한 항목의 객체 찾기
        const clickedItem = items.find(item => item.id === id)
        if (!clickedItem) return

        // 선택된 객체 리스트 업데이트
        const isSelected = selectedValues.some(value => value.id === id)
        const updatedValues = isSelected
            ? selectedValues.filter(value => value.id !== id) // 선택 해제
            : [...selectedValues, clickedItem] // 선택 추가

        setSelectedValues(updatedValues)
        if (onChange) {
            onChange(updatedValues)
        }
    }

    return (
        <CheckBoxContainer w={w} designAlign={designAlign}>
            {items.map(item => (
                <CheckBoxItem
                    key={item.id}
                    onClick={() => handleClick(item.id)}
                    designBorder={designBorder}
                    bg={bg}
                    flex={flex}
                    p={p}
                    designAlign={designAlign}
                    designBorderRight={designBorderRight}
                    borderRight={borderRight}
                    disabled={disabled}
                >
                    {selectedValues.some(value => value.id === item.id) && (
                        <FontAwesomeIcon
                            style={{ color: '#5047c1', marginRight: '5px' }}
                            icon={faCheck}
                        />
                    )}
                    {showRadio &&
                        !selectedValues.some(value => value.id === item.id) && (
                            <RadioIcon />
                        )}
                    <span>{item.label}</span>
                </CheckBoxItem>
            ))}
        </CheckBoxContainer>
    )
}

export default ACheckBoxGroup
