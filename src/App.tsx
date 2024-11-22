import React, { useState } from 'react'
import Loader from 'components/Loader'
import 'App.css'
import { useAxios } from 'api/Axios'
import AButton from 'components/AButton'
import ACheckSelector from 'components/ACheckSelector'
import ASelector from 'components/ASelector'
import AInput from 'components/AInput'
import AInputRange from 'components/AInputRange'
import Grid from 'components/Grid/Grid'
import { SelectObjectType } from 'types/select'

// TODO
// 1. data grid 공통 컴포넌트 개발하기

// 작업 목록
// 1. AInputRange 공통 컴포넌트 개발완료
// 2. ag-grid 라이브러리 공통 컴포넌트 개발중

// #3F52FF
// #FF9900
// #000000
// #717171
// #F7F7FA
// #FFFFFF

const App = () => {
    const { get } = useAxios()

    const onClickBtn = async () => {
        const { valid } = await get('/api/test')

        if (valid) {
            console.log('success')
        } else {
            console.log('error')
        }
    }

    const selectOptions = [
        { value: '1', text: '옵션 1' },
        { value: '2', text: '옵션 2' },
        { value: '3', text: '옵션 3' },
    ]

    const handleChange = (selected: string[]) => {
        console.log('select change', selected)
    }

    const [setVar, setSelVar] = useState<string>('')

    const options = [
        { value: '1', text: '옵션 1' },
        { value: '2', text: '옵션 2' },
        { value: '3', text: '옵션 3' },
        { value: '4', text: '옵션 4' },
        { value: '5', text: '옵션 5' },
    ]

    const handleSel = (option: SelectObjectType) => {
        console.log(option, 'value')
        setSelVar(option.value)
    }

    const handleOnChange = (value: string) => {
        console.log(value, 'dzdzdzdz')
    }

    const handleRangeChange = (range: { min: number; max: number }) => {
        console.log(range, 'range')
    }

    return (
        <div className="App">
            <Loader />
            <AButton onClick={onClickBtn}>등록</AButton>
            <ACheckSelector
                options={selectOptions}
                onChange={handleChange}
                placeholder="선택해주세요"
            />
            <ASelector
                options={options}
                onChange={handleSel}
                value={setVar}
                placeholder="선택해주세요"
            />
            <AInput
                width="250px"
                onChange={handleOnChange}
                placeholder="ㅋㅋㅋ테스트"
                maxLength={5}
            />

            <AInputRange
                min={0}
                max={100000}
                step={50}
                onChange={handleRangeChange}
            />

            <Grid />
        </div>
    )
}

export default App
