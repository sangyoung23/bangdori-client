import React, { useState, useEffect } from 'react'
import Loader from 'components/Loader'
import 'App.css'
import { useAxios } from 'api/Axios'
import AButton from 'components/AButton'
import ACheckSelector from 'components/ACheckSelector'
import ASelector from 'components/ASelector'
import AInput from 'components/AInput'
import AInputRange from 'components/AInputRange'
import Grid from 'components/Grid/Grid'
import Map from 'components/KakaoMap/Map'
import { SelectObjectType } from 'types/select'
import { ColDef, ValueFormatterParams } from 'ag-grid-community'
import { CustomCellRendererProps } from 'ag-grid-react'

// TODO
// 1. kakaoMap api key .env 설정하기
// 2. 화면 개발 들어가기
// 3. 맵 화면 개발시 맵 컴포넌트 추가 기능 넣기

// 작업 목록
// 1. Grid 공통 컴포넌트 개발 및 한글화 파일 적용 완료
// 2. kakao Map api로 지도 공통 컴포넌트 개발

// #3F52FF
// #FF9900
// #000000
// #717171
// #F7F7FA
// #FFFFFF

const App = () => {
    interface ResultType {
        mission: string
        company: string
        location: string
        date: string
        time: string
        rocket: string
        price: number
        successful: boolean
    }

    const MissionResultRenderer = (params: CustomCellRendererProps) => (
        <span
            style={{
                display: 'flex',
                justifyContent: 'center',
                height: '100%',
                alignItems: 'center',
            }}
        >
            {
                <img
                    alt={`${params.value}`}
                    src={`https://www.ag-grid.com/example-assets/icons/${
                        params.value ? 'tick-in-circle' : 'cross-in-circle'
                    }.png`}
                    style={{ width: 'auto', height: 'auto' }}
                />
            }
        </span>
    )

    const [rowData, setRowData] = useState<ResultType[]>([])

    const dateFormatter = (params: ValueFormatterParams): string => {
        return new Date(params.value).toLocaleDateString('en-us', {
            weekday: 'long',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        })
    }

    const [headers] = useState<ColDef[]>([
        { field: 'mission', width: 150, cellRenderer: MissionResultRenderer },
        { field: 'company', width: 130 },
        { field: 'location', width: 225 },
        { field: 'date', width: 150, valueFormatter: dateFormatter },
        { field: 'price', width: 130 },
        { field: 'successful', width: 120 },
        { field: 'rocket' },
    ])

    // 더미데이터
    useEffect(() => {
        fetch('https://www.ag-grid.com/example-assets/space-mission-data.json')
            .then(result => result.json())
            .then(rowData => setRowData(rowData))
    }, [])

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

            <Grid items={rowData} columns={headers} />
            <Map />
        </div>
    )
}

export default App
