import React, { ChangeEvent, useState, useEffect } from 'react'
import { useAxios } from 'api/Axios'
import { useSession } from 'api/Session'
import styled from '@emotion/styled'
import Header from 'components/Elements/Header/Header'
import AInput from 'components/Elements/AInput/AInput'
import ACheckBoxGroup from 'components/Elements/ACheckBoxGroup/ACheckBoxGroup'
import ASelector from 'components/Elements/ASelector/ASelector'
import ACheckSelector from 'components/Elements/ACheckSelector/ACheckSelector'
import AButton from 'components/Elements/AButton/AButton'
import ARadioButtonGroup from 'components/Elements/ARadioButtonGroup/ARadioButtonGroup'
import ATextarea from 'components/Elements/ATextarea/ATextarea'
import { SelectObjectType } from 'types/select'
import Loader from 'components/Elements/Loader/Loader'
import { useAlert } from 'components/Elements/Alert/Alert'
import { useNavigate } from 'react-router-dom'

const Wrapper = styled.div`
    display: flex;
    justify-content: center;
    align-items: flex-start; /* 항목들을 위쪽으로 정렬 */
    height: 200vh; /* 화면 높이를 2배로 설정 (테스트 용도) */
`
const TitleWrapper = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    margin-bottom: 16px; /* 아래쪽에 여백을 추가 */
`

const ContantWrap = styled.div`
    width: 80%;
    height: 100%;
    margin-top: 2%;
`

const Title = styled.h1`
    font-size: 23px;
    font-weight: 500;
    -webkit-background-clip: text;
    text-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
    letter-spacing: 2px;
    width: 440%;
`

const Table = styled.table`
    width: 100%;
    border-collapse: collapse;
    border-radius: 8px; /* 테이블 모서리를 둥글게 처리 */
    background-color: #fafafa; /* 배경색을 부드럽게 설정 */
    box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1); /* 테이블에 부드러운 그림자 효과 */
    margin-top: 40px; /* 테이블과 캡션 사이의 간격 */
    position: relative; /* 캡션을 absolute로 위치시키기 위한 relative 설정 */
    margin: 6% 0;
`

// caption을 좌측 상단에 배치하고, 테이블과 겹치지 않게 10px 위로 설정
const TableCaption = styled.caption`
    position: absolute;
    top: -35px; /* 테이블 위로 10px 떨어지게 설정 */
    padding: 5px 10px;
    font-size: 16px;
    font-weight: bold;
    color: #747474;
    border-radius: 5px;
`

// 기본 셀 스타일 (td와 th에 모두 적용)
const Cell = styled.td`
    width: 35%;
    height: 60px;
    text-align: center;
    background-color: #fff; /* 셀 배경색을 하얀색으로 설정 */
    color: #000;
    font-size: 14px;
    line-height: 2;
    padding: 1% 0.5%;
`

const CellInput = styled.td`
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 90%;
    height: 60px;
    text-align: center;
    background-color: #fff; /* 셀 배경색을 하얀색으로 설정 */
    color: #000;
    font-size: 14px;
    line-height: 2;
    padding: 1% 0.5%;
`

const CellInput2 = styled.td`
    display: flex;
    justify-content: space-around;
    align-items: center;
    width: 100%;
    height: 60px;
    text-align: center;
    background-color: #fff; /* 셀 배경색을 하얀색으로 설정 */
    color: #000;
    font-size: 14px;
    line-height: 2;
    padding: 1% 0.5%;
`

// 특별 셀 스타일 (1열, 3열에 적용)
const SpecialCell = styled(Cell)`
    width: 14%;
    background-color: #f9f9f9; /* 특별 셀 배경색 */
    vertical-align: middle;
`

const MapCell = styled(Cell)`
    width: 50%;
    background-color: #f9f9f9; /* 특별 셀 배경색 */
    vertical-align: middle;
`
const BtnCell = styled(Cell)`
    text-align: start;
    padding-left: 10px;
`

const ImgCell = styled(SpecialCell)`
    width: 6.5% !important;
    height: 200px !important;
`

// 업로드된 이미지들을 슬라이드로 관리할 컨테이너
const ImageContainer = styled.div`
    display: inline-flex;
    gap: 10px;
    width: 100%;
    padding: 5px 0;
    max-width: 100%;
    flex-direction: row;
    flex-wrap: wrap;
`

const ImageWrapper = styled.div`
    display: inline-block;
    height: 100px;
    width: 100px;
    background-color: #ddd;
    border-radius: 5px;
    overflow: hidden;
    position: relative;
`

const ImagePreview = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
`

const RemoveButton = styled.button`
    position: absolute;
    top: 5px;
    right: 5px;
    background: #ff0000;
    color: white;
    border: none;
    border-radius: 50%;
    width: 20px;
    height: 20px;
    cursor: pointer;
    font-size: 14px;
    display: flex;
    justify-content: center;
    align-items: center;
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

interface ProdValues {
    admin: string
    direction: string
    rcm: string
    room: string
    bath: string
    type: string
    tradeType: string
    title: string
    unitNo: string
    entrancePwd: string
    unitPwd: string
    phonNo1: string
    phonNo2: string
    deposit: string
    monthlyRent: string
    premiumFee: string
    premiumYn: string
    prodRoadAddr: string
    prodAddr: string
    etc: string
}

const mapCommCodeToSelectOptions = (
    codeList: ResultListType[],
): SelectObjectType[] =>
    codeList.map(item => ({
        text: item.cdNm,
        value: item.dtlCd,
    }))

const COMM_CODE_TYPES = [
    'PR001', //거래종류
    'PR002', //거래방식
    'PR003',
    'PR004',
    'PR005',
    'PR006',
    'PR007',
    'PR008',
    'PR009',
] as const

const RentRegistration = () => {
    const [flag, setFlag] = useState(false)
    const [codeItems, setCodeItems] = useState<
        Record<string, SelectObjectType[]>
    >({})

    const { setSession, getSession } = useSession()

    useEffect(() => {
        async function getCommCode() {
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

            // 필터 조건 정의
            const filterCriteria: Record<string, string[]> = {
                PR001: ['*', '10', '20', '30', '40', '50', '80'],
                PR002: ['*', '10', '20', '30', '40', '50'],
                PR003: ['*'],
                PR004: ['*'],
                PR005: ['*'],
                PR006: ['*'],
                PR007: ['*'],
                PR008: ['*'],
                PR009: ['*'],
            }

            // 조건에 따라 필터링
            Object.keys(filterCriteria).forEach(key => {
                if (processedCodeItems[key]) {
                    processedCodeItems[key] = processedCodeItems[key].filter(
                        item => !filterCriteria[key].includes(item.value),
                    )
                }
            })

            setCodeItems(processedCodeItems)
            setFlag(true)
        }
        getCommCode()
    }, [])

    const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

    // 파일 업로드 핸들러
    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || [])
        setUploadedFiles(prevFiles => [...prevFiles, ...files]) // 기존 파일 뒤에 추가
    }

    // 이미지 삭제 핸들러
    const handleRemoveImage = (index: number) => {
        setUploadedFiles(prevFiles => prevFiles.filter((_, i) => i !== index))
    }

    const [prodValues, setProdValues] = useState<ProdValues>({
        admin: '',
        direction: '', //방향
        rcm: '', //추천
        room: '', //방갯수
        bath: '', //욕실 수
        type: '', //거래종류
        tradeType: '', //거래방식
        title: '', //메물명
        unitNo: '', //세대호수
        entrancePwd: '', //현관비번
        unitPwd: '', //세대비번
        phonNo1: '', //연락처1
        phonNo2: '', //연락처2
        deposit: '', //보증금
        monthlyRent: '', //월세
        premiumFee: '', //권리금
        premiumYn: '', // 조절여부
        prodRoadAddr: '', //도로명주소
        prodAddr: '', //지번주소
        etc: '', //기타
    })

    // 공통 onChange 핸들러
    const handleOptionChange =
        (key: string) => (option: { value: string; text: string }) => {
            setProdValues(prevValues => ({
                ...prevValues,
                [key]: option.value, // 해당 key에 맞는 값을 업데이트
            }))
        }
    // 라디오 onChange 핸들러
    const handleRadioChange =
        (key: string) => (selectedItem: SelectObjectType) => {
            setProdValues(prevValues => ({
                ...prevValues,
                [key]: selectedItem.value,
            }))
        }
    const { open: numberVaild } = useAlert({
        icon: 'error',
        title: '값오류',
        text: '해당 값은 숫자값만 입력이 가능합니다.',
    })
    const handleInputChange = (key: string) => (inputValue: string) => {
        if (
            (key === 'deposit' ||
                key == 'monthlyRent' ||
                key == 'premiumFee') &&
            isNaN(Number(inputValue))
        ) {
            return numberVaild()
        }

        setProdValues(prevValues => ({
            ...prevValues,
            [key]: inputValue,
        }))
    }

    const { open } = useAlert({
        icon: 'success',
        title: '임대등록',
        text: '저장이 완료되었습니다.',
    })

    const { postFormData } = useAxios()
    const navigate = useNavigate()

    const { open: tradeTypeValid } = useAlert({
        icon: 'error',
        title: '거래방식',
        text: '거래방식은 필수입니다',
    })
    const { open: typeValid } = useAlert({
        icon: 'error',
        title: '거래종류',
        text: '거래종류는 필수입니다',
    })

    const { open: titleValid } = useAlert({
        icon: 'error',
        title: '매물명',
        text: '매물명은 필수입니다.',
    })

    const { open: phonNo1Valid } = useAlert({
        icon: 'error',
        title: '연락처1',
        text: '연락처1은 필수입니다.',
    })
    const { open: depositValid } = useAlert({
        icon: 'error',
        title: '보증금',
        text: '보증금은 필수입니다.',
    })
    const { open: monthlyRentValid } = useAlert({
        icon: 'error',
        title: '월세',
        text: '월세는 필수입니다.',
    })

    const { open: premiumFeeValid } = useAlert({
        icon: 'error',
        title: '권리금',
        text: '권리금은 필수입니다.',
    })
    const { open: premiumYnValid } = useAlert({
        icon: 'error',
        title: '조절여부',
        text: '조절여부는 필수입니다.',
    })

    async function addProdReg() {
        if (prodValues.type === '') {
            return typeValid()
        }
        if (prodValues.tradeType === '') {
            return tradeTypeValid()
        }
        if (prodValues.title === '') {
            return titleValid()
        }
        if (prodValues.phonNo1 === '') {
            return phonNo1Valid()
        }
        if (prodValues.premiumFee === '') {
            return premiumFeeValid()
        }
        if (prodValues.premiumYn === '') {
            return premiumYnValid()
        }

        if (prodValues.deposit === '') {
            return depositValid()
        }
        if (prodValues.monthlyRent === '') {
            return monthlyRentValid()
        }

        const formData = new FormData()

        formData.append(
            'productDto',
            new Blob(
                [
                    JSON.stringify({
                        tradeType: prodValues.tradeType,
                        title: prodValues.title,
                        type: prodValues.type,
                        statusCd: '10',
                        entrancePwd: prodValues.entrancePwd,
                        unitPwd: prodValues.unitPwd,
                        phoneNo1: prodValues.phonNo1,
                        phoneNo2: prodValues.phonNo2,
                        unitNo: prodValues.unitNo,
                        etc: prodValues.etc,
                        deposit: prodValues.deposit,
                        monthlyRent: prodValues.monthlyRent,
                        directionCd: prodValues.direction,
                        rcmCd: prodValues.rcm,
                        premiumFee: prodValues.premiumFee,
                        premiumYn: prodValues.premiumYn,
                        prodAddr: prodValues.prodAddr,
                        prodRoadAddr: prodValues.prodRoadAddr,
                        newDtm: new Date().toISOString(), // 현재 시간을 ISO 형식으로 설정
                        regUserId: 1234,
                        chgUserId: 1234,
                    }),
                ],
                { type: 'application/json' },
            ),
        )

        // 파일 추가 (이미지 파일)
        uploadedFiles.forEach(file => {
            formData.append('imges', file)
        })

        try {
            const response = await postFormData(
                '/api/product/addProdReg',
                formData,
            )

            if (response.valid && response.result) {
                open()
                navigate('/', {})
            }
        } catch (error) {
            console.error(error)
        }
    }

    const handleSaveProdInfo = () => {
        addProdReg()
    }

    return (
        <>
            {flag ? (
                <>
                    <Header />
                    <Wrapper>
                        <ContantWrap>
                            <TitleWrapper>
                                <Title>임대등록</Title>
                                <ASelector
                                    options={codeItems['PR001']}
                                    value={prodValues.admin}
                                    onChange={handleOptionChange('admin')}
                                />
                            </TitleWrapper>
                            <Table>
                                {/* 테이블 제목을 좌측 상단에 표시 */}
                                <TableCaption>매물정보</TableCaption>
                                <tbody>
                                    <tr>
                                        <SpecialCell>거래종류</SpecialCell>
                                        <Cell>
                                            <ARadioButtonGroup
                                                items={codeItems['PR001']}
                                                value={prodValues.type}
                                                onChange={handleRadioChange(
                                                    'type',
                                                )}
                                            />
                                        </Cell>
                                        <SpecialCell>거래방식</SpecialCell>
                                        <Cell>
                                            <ARadioButtonGroup
                                                items={codeItems['PR002']}
                                                value={prodValues.tradeType}
                                                onChange={handleRadioChange(
                                                    'tradeType',
                                                )}
                                            />
                                        </Cell>
                                    </tr>
                                    <tr>
                                        <SpecialCell>매물명</SpecialCell>
                                        <Cell>
                                            <AInput
                                                width="100%"
                                                value={prodValues.title}
                                                placeholder="매물명"
                                                onChange={handleInputChange(
                                                    'title',
                                                )}
                                            />
                                        </Cell>
                                        <SpecialCell>세대호수</SpecialCell>
                                        <Cell>
                                            <AInput
                                                width="100%"
                                                placeholder="세대호수"
                                                value={prodValues.unitNo}
                                                onChange={handleInputChange(
                                                    'unitNo',
                                                )}
                                            />
                                        </Cell>
                                    </tr>
                                    <tr>
                                        <SpecialCell>현관비번</SpecialCell>
                                        <Cell>
                                            <AInput
                                                width="100%"
                                                placeholder="현관비번"
                                                value={prodValues.entrancePwd}
                                                onChange={handleInputChange(
                                                    'entrancePwd',
                                                )}
                                            />
                                        </Cell>
                                        <SpecialCell>연락처1</SpecialCell>
                                        <Cell>
                                            <AInput
                                                width="100%"
                                                placeholder="연락처1"
                                                value={prodValues.phonNo1}
                                                onChange={handleInputChange(
                                                    'phonNo1',
                                                )}
                                            />
                                        </Cell>
                                    </tr>
                                    <tr>
                                        <SpecialCell>세대비번</SpecialCell>
                                        <Cell>
                                            <AInput
                                                width="100%"
                                                placeholder="세대비번"
                                                value={prodValues.unitPwd}
                                                onChange={handleInputChange(
                                                    'unitPwd',
                                                )}
                                            />
                                        </Cell>
                                        <SpecialCell>연락처2</SpecialCell>
                                        <Cell>
                                            <AInput
                                                width="100%"
                                                placeholder="연락처2"
                                                value={prodValues.phonNo2}
                                                onChange={handleInputChange(
                                                    'phonNo2',
                                                )}
                                            />
                                        </Cell>
                                    </tr>
                                </tbody>
                            </Table>

                            <Table>
                                {/* 테이블 제목을 좌측 상단에 표시 */}
                                <TableCaption>거래정보</TableCaption>
                                <tbody>
                                    <tr>
                                        <SpecialCell>
                                            보증금/월세(만원)
                                        </SpecialCell>
                                        <CellInput>
                                            <AInput
                                                width="45%"
                                                placeholder="보증금"
                                                value={prodValues.deposit}
                                                onChange={handleInputChange(
                                                    'deposit',
                                                )}
                                            />
                                            <AInput
                                                width="45%"
                                                placeholder="월세"
                                                value={prodValues.monthlyRent}
                                                onChange={handleInputChange(
                                                    'monthlyRent',
                                                )}
                                            />
                                        </CellInput>
                                        <SpecialCell>권리금(만원)</SpecialCell>
                                        <CellInput2>
                                            <AInput
                                                width="40%"
                                                placeholder="권리금"
                                                value={prodValues.premiumFee}
                                                onChange={handleInputChange(
                                                    'premiumFee',
                                                )}
                                            />
                                            <ASelector
                                                options={codeItems['PR009']}
                                                placeholder={'조절여부'}
                                                value={prodValues.premiumYn}
                                                onChange={handleOptionChange(
                                                    'premiumYn',
                                                )}
                                            />
                                        </CellInput2>
                                    </tr>
                                </tbody>
                            </Table>

                            <Table>
                                {/* 테이블 제목을 좌측 상단에 표시 */}
                                <TableCaption>위치정보</TableCaption>
                                <tbody>
                                    <tr>
                                        <SpecialCell>주소찾기</SpecialCell>
                                        <BtnCell>
                                            <AButton>주소찾기</AButton>
                                        </BtnCell>
                                        <MapCell rowSpan={3}>
                                            주소 검색을 하시면 해당 위치가
                                            지도에 표시됩니다.
                                        </MapCell>
                                    </tr>
                                    <tr>
                                        <SpecialCell>도로명주소</SpecialCell>
                                        <Cell>
                                            <AInput
                                                width="100%"
                                                placeholder="도로명주소"
                                                value={prodValues.prodRoadAddr}
                                                onChange={handleInputChange(
                                                    'prodRoadAddr',
                                                )}
                                            />
                                        </Cell>
                                    </tr>
                                    <tr>
                                        <SpecialCell>지번주소</SpecialCell>
                                        <Cell>
                                            <AInput
                                                width="100%"
                                                placeholder="지번주소"
                                                value={prodValues.prodAddr}
                                                onChange={handleInputChange(
                                                    'prodAddr',
                                                )}
                                            />
                                        </Cell>
                                    </tr>
                                </tbody>
                            </Table>

                            <Table>
                                {/* 테이블 제목을 좌측 상단에 표시 */}
                                <TableCaption>기타정보</TableCaption>
                                <tbody>
                                    <tr>
                                        <Cell>
                                            <ATextarea
                                                width={'100%'}
                                                value={prodValues.etc}
                                                onChange={handleInputChange(
                                                    'etc',
                                                )}
                                            />
                                        </Cell>
                                    </tr>
                                </tbody>
                            </Table>

                            <Table>
                                {/* 테이블 제목을 좌측 상단에 표시 */}
                                <TableCaption>매물사진</TableCaption>
                                <tbody>
                                    <tr>
                                        <ImgCell>매물사진</ImgCell>
                                        <Cell>
                                            <input
                                                type="file"
                                                id="fileUpload"
                                                multiple
                                                accept="image/*"
                                                onChange={handleFileChange}
                                                style={{ display: 'flex' }} // input을 숨김
                                            />

                                            {/* <ImgCell colSpan={3}> */}
                                            {/* 이미지 미리보기 및 삭제 버튼 */}
                                            <ImageContainer id="imageContainer">
                                                {uploadedFiles.length > 0 &&
                                                    uploadedFiles.map(
                                                        (file, index) => (
                                                            <ImageWrapper
                                                                key={index}
                                                            >
                                                                <ImagePreview
                                                                    src={URL.createObjectURL(
                                                                        file,
                                                                    )}
                                                                    alt="Uploaded"
                                                                />
                                                                <RemoveButton
                                                                    onClick={() =>
                                                                        handleRemoveImage(
                                                                            index,
                                                                        )
                                                                    }
                                                                >
                                                                    X
                                                                </RemoveButton>
                                                            </ImageWrapper>
                                                        ),
                                                    )}
                                            </ImageContainer>

                                            {/* </ImgCell> */}
                                        </Cell>
                                    </tr>
                                </tbody>
                            </Table>

                            <div style={{ textAlign: 'center' }}>
                                <AButton onClick={handleSaveProdInfo}>
                                    저장하기
                                </AButton>
                            </div>
                        </ContantWrap>
                    </Wrapper>
                </>
            ) : (
                <Loader />
            )}
        </>
    )
}

export default RentRegistration
