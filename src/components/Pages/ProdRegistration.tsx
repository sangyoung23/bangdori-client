import React, { ChangeEvent, useState } from 'react'
import styled from '@emotion/styled'
import Header from 'components/Elements/Header'
import AInput from 'components/Elements/AInput'
import ACheckBoxGroup from 'components/Elements/ACheckBoxGroup'
import ASelector from 'components/Elements/ASelector'
import ACheckSelector from 'components/Elements/ACheckSelector'
import AButton from 'components/Elements/AButton'
import ARadioButtonGroup from 'components/Elements/ARadioButtonGroup'
import ATextarea from 'components/Elements/ATextarea'

// const Wrapper = styled.div`
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   height: 200vh;
  
// `


const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;  /* 항목들을 위쪽으로 정렬 */
  height: 200vh; /* 화면 높이를 2배로 설정 (테스트 용도) */
`
const TitleWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  margin-bottom: 16px;  /* 아래쪽에 여백을 추가 */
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
  width : 440%;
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
  top: -35px;  /* 테이블 위로 10px 떨어지게 설정 */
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
  width : 15%;
  background-color: #f9f9f9; /* 특별 셀 배경색 */
  vertical-align: middle;
`


const MapCell = styled(Cell)`
  width : 50%;
  background-color: #f9f9f9; /* 특별 셀 배경색 */
  vertical-align: middle;
`
const BtnCell = styled(Cell)`
  text-align: start;
  padding-left : 10px;
`

const ImgCell = styled(SpecialCell)`
  width : 6.5% !important;
  height : 200px !important;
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




const ProdRegistration = () => {


  const arr = [{id: 1, label: '원룸'}, {id: 2, label: '오피스텔'}, {id: 3, label: '아파트'}, {id: 4, label: '빌라'}, {id: 5, label: '주택'}]
  const arr2 = [{id: 1, label: '건물'}, {id: 2, label: '월세'}, {id: 3, label: '전세'}, {id: 4, label: '반전세'}]
  
  const arr3 = [
    {id: 1, label: '원룸'},
    {id: 2, label: '오피스텔'},
    {id: 3, label: '아파트'},
    {id: 4, label: '빌라'},
    {id: 5, label: '주택'},
    {id: 6, label: '원룸'},
    {id: 7, label: '오피스텔'},
    {id: 8, label: '아파트'},
    {id: 9, label: '빌라'},
    {id: 10, label: '주택'},
    {id: 11, label: '원룸'},
    {id: 12, label: '오피스텔'},
    {id: 13, label: '아파트'},
    {id: 14, label: '빌라'},
    {id: 15, label: '주택'},
    {id: 16, label: '원룸'},
    {id: 17, label: '오피스텔'},
    {id: 18, label: '아파트'},
    {id: 19, label: '빌라'},
    {id: 20, label: '주택'},
    {id: 21, label: '원룸'}
  ]
  
  const arr4 = [
    { value: '1', text: '건물' },
    { value: '2', text: '월세' },
    { value: '3', text: '전세' },
    { value: '4', text: '반전세' }
  ]
  const arr5 = [{id: 1, label: '즉시입주'}, {id: 2, label: '조절즉시'}, {id: 3, label: '날짜선택'}]
  
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])

  
  // 파일 업로드 핸들러
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || [])
      setUploadedFiles((prevFiles) => [...prevFiles, ...files]) // 기존 파일 뒤에 추가
    }
  
    // 이미지 삭제 핸들러
    const handleRemoveImage = (index: number) => {
      setUploadedFiles((prevFiles) => prevFiles.filter((_, i) => i !== index))
    }

    const [selectedValues, setSelectedValues] = useState({
      admin: '',
      direction: '',
      recomm: '',
      room: '',
      bathroom: '',
    })

    // 공통 onChange 핸들러
    const handleOptionChange = (key: string) => (option: { value: string; text: string }) => {
      setSelectedValues(prevValues => ({
        ...prevValues,
        [key]: option.value, // 해당 key에 맞는 값을 업데이트
      }))
    }
    


  return (
    <>
      <Header />
      <Wrapper>
        <ContantWrap>
          <TitleWrapper>
            <Title>매물등록</Title>  {/* 매물등록 제목 */}
            <ASelector options={arr4} value={selectedValues.admin} onChange={handleOptionChange('admin')}/>  
          </TitleWrapper>
          <Table>
            {/* 테이블 제목을 좌측 상단에 표시 */}
            <TableCaption>매물정보</TableCaption>
            <tbody>
              <tr>
                <SpecialCell>거래종류</SpecialCell>
                <Cell>
                  <ARadioButtonGroup items={arr}  />
                </Cell>
                <SpecialCell>거래방식</SpecialCell>
                <Cell>
                  <ARadioButtonGroup items={arr2}  />
                </Cell>
              </tr>
              <tr>
                <SpecialCell>매물명</SpecialCell>
                <Cell>
                    <AInput width='100%' placeholder='매물명'/>
                </Cell>
                <SpecialCell>세대호수</SpecialCell>
                <Cell>
                  <AInput width='100%' placeholder='세대호수'/>
                </Cell>
              </tr>
              <tr>
                <SpecialCell>현관비번</SpecialCell>
                <Cell>
                  <AInput width='100%' placeholder='현관비번'/>
                </Cell>
                <SpecialCell>연락처1</SpecialCell>
                <Cell>
                  <AInput width='100%' placeholder='연락처1'/>
                </Cell>
              </tr>
              <tr>
                <SpecialCell>세대비번</SpecialCell>
                <Cell>
                  <AInput width='100%' placeholder='세대비번'/>
                </Cell>
                <SpecialCell>연락처2</SpecialCell>
                <Cell>
                  <AInput width='100%'  placeholder='연락처2'/>
                </Cell>
              </tr>
            </tbody>
          </Table>

          <Table>
            {/* 테이블 제목을 좌측 상단에 표시 */}
            <TableCaption>거래종류</TableCaption>
            <tbody>
              <tr>
                <SpecialCell>보증금/월세(만원)</SpecialCell>
                <CellInput>
                <AInput width='48%' placeholder='보증금'/>
                <AInput width='48%' placeholder='월세'/>
                </CellInput>
                <SpecialCell>방향/추천</SpecialCell>
                <CellInput>
                  <ASelector options={arr4} value={selectedValues.direction} onChange={handleOptionChange('direction')}/>
                  <ASelector options={arr4} value={selectedValues.recomm} onChange={handleOptionChange('recomm')}/>
                </CellInput>
              </tr>
              <tr>
                <SpecialCell>방/욕실</SpecialCell>
                <CellInput>
                <ASelector options={arr4} value={selectedValues.room} onChange={handleOptionChange('room')}/>
                <ASelector options={arr4} value={selectedValues.bathroom} onChange={handleOptionChange('bathroom')}/>
                </CellInput>
                <SpecialCell>입주정보</SpecialCell>
                <Cell>
                  <ARadioButtonGroup items={arr5}  />
                </Cell>
              </tr>
              <tr>
                <SpecialCell >특이사항</SpecialCell>
                <Cell colSpan={3}>
                <ACheckBoxGroup cols={6}  items={arr3} />

                </Cell>
                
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
                  <AButton >주소찾기</AButton> 
                </BtnCell>
                <MapCell rowSpan={3}>주소 검색을 하시면 해당 위치가 지도에 표시됩니다.</MapCell>
                
              </tr>
              <tr>
                <SpecialCell>도로명주소</SpecialCell>
                <Cell>
                    <AInput width='100%' placeholder='도로명주소'/>
                </Cell>
                
              </tr>
              <tr>
                <SpecialCell>지번주소</SpecialCell>
                <Cell>
                  <AInput width='100%' placeholder='지번주소'/>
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
                 <ATextarea width={'100%'}/>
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
                  <ImageContainer id="imageContainer">
                  {uploadedFiles.length > 0 &&
                      uploadedFiles.map((file, index) => (
                      <ImageWrapper key={index}>
                          <ImagePreview src={URL.createObjectURL(file)} alt="Uploaded" />
                          <RemoveButton onClick={() => handleRemoveImage(index)}>X</RemoveButton>
                      </ImageWrapper>
                      ))}
                  </ImageContainer>
                </Cell>
              </tr>
            </tbody>
          </Table>
          <div style={{textAlign:'center'}}>
          <AButton >저장하기</AButton> 
          </div>
        </ContantWrap>
      </Wrapper>
    </>
  )
}

export default ProdRegistration
