import React, { useEffect, useState } from 'react'
import { useAxios } from 'api/Axios'
import { useSession } from 'api/Session'
import { SelectObjectType } from 'types/select'
import { ColDef } from 'ag-grid-community'

import Grid from 'components/Grid/Grid'
import Header from 'components/Elements/Header'
import styled from '@emotion/styled'
import ACheckSelector from 'components/Elements/ACheckSelector'
import ARangeSelector from 'components/Elements/ARangeSelector'
import AButton from 'components/Elements/AButton'
import { useAlert } from 'components/Elements/Alert'

const CommDiv = styled.div`
    display: flex;
    justify-content: start;
    align-items: center;
    margin: 2rem 0;
    /* padding: 20px 40px; */
`

const BtnDiv = styled.div`
    display: flex;
    justify-content: end;
    margin-bottom: 1rem;
    /* padding: 0px 40px; */
`

const Container = styled.div`
    display: flex;
    flex-direction: column;
    padding: 0 40px;
`

interface ResultListType {
    seqNo: string
    commCd: string
    dtlCd: string
    cdNm: string
    ord: string
    useYn: string
}

interface DataType {
    bathCd: string
    deposit: string
    depositTotal: string
    directionCd: string
    entrancePwd: string
    etc: string
    monthlyRent: string
    moveInCd: string
    phoneNo1: string
    phoneNo2: string
    premiumFee: string
    premiumYn: string
    prodAddr: string
    prodDtlAddr: string
    prodNo: number
    prodRoadAddr: string
    rcmCd: string
    rentTotal: string
    roomCd: string
    salePrice: string
    title: string
    tradeType: string
    type: string
    unitNo: string
    unitPwd: string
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
    const [selectedItem, setSelectedItem] = useState<DataType[]>([])

    const { get } = useAxios()
    const { open } = useAlert({
        icon: 'error',
        title: '알림',
        text: '체크 된 매물이 없습니다.',
    })
    const { setSession, getSession } = useSession()

    useEffect(() => {
        // TODO
        // 로그인이 성공 했을 때 공통코드 api 호출 후 session에 담기
        async function getCommCode() {
            const response = await get<ResultListType>(
                '/api/comm/code/commCodes',
            )
            const res = await get<DataType>('api/product/products')

            if (response.valid && response.result && res.result && res.valid) {
                setSession(response.result.LIST)
                setRowData(res.result.LIST)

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
            field: 'prodNo',
            headerName: '매물번호',
            width: 90,
        },
        {
            field: 'title',
            headerName: '매물명',
        },
        {
            field: 'depositAndMonthlyRent',
            headerName: '보증금/월세',
            width: 150,
        },
        {
            field: 'entrancePwd',
            headerName: '비밀번호(세대)',
            width: 130,
        },
        {
            field: 'unitPwd',
            headerName: '비밀번호(현관)',
            width: 130,
        },
        {
            field: 'prodAddr',
            headerName: '주소',
            width: 320,
        },
        {
            field: 'phoneNo1',
            headerName: '연락처1',
            width: 130,
        },
        {
            field: 'phoneNo2',
            headerName: '연락처2',
            width: 130,
        },
        {
            field: 'etc',
            headerName: '기타정보',
            width: 340,
        },
    ])

    const handleChangeSelector = (selectedItems: string[]) => {
        console.log(selectedItems, 'selectedItems')
    }

    const handleSelectionCheckBox = (item: unknown[]) => {
        const row = item as DataType[]

        if (row.length !== 0) {
            setSelectedItem(row)
            console.log(selectedItem)
        }
    }

    const handleCrrection = () => {
        if (selectedItem.length === 0) {
            open()
            return
        }
    }

    return (
        <>
            <Header />
            <Container>
                <CommDiv>
                    <ARangeSelector
                        min={0}
                        max={10000}
                        placeholder="보증금"
                        mr="10px"
                    />
                    <ARangeSelector
                        min={0}
                        max={200}
                        placeholder="월세"
                        mr="10px"
                    />
                    {COMM_CODE_TYPES.map((codeType, index) => {
                        const placeholderMap = {
                            PR001: '거래종류',
                            PR002: '거래방식',
                            PR003: '방수',
                            PR004: '욕실수',
                            PR005: '방향',
                            PR006: '입주일',
                            PR007: '상태',
                            PR008: '추가옵션',
                        }

                        return (
                            <ACheckSelector
                                key={codeType}
                                options={codeItems[codeType] || []}
                                placeholder={placeholderMap[codeType]}
                                onChange={handleChangeSelector}
                                mr="10px"
                            />
                        )
                    })}
                </CommDiv>
                <BtnDiv>
                    <AButton onClick={handleCrrection} width="75px" mr="8px">
                        수정
                    </AButton>
                    <AButton width="75px" mr="8px">
                        복사
                    </AButton>
                    <AButton width="75px" mr="8px">
                        UP
                    </AButton>
                    <AButton width="75px">삭제</AButton>
                </BtnDiv>
                <Grid
                    onselectionchange={handleSelectionCheckBox}
                    items={rowData}
                    columns={headers}
                />
            </Container>
        </>
    )
}

export default Home
