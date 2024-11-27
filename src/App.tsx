import React, { useState, useEffect } from 'react'
import Loader from 'components/Elements/Loader'
import 'App.css'
// import { useAxios } from 'api/Axios'
// import AButton from 'components/AButton'
// import ACheckSelector from 'components/ACheckSelector'
// import ASelector from 'components/ASelector'
// import AInput from 'components/AInput'
// import AInputRange from 'components/AInputRange'
// import Grid from 'components/Grid/Grid'
// import Map from 'components/KakaoMap/Map'
// import { SelectObjectType } from 'types/select'
// import { ColDef, ValueFormatterParams } from 'ag-grid-community'
// import { CustomCellRendererProps } from 'ag-grid-react'
import { Route, Routes, Navigate } from 'react-router-dom'
import Login from 'components/Pages/Login'
import Home from 'components/Pages/Home'
import Map from 'components/KakaoMap/Map'
import ProdRegistration from 'components/Pages/ProdRegistration'
import BarRegistration from 'components/Pages/BarRegistration'
import RentRegistration from 'components/Pages/RentRegistration'

// TODO
// - Header 컴포넌트 구현하기 , 헤더에 오른쪽 회원정보 드롭박스 구현하기
// - Home 페이지 구현하기
// - kakaoMap api key .env 설정하기
// -맵 화면 개발시 맵 컴포넌트 추가 기능 넣기

// 작업 목록 프론트
// 1.Header 공통 컴포넌트 개발완료, 회원정보 dropdown 구현완료
// 2. Home 매물관리 페이지 개발중

// 작업 목록 백엔드
// 1. 매물 관련 로직 작성중
// 2. 공통 코드 생성 및 공통코드 호출 api 개발중

// #3F52FF
// #FF9900
// #000000
// #717171
// #F7F7FA
// #FFFFFF

const App = () => {
    // interface ResultType {
    //     mission: string
    //     company: string
    //     location: string
    //     date: string
    //     time: string
    //     rocket: string
    //     price: number
    //     successful: boolean
    // }

    // const MissionResultRenderer = (params: CustomCellRendererProps) => (
    //     <span
    //         style={{
    //             display: 'flex',
    //             justifyContent: 'center',
    //             height: '100%',
    //             alignItems: 'center',
    //         }}
    //     >
    //         {
    //             <img
    //                 alt={`${params.value}`}
    //                 src={`https://www.ag-grid.com/example-assets/icons/${
    //                     params.value ? 'tick-in-circle' : 'cross-in-circle'
    //                 }.png`}
    //                 style={{ width: 'auto', height: 'auto' }}
    //             />
    //         }
    //     </span>
    // )

    // const [rowData, setRowData] = useState<ResultType[]>([])

    // const dateFormatter = (params: ValueFormatterParams): string => {
    //     return new Date(params.value).toLocaleDateString('en-us', {
    //         weekday: 'long',
    //         year: 'numeric',
    //         month: 'short',
    //         day: 'numeric',
    //     })
    // }

    // const [headers] = useState<ColDef[]>([
    //     { field: 'mission', width: 150, cellRenderer: MissionResultRenderer },
    //     { field: 'company', width: 130 },
    //     { field: 'location', width: 225 },
    //     { field: 'date', width: 150, valueFormatter: dateFormatter },
    //     { field: 'price', width: 130 },
    //     { field: 'successful', width: 120 },
    //     { field: 'rocket' },
    // ])

    // // 더미데이터
    // useEffect(() => {
    //     fetch('https://www.ag-grid.com/example-assets/space-mission-data.json')
    //         .then(result => result.json())
    //         .then(rowData => setRowData(rowData))
    // }, [])

    // const { get } = useAxios()

    // const onClickBtn = async () => {
    //     const { valid } = await get('/api/test')

    //     if (valid) {
    //         console.log('success')
    //     } else {
    //         console.log('error')
    //     }
    // }

    // const selectOptions = [
    //     { value: '1', text: '옵션 1' },
    //     { value: '2', text: '옵션 2' },
    //     { value: '3', text: '옵션 3' },
    // ]

    // const handleChange = (selected: string[]) => {
    //     console.log('select change', selected)
    // }

    // const [setVar, setSelVar] = useState<string>('')

    // const options = [
    //     { value: '1', text: '옵션 1' },
    //     { value: '2', text: '옵션 2' },
    //     { value: '3', text: '옵션 3' },
    //     { value: '4', text: '옵션 4' },
    //     { value: '5', text: '옵션 5' },
    // ]

    // const handleSel = (option: SelectObjectType) => {
    //     console.log(option, 'value')
    //     setSelVar(option.value)
    // }

    // const handleOnChange = (value: string) => {
    //     console.log(value, 'dzdzdzdz')
    // }

    // const handleRangeChange = (range: { min: number; max: number }) => {
    //     console.log(range, 'range')
    // }

    return (
        <>
            <Loader />
            <Routes>
                {/* <Route path="/" element={<Navigate to="/login" />} />
                <Route path="/login" element={<Login />} /> */}
                <Route path="/login" element={<Login />} />
                {/* 매물관리 */}
                <Route path="/" element={<Home />} />
                {/* 맵검색 */}
                <Route path="/map" element={<Map />} />
                {/* 매물등록 */}
                <Route
                    path="/product/registration"
                    element={<ProdRegistration />}
                />
                {/* 매매등록 */}
                <Route
                    path="/bargain/registration"
                    element={<BarRegistration />}
                />
                {/* 임대등록 */}
                <Route
                    path="/rent/registration"
                    element={<RentRegistration />}
                />
            </Routes>
        </>
    )
}

export default App
