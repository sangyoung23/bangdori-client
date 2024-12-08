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
    const [filteredData, setFilteredData] = useState<DataType[]>([])
    const [filters, setFilters] = useState<Record<string, string[]>>({})
    const [searchText, setSearchText] = useState('')
    const [rangeFilter, setRangeFilter] = useState({
        deposit: { min: 0, max: 10000 },
        monthlyRent: { min: 0, max: 200 },
    })

    const { get, post } = useAxios()
    const { open } = useAlert({
        icon: 'error',
        title: '알림',
        text: '선택된 매물이 없습니다.',
    })
    const { open: successUpdate } = useAlert({
        icon: 'success',
        title: '알림',
        text: '최신일자 변경이 완료되었습니다.',
    })
    const { open: successDelete } = useAlert({
        icon: 'success',
        title: '알림',
        text: '삭제가 완료되었습니다.',
    })
    const { setSession, getSession } = useSession()

    const navigate = useNavigate()

    const selectProduct = async () => {
        const res = await get<DataType>('/api/product/products')

        if (res.valid && res.result) {
            setRowData(res.result.LIST)
        }
    }

    useEffect(() => {
        // TODO
        // 로그인이 성공 했을 때 공통코드 api 호출 후 session에 담기
        async function getCommCode() {
            const response = await get<ResultListType>(
                '/api/comm/code/commCodes',
            )
            selectProduct()

            if (response.valid && response.result) {
                setSession(response.result.LIST)

                const processedCodeItems = COMM_CODE_TYPES.reduce(
                    (acc, codeType) => {
                        acc[codeType] = mapCommCodeToSelectOptions(
                            getSession('commCodes')[codeType].slice(1),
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

    const COMM_CODE_MAP: Record<string, keyof DataType> = {
        PR001: 'type',
        PR002: 'tradeType',
        PR003: 'roomCd',
        PR004: 'bathCd',
        PR005: 'directionCd',
        PR006: 'moveInCd',
        PR007: 'rcmCd',
        PR008: 'remarkCd',
    }

    useEffect(() => {
        const filteredData = rowData.filter(item => {
            const deposit = parseFloat(item.deposit || '0')
            const rent = parseFloat(item.monthlyRent || '0')

            const isWithinDepositRange =
                deposit >= rangeFilter.deposit.min &&
                deposit <= rangeFilter.deposit.max

            const isWithinRentRange =
                rent >= rangeFilter.monthlyRent.min &&
                rent <= rangeFilter.monthlyRent.max

            const matchesSearchText = searchText
                ? Object.values(item).some(value =>
                      value
                          ?.toString()
                          .toLowerCase()
                          .includes(searchText.toLowerCase()),
                  )
                : true

            return (
                Object.entries(filters).every(([key, selectedValues]) => {
                    const mappedKey = COMM_CODE_MAP[key]
                    const itemValue = item[mappedKey]

                    // PR008 처리를 다르게
                    if (key === 'PR008') {
                        // remarkCd는 배열이기 때문에 배열의 요소가 selectedValues에 포함되면 통과
                        return (
                            selectedValues.length === 0 ||
                            selectedValues.some(value =>
                                itemValue.includes(value),
                            )
                        )
                    }
                    return (
                        selectedValues.length === 0 ||
                        selectedValues.includes(itemValue)
                    )
                }) &&
                isWithinDepositRange &&
                isWithinRentRange &&
                matchesSearchText
            )
        })

        setFilteredData(filteredData)
    }, [filters, rangeFilter, rowData, searchText])

    const handleChangeSelector = (key: string, selectedItems: string[]) => {
        setFilters(prevFilters => ({
            ...prevFilters,
            [key]: selectedItems,
        }))
    }

    const handleRangeChange = (
        type: 'deposit' | 'monthlyRent',
        range: { min: number; max: number },
    ) => {
        setRangeFilter(prev => ({
            ...prev,
            [type]: range,
        }))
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

    const handleUpdateNewDtm = async () => {
        if (selectedItem.length === 0) {
            open()
            return
        }

        const response = await post<void>('/api/product/updateNewDtm', {
            prodNo: selectedItem[0].prodNo,
        })

        if (response.valid && response.result) {
            successUpdate(() => {
                selectProduct()
            })
        }
    }

    const handleDeleteProd = async () => {
        if (selectedItem.length === 0) {
            open()
            return
        }

        const response = await post<void>('/api/product/deleteProduct', {
            prodNo: selectedItem[0].prodNo,
        })

        if (response.valid && response.result) {
            successDelete(() => {
                selectProduct()
            })
        }
    }

    const handleInputChange = (value: string) => {
        setSearchText(value)
    }
    console.log(rowData, '?')
    return (
        <>
            <Header handleInputChange={handleInputChange} />
            <Container>
                <CommDiv>
                    <ARangeSelector
                        onChange={range => handleRangeChange('deposit', range)}
                        min={0}
                        max={10000}
                        placeholder="보증금"
                        mr="10px"
                    />
                    <ARangeSelector
                        onChange={range =>
                            handleRangeChange('monthlyRent', range)
                        }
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
                                onChange={selectedItems =>
                                    handleChangeSelector(
                                        codeType,
                                        selectedItems,
                                    )
                                } // Key 전달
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
                    <AButton onClick={handleUpdateNewDtm} width="60px" mr="8px">
                        UP
                    </AButton>
                    <AButton onClick={handleDeleteProd} width="60px">
                        삭제
                    </AButton>
                </BtnDiv>
                <Grid
                    onselectionchange={handleSelectionCheckBox}
                    items={filteredData}
                    columns={headers}
                />
            </Container>
        </>
    )
}

export default Home
