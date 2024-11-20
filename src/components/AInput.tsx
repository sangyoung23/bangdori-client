import styled from '@emotion/styled'
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'

const InputContainer = styled.div`
    display: inline-block;
    padding: 0;
    width: 100%;
    height: 20px;
    position: relative;
    flex: 1;
`

const Input = styled.input`
    padding: 8px 20px;
    border: none;
    border-radius: 10px;
    background-color: #f7f7fa;
`

const AInput = () => {
    return (
        <InputContainer>
            <FontAwesomeIcon icon={faMagnifyingGlass} />
            <Input placeholder="작성해주세요" />
        </InputContainer>
    )
}

export default AInput
