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

const mapCommCodeToSelectOptions = (
    codeList: ResultListType[],
): SelectObjectType[] =>
    codeList.map(item => ({
        text: item.cdNm,
        value: item.dtlCd,
    }))

const COMM_CODE_TYPES = [
    'PR001',
    'PR002',
    'PR003',
    'PR004',
    'PR005',
    'PR006',
    'PR007',
    'PR008',
] as const

function Home() {
    const [codeItems, setCodeItems] = useState<
        Record<string, SelectObjectType[]>
    >({})
    const [rowData, setRowData] = useState<DataType[]>([])

    const { get } = useAxios()
    const { setSession, getSession } = useSession()

    useEffect(() => {
        fetch('https://www.ag-grid.com/example-assets/space-mission-data.json')
            .then(result => result.json())
            .then(rowData => setRowData(rowData))

        async function getCommCode() {
            const response = await get<ResultType>('/api/comm/code/commCodes')

            if (response.valid && response.result) {
                // 세션에 저장
                setSession(response.result.LIST)

                // 한 번에 모든 코드 처리
                const processedCodeItems = COMM_CODE_TYPES.reduce(
                    (acc, codeType) => {
                        acc[codeType] = mapCommCodeToSelectOptions(
                            getSession('commCodes')[codeType],
                        )
                        return acc
                    },
                    {} as Record<string, SelectObjectType[]>,
                )

                setCodeItems(processedCodeItems)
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
                {COMM_CODE_TYPES.map((codeType, index) => {
                    const placeholderMap = {
                        PR001: '거래종류',
                        PR002: '거래방식',
                        PR003: '방수',
                        PR004: '욕실수',
                        PR005: '방향',
                        PR006: '입주일',
                        PR007: '방향',
                        PR008: '추가옵션',
                    }

                    return (
                        <ACheckSelector
                            key={codeType}
                            options={codeItems[codeType] || []}
                            placeholder={placeholderMap[codeType]}
                            mr="10px"
                        />
                    )
                })}
            </CommDiv>
            <Grid items={rowData} columns={headers} />
        </div>
    )
}

export default Home
