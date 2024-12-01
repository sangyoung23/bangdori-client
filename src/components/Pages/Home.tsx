import React, { useEffect, useState } from 'react'
import { useAxios } from 'api/Axios'
import { useSession } from 'api/Session'
import Header from 'components/Elements/Header'
import styled from '@emotion/styled'
import ACheckSelector from 'components/Elements/ACheckSelector'
import { SelectObjectType } from 'types/select'
import Grid from 'components/Grid/Grid'
import { ColDef } from 'ag-grid-community'
import AInputRange from 'components/Elements/AInputRange'

// TODO
// 0. 공통 코드 로그인 했을 때 불러오고 세션에 api 담아두기
// 1. 아래 코드 좀 더 코드 간결하게 수정하기
// 2. agGrid 한글화 파일 수정 했는데 안바뀜 해결하기
// 3. AInputRange 드롭다운으로 뜨게하기

const CommDiv = styled.div`
    display: flex;
    justify-content: start;
    align-items: center;
    margin: 30px 20px;
`

interface ResultType {
    LIST: {
        [key: string]: ResultListType[]
    }
}

interface ResultListType {
    seqNo: string
    commCd: string
    dtlCd: string
    cdNm: string
    ord: string
    useYn: string
}

interface DataType {
    mission: string
    company: string
    location: string
    date: string
    time: string
    rocket: string
    price: number
    successful: boolean
}

function Home() {
    const [codeItems001, setCodeItems001] = useState<SelectObjectType[]>([])
    const [codeItems002, setCodeItems002] = useState<SelectObjectType[]>([])
    const [codeItems003, setCodeItems003] = useState<SelectObjectType[]>([])
    const [codeItems004, setCodeItems004] = useState<SelectObjectType[]>([])
    const [codeItems005, setCodeItems005] = useState<SelectObjectType[]>([])
    const [codeItems006, setCodeItems006] = useState<SelectObjectType[]>([])
    const [codeItems007, setCodeItems007] = useState<SelectObjectType[]>([])
    const [codeItems008, setCodeItems008] = useState<SelectObjectType[]>([])
    const [rowData, setRowData] = useState<DataType[]>([])

    const { get } = useAxios()
    const { setSession } = useSession()

    useEffect(() => {
        fetch('https://www.ag-grid.com/example-assets/space-mission-data.json')
            .then(result => result.json())
            .then(rowData => setRowData(rowData))

        async function getCommCode() {
            const response = await get<ResultType>('/api/comm/code/commCodes')

            if (response.valid && response.result) {
                setSession(response.result.LIST)

                setCodeItems001(
                    response.result.LIST['PR001'].map(item => ({
                        text: item.cdNm,
                        value: item.dtlCd,
                    })),
                )
                setCodeItems002(
                    response.result.LIST['PR002'].map(item => ({
                        text: item.cdNm,
                        value: item.dtlCd,
                    })),
                )
                setCodeItems003(
                    response.result.LIST['PR003'].map(item => ({
                        text: item.cdNm,
                        value: item.dtlCd,
                    })),
                )
                setCodeItems004(
                    response.result.LIST['PR004'].map(item => ({
                        text: item.cdNm,
                        value: item.dtlCd,
                    })),
                )
                setCodeItems005(
                    response.result.LIST['PR005'].map(item => ({
                        text: item.cdNm,
                        value: item.dtlCd,
                    })),
                )
                setCodeItems006(
                    response.result.LIST['PR006'].map(item => ({
                        text: item.cdNm,
                        value: item.dtlCd,
                    })),
                )
                setCodeItems007(
                    response.result.LIST['PR007'].map(item => ({
                        text: item.cdNm,
                        value: item.dtlCd,
                    })),
                )
                setCodeItems008(
                    response.result.LIST['PR008'].map(item => ({
                        text: item.cdNm,
                        value: item.dtlCd,
                    })),
                )
            }
        }
        getCommCode()
    }, [])

    const [headers] = useState<ColDef[]>([
        {
            field: 'mission',
            // width: 150,
        },
        {
            field: 'company',
            // width: 130,
            // cellRenderer: CompanyLogoRenderer,
        },
        {
            field: 'location',
            // width: 405,
        },
        {
            field: 'date',
            // 데이터 formatter 기능
            // valueFormatter: dateFormatter,
        },
        {
            field: 'price',
            // width: 130,
            // dhxgrid에 template 기능이랑 같은듯 ?
            // valueFormatter: (params: ValueFormatterParams) => {
            //     return '£' + params.value.toLocaleString()
            // },
        },
        {
            field: 'successful',
            // width: 120,
            // 아이콘 넣을 수 있는 기능인듯
            // cellRenderer: MissionResultRenderer,
        },
        { field: 'rocket' },
    ])

    return (
        <div>
            <Header />
            <CommDiv>
                <ACheckSelector
                    options={codeItems001}
                    placeholder="거래종류"
                    mr="10px"
                />
                <ACheckSelector
                    options={codeItems002}
                    placeholder="거래방식"
                    mr="10px"
                />
                <ACheckSelector
                    options={codeItems003}
                    placeholder="방수"
                    mr="10px"
                />
                <ACheckSelector
                    options={codeItems004}
                    placeholder="욕실수"
                    mr="10px"
                />
                {/* <AInputRange /> */}
                {/* <AInputRange /> */}
                <ACheckSelector
                    options={codeItems005}
                    placeholder="방향"
                    mr="10px"
                />
                <ACheckSelector
                    options={codeItems006}
                    placeholder="입주일"
                    mr="10px"
                />
                <ACheckSelector
                    options={codeItems007}
                    placeholder="방향"
                    mr="10px"
                />
                <ACheckSelector options={codeItems008} placeholder="추가옵션" />
            </CommDiv>
            <Grid items={rowData} columns={headers} />
        </div>
    )
}

export default Home
