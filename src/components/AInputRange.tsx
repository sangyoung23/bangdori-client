import React, { useState } from 'react'

interface PriceRangeProps {
    min?: number
    max?: number
    onChange?: (range: { min: number; max: number }) => void
}

const AInputRange: React.FC<PriceRangeProps> = ({
    min = 0,
    max = 100000,
    onChange,
}) => {
    const [minPrice, setMinPrice] = useState(min)
    const [maxPrice, setMaxPrice] = useState(max)

    const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newMinPrice = Number(e.target.value)

        if (newMinPrice <= maxPrice) {
            setMinPrice(newMinPrice)
            onChange?.({ min: newMinPrice, max: maxPrice })
        }
    }

    const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newMaxPrice = Number(e.target.value)

        if (newMaxPrice >= minPrice) {
            setMaxPrice(newMaxPrice)
            onChange?.({ min: minPrice, max: newMaxPrice })
        }
    }

    return (
        <div className="w-full p-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>최소 가격: {minPrice.toLocaleString()}원</span>
                <span>최대 가격: {maxPrice.toLocaleString()}원</span>
            </div>

            <div className="relative w-full h-2 bg-gray-200 rounded-full">
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={minPrice}
                    onChange={handleMinChange}
                    className="absolute top-0 w-full h-full appearance-none bg-transparent"
                    style={{
                        zIndex: 10,
                    }}
                />
                <input
                    type="range"
                    min={min}
                    max={max}
                    value={maxPrice}
                    onChange={handleMaxChange}
                    className="absolute top-0 w-full h-full appearance-none bg-transparent"
                    style={{
                        zIndex: 10,
                    }}
                />
            </div>
        </div>
    )
}

export default AInputRange
