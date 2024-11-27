import React from 'react'
import styled from '@emotion/styled'
import Header from 'components/Elements/Header'
import AInput from 'components/Elements/AInput'

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f7f7fa;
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
  
`

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  border-radius: 8px; /* 테이블 모서리를 둥글게 처리 */
  background-color: #fafafa; /* 배경색을 부드럽게 설정 */
  box-shadow: 0px 2px 10px rgba(0, 0, 0, 0.1); /* 테이블에 부드러운 그림자 효과 */
  margin-top: 40px; /* 테이블과 캡션 사이의 간격 */
  position: relative; /* 캡션을 absolute로 위치시키기 위한 relative 설정 */
  margin-top: 53px;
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
  width: 300px;
  height: 60px;
  padding: 12px 15px;
  text-align: center;
  border: 1px solid #bbb; /* 셀 테두리 색을 진한 회색으로 설정 */
  border-radius: 4px; /* 셀 모서리를 둥글게 처리 */
  background-color: #fff; /* 셀 배경색을 하얀색으로 설정 */
  color: #000;
  font-size: 14px;
  transition: background-color 0.3s ease; /* 부드러운 배경색 전환 효과 */
  
  &:hover {
    background-color: #f0f0f0; /* 셀에 마우스를 올리면 배경색 변화 */
  }
`

// 특별 셀 스타일 (1열, 3열에 적용)
const SpecialCell = styled(Cell)`
  width : 15%;
  background-color: #f9f9f9; /* 특별 셀 배경색 */
`

const ProdRegistration = () => {
  return (
    <>
      <Header />
      <Wrapper>
        <ContantWrap>
          <Title>매물등록</Title>
          <Table>
            {/* 테이블 제목을 좌측 상단에 표시 */}
            <TableCaption>매물정보</TableCaption>

            <tbody>
              <tr>
                <SpecialCell>거래종류</SpecialCell>
                <Cell>Cell 1-2</Cell>
                <SpecialCell>거래방식</SpecialCell>
                <Cell>Cell 1-4</Cell>
              </tr>
              <tr>
                <SpecialCell>매물명</SpecialCell>
                <Cell>
                    <AInput width='100%' />
                </Cell>
                <SpecialCell>세대호수</SpecialCell>
                <Cell>Cell 2-4</Cell>
              </tr>
              <tr>
                <SpecialCell>현관비번</SpecialCell>
                <Cell>Cell 3-2</Cell>
                <SpecialCell>연락처1</SpecialCell>
                <Cell>Cell 3-4</Cell>
              </tr>
              <tr>
                <SpecialCell>세대비번</SpecialCell>
                <Cell>Cell 4-2</Cell>
                <SpecialCell>연락처2</SpecialCell>
                <Cell>Cell 4-4</Cell>
              </tr>
            </tbody>
          </Table>
        </ContantWrap>
      </Wrapper>
    </>
  )
}

export default ProdRegistration
