import React, { useEffect, useState } from 'react'
import { useAxios } from 'api/Axios'
import { useSession } from 'api/Session'
import { SelectObjectType } from 'types/select'
import { ColDef } from 'ag-grid-community'
import { CommDiv, BtnDiv, Container } from './Home.styles'
import { useAlert } from 'components/Elements/Alert/Alert'
import { ResultListType, DataType } from 'types/home.type'
import { useNavigate } from 'react-router-dom'

import Grid from 'components/Grid/Grid'
import Header from 'components/Elements/Header/Header'
import ACheckSelector from 'components/Elements/ACheckSelector/ACheckSelector'
import ARangeSelector from 'components/Elements/ARangeSelector/ARangeSelector'
import AButton from 'components/Elements/AButton/AButton'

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
        text: '선택된 매물이 없습니다.',
    })
    const { setSession, getSession } = useSession()

    const navigate = useNavigate()

    useEffect(() => {
        // TODO
        // 로그인이 성공 했을 때 공통코드 api 호출 후 session에 담기
        async function getCommCode() {
            const response = await get<ResultListType>(
                '/api/comm/code/commCodes',
            )
            const res = await get<DataType>('/api/product/products')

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
            flex: 1,
            minWidth: 100,
            headerName: '매물번호',
            width: 90,
        },
        {
            field: 'title',
            flex: 1,
            minWidth: 100,
            headerName: '매물명',
        },
        {
            field: 'depositAndMonthlyRent',
            flex: 1,
            minWidth: 100,
            headerName: '보증금/월세',
            width: 150,
        },
        {
            field: 'entrancePwd',
            flex: 1,
            minWidth: 130,
            headerName: '비밀번호(세대)',
            width: 130,
        },
        {
            field: 'unitPwd',
            flex: 1,
            minWidth: 130,
            headerName: '비밀번호(현관)',
            width: 130,
        },
        {
            field: 'prodAddr',
            flex: 1,
            minWidth: 100,
            headerName: '주소',
            width: 320,
        },
        {
            field: 'phoneNo1',
            flex: 1,
            minWidth: 100,
            headerName: '연락처1',
            width: 130,
        },
        {
            field: 'phoneNo2',
            flex: 1,
            minWidth: 100,
            headerName: '연락처2',
            width: 130,
        },
        {
            field: 'etc',
            flex: 1,
            minWidth: 100,
            headerName: '기타정보',
            width: 340,
        },
    ])

    const handleChangeSelector = (selectedItems: string[]) => {
        console.log(selectedItems, 'selectedItems')
    }

    const handleSelectionCheckBox = (item: unknown[]) => {
        const row = item as DataType[]

        setSelectedItem(row)
    }

    const handleCrrection = () => {
        if (selectedItem.length === 0) {
            open()
            return
        }
        const itemToUpdate = { ...selectedItem[0], CHG_RESN: 'U' }

        switch (selectedItem[0].type) {
            case '10':
            case '20':
            case '30':
            case '40':
                navigate('/product/registration', {
                    state: { item: itemToUpdate },
                })
                break
            case '50':
                navigate('/bargain/registration', {
                    state: { item: itemToUpdate },
                })
                break
            case '60':
                navigate('/rent/registration', {
                    state: { item: itemToUpdate },
                })
                break
        }
    }

    const handleCopy = () => {
        if (selectedItem.length === 0) {
            open()
            return
        }

        const itemToCopy = { ...selectedItem[0], CHG_RESN: 'C' }

        switch (selectedItem[0].type) {
            case '10':
            case '20':
            case '30':
            case '40':
                navigate('/product/registration', {
                    state: { item: itemToCopy },
                })
                break
            case '50':
                navigate('/bargain/registration', {
                    state: { item: itemToCopy },
                })
                break
            case '60':
                navigate('/rent/registration', {
                    state: { item: itemToCopy },
                })
                break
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
                    <AButton onClick={handleCrrection} width="60px" mr="8px">
                        수정
                    </AButton>
                    <AButton onClick={handleCopy} width="60px" mr="8px">
                        복사
                    </AButton>
                    <AButton width="60px" mr="8px">
                        UP
                    </AButton>
                    <AButton width="60px">삭제</AButton>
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
