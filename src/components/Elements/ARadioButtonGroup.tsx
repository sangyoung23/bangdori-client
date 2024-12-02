import React, { useState } from 'react'
import styled from '@emotion/styled'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { SelectObjectType } from 'types/select'

interface ARadioButtonGroupProps {
    items: SelectObjectType[]
    // 초기 선택 값
    defaultValue?: SelectObjectType
    // 아이템 갯수에 맞게 설정 해주면 됨
    cols?: number
    w?: string
    p?: string
    designBorder?: string
    designBorderRight?: string
    bg?: string
    borderRight?: string
    disabled?: boolean
    designAlign?: string
    fontSize?: string
    onChange?: (selectedItem: SelectObjectType) => void // 선택 변경 시 실행
}

// Styled Components
const RadioButtonContainer = styled.div<{ w?: string; designAlign?: string }>`
    width: ${({ w }) => w || '100%'};
    display: flex;
    flex-wrap: wrap;
    gap: 3px 2px;
    text-align: ${({ designAlign }) => designAlign || 'center'};
    border-radius: 3px;
    box-sizing: border-box;
    user-select: none;
`

const RadioButtonItem = styled.div<{
    designBorder?: string
    bg?: string
    flex: string
    p?: string
    designAlign?: string
    designBorderRight?: string
    borderRight?: string
    disabled?: boolean
    fontSize?: string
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
    font-size: ${({ fontSize }) => fontSize || '1rem'}; 
    color: #000;

    &:last-child {
        border-right: ${({ borderRight }) => borderRight || 'none'};
    }
`

const RadioIcon = styled.span<{ selected?: boolean }>`
    width: 13px;
    height: 13px;
    border: 1px solid gray;
    border-radius: 50%;
    background-color: ${({ selected }) => (selected ? '#5047c1' : '#ffffff')};
    margin-right: 5px;
    display: flex;
    justify-content: center;
    align-items: center;

    &::after {
        content: '';
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background-color: ${({ selected }) => (selected ? '#ffffff' : 'transparent')};
    }
`

// Component
const ARadioButtonGroup: React.FC<ARadioButtonGroupProps> = ({
    items,
    defaultValue,
    cols,
    w = '100%',
    p = '0px',
    designBorder = 'none',
    designBorderRight = '1px solid #ccd2e1',
    bg = '#ffffff',
    borderRight = 'none',
    disabled = false,
    designAlign = 'center',
    fontSize ='1rem',
    onChange,
}) => {
    const [selectedValue, setSelectedValue] = useState<SelectObjectType | null>(defaultValue || null)

    const flex = cols
        ? `0 0 calc((100% - ${cols - 1} * 2px) / ${cols})`
        : '1 1 0'

    const handleClick = (value: string) => {
        if (disabled) return

        // 클릭한 항목의 객체 찾기
        const clickedItem = items.find(item => item.value === value)
        if (!clickedItem) return

        setSelectedValue(clickedItem)
        if (onChange) {
            onChange(clickedItem)
        }
    }
    return (
        <RadioButtonContainer w={w} designAlign={designAlign}>
            {items.map(item => (
                <RadioButtonItem
                    key={item.value}
                    onClick={() => handleClick(item.value)}
                    designBorder={designBorder}
                    bg={bg}
                    flex={flex}
                    p={p}
                    designAlign={designAlign}
                    designBorderRight={designBorderRight}
                    borderRight={borderRight}
                    disabled={disabled}
                    fontSize={fontSize}
                >
                    <RadioIcon selected={selectedValue?.value === item.value} />
                    <span>{item.text}</span>
                </RadioButtonItem>
            ))}
        </RadioButtonContainer>
    )
}

export default ARadioButtonGroup
