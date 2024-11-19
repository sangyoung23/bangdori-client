import React from 'react'
import { useAlert } from 'components/Alert'
import { Loader } from 'components/Loader'
import 'App.css'

// 작업 목록
// 1. font 추가
// 2. alert 공통 컴포넌트 개발
// 3. axios 공통 컴포넌트 개발
// 4. Loader 공통 컴포넌트 개발

function App() {
    const onClickBtn = () => {
        const { open } = useAlert({
            icon: 'info',
            title: 'title임',
            text: 'text임',
        })

        open()
    }

    return (
        <div className="App">
            <button type="button" onClick={onClickBtn}>
                click
            </button>
            <Loader />
        </div>
    )
}

export default App
