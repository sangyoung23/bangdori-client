import React from 'react'
import Loader from 'components/Loader'
import 'App.css'
import { useAxios } from 'api/Axios'
import AButton from 'components/AButton'
import ACheckSelector from 'components/ACheckSelector'
import ASelector from 'components/ASelector'
import AInput from 'components/AInput'

// 작업 목록
// 1. zustand 전역 store 생성
// 2. proxy 설정
// 3. AButton 공통 컴포넌트 생성
// 4. 전역 스타일 설정
// 5. selectBox 공통 컴포넌트 생성 및 SelectObjectType 전역 타입 생성
// 6. AInput 공통 컴포넌트 개발중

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
            <AInput />
        </div>
    )
}

export default App
