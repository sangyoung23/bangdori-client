import React, { useState } from 'react'
import styled from '@emotion/styled'

interface RangeContainerProps {
    width?: string
}

const RangeContainer = styled.div<RangeContainerProps>`
    width: ${({ width }) => width || '100%'};
    position: relative;
    padding: 10px 0;
`

const Slider = styled.input`
    position: absolute;
    width: 100%;
    height: 4px;
    background: transparent;
    -webkit-appearance: none;

    &::-webkit-slider-thumb {
        width: 16px;
        height: 16px;
        background-color: #007bff;
        border-radius: 50%;
        cursor: pointer;
        position: relative;
        z-index: 3;
        border: 2px solid white; /* 테두리 추가 */
        transition: transform 0.2s ease;
    }

    &::-webkit-slider-thumb:hover {
        transform: scale(1.2);
    }

    &::-webkit-slider-thumb::before {
        content: '';
        position: absolute;
        width: 24px;
        height: 24px;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background-color: transparent;
        border-radius: 50%;
        z-index: -1;
    }
`

const Track = styled.div`
    position: absolute;
    width: 100%;
    height: 4px;
    background: #ddd;
    border-radius: 5px;
`

const Highlight = styled.div<{ left: number; right: number }>`
    position: absolute;
    height: 4px;
    background-color: #007bff;
    border-radius: 5px;
    left: ${({ left }) => `${left}%`};
    right: ${({ right }) => `${right}%`};
`

const LabelContainer = styled.div<RangeContainerProps>`
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
    font-size: 14px;
    color: #555;
    width: ${({ width }) => width || '300px'};
`

interface DualRangeProps {
    min: number
    max: number
    step?: number
    width?: string
    onChange?: (range: { min: number; max: number }) => void
}

const AInputRange: React.FC<DualRangeProps> = ({
    min,
    max,
    step = 1,
    width,
    onChange,
}) => {
    const [minValue, setMinValue] = useState(min)
    const [maxValue, setMaxValue] = useState(max)

    const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Math.min(Number(e.target.value), maxValue - step)
        setMinValue(value)
        onChange?.({ min: value, max: maxValue })
    }

    const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = Math.max(Number(e.target.value), minValue + step)
        setMaxValue(value)
        onChange?.({ min: minValue, max: value })
    }

    const calculateLeft = () => ((minValue - min) / (max - min)) * 100
    const calculateRight = () => 100 - ((maxValue - min) / (max - min)) * 100

    return (
        <div>
            <RangeContainer width={width}>
                <Track />
                <Highlight left={calculateLeft()} right={calculateRight()} />
                <Slider
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={minValue}
                    onChange={handleMinChange}
                />
                <Slider
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={maxValue}
                    onChange={handleMaxChange}
                />
            </RangeContainer>
            <LabelContainer width={width}>
                <span>최소 가격: {minValue.toLocaleString()}만원</span>
                <span>최대 가격: {maxValue.toLocaleString()}만원</span>
            </LabelContainer>
        </div>
    )
}

export default AInputRange
