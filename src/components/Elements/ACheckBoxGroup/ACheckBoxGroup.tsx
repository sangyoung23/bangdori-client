import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { SelectObjectType } from 'types/select'
import { ACheckBoxGroupProps } from 'types/aCheckBoxGroup.type'
import {
    CheckBoxContainer,
    CheckBoxItem,
    RadioIcon,
} from './ACheckBoxGroup.styles'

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
        useState<SelectObjectType[]>(defaultValues)

    const flex = cols
        ? `0 0 calc((100% - ${cols - 1} * 2px) / ${cols})`
        : '1 1 0'

    // 각 행에서 마지막 항목을 판단하는 함수
    const isLastInRow = (index: number) => {
        if (!cols) return false

        // 몇 번째 줄에 속하는지 계산
        // const rowIndex = Math.floor(index / cols)

        // 해당 줄에서 마지막 항목인지 확인
        return (index + 1) % cols === 0
    }

    // 마지막 행의 아이템 여부 확인
    const isLastRowItem = (index: number) => {
        if (!cols) return false
        const totalRows = Math.ceil(items.length / cols) // 전체 행 수
        const lastRowStartIndex = (totalRows - 1) * cols // 마지막 행의 시작 인덱스
        return index >= lastRowStartIndex
    }

    const handleClick = (value: string) => {
        if (disabled) return

        // 클릭한 항목의 객체 찾기
        const clickedItem = items.find(item => item.value === value)
        if (!clickedItem) return

        // 선택된 객체 리스트 업데이트
        const isSelected = selectedValues.some(item => item.value === value)
        const updatedValues = isSelected
            ? selectedValues.filter(item => item.value !== value) // 선택 해제
            : [...selectedValues, clickedItem] // 선택 추가

        setSelectedValues(updatedValues)
        if (onChange) {
            onChange(updatedValues)
        }
    }

    return (
        <CheckBoxContainer w={w} designAlign={designAlign}>
            {items.map((item, index) => (
                <CheckBoxItem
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
                    isLastInRow={isLastInRow(index)} // 마지막 항목 체크
                    isLastRowItem={isLastRowItem(index)} // 마지막 행의 항목 체크
                >
                    {selectedValues.some(item => item.value === item.value) && (
                        <FontAwesomeIcon
                            style={{ color: '#5047c1', marginRight: '5px' }}
                            icon={faCheck}
                        />
                    )}
                    {showRadio &&
                        !selectedValues.some(
                            item => item.value === item.value,
                        ) && <RadioIcon />}
                    <span>{item.text}</span>
                </CheckBoxItem>
            ))}
        </CheckBoxContainer>
    )
}

export default ACheckBoxGroup
