import React from 'react'
import Loader from 'components/Loader'
import 'App.css'
import { useAxios } from 'api/Axios'
import AButton from 'components/AButton'
import ACheckSelector from 'components/ACheckSelector'
import ASelector from 'components/ASelector'
import AInput from 'components/AInput'
import AInputRange from 'components/AInputRange'

// TODO
// 1. ASelector 선택 시 선택한 값 안보임 박스에
// 2. AInputRange input 2개 말고 하나로 구현

// 작업 목록
// 1. AInput 공통 컴포넌트 개발 완료
// 2. AInputRange 공통 컴포넌트 개발

// #3F52FF
// #FF9900
// #000000
// #717171
// #F7F7FA
// #FFFFFF

interface Option {
    value: string
    text: string
}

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

    // const [selectedValue, setSelectedValue] = useState('')

    const options = [
        { value: '1', text: '옵션 1' },
        { value: '2', text: '옵션 2' },
        { value: '3', text: '옵션 3' },
        { value: '4', text: '옵션 4' },
        { value: '5', text: '옵션 5' },
    ]

    const setSelectedValue = (option: Option) => {
        console.log(option, 'value')
    }

    const handleOnChange = (value: string) => {
        console.log(value, 'dzdzdzdz')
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
                onChange={setSelectedValue}
                placeholder="선택해주세요"
            />
            <AInput
                width="250px"
                onChange={handleOnChange}
                placeholder="ㅋㅋㅋ테스트"
                maxLength={5}
            />

            <AInputRange />
        </div>
    )
}

export default App
