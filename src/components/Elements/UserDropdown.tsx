import React, { useState, useRef, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import styled from '@emotion/styled'
import userImg from 'assets/img/원숭이.jpg'
import AModal from 'components/Elements/AModal'
import AInput from 'components/Elements/AInput'

const DropdownContainer = styled.div`
    position: relative;
`

const UserProfileImage = styled.img`
    width: 43px;
    height: 43px;
    border-radius: 50%;
    cursor: pointer;
    object-fit: cover;
    border: 2px solid #fff;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    transition: box-shadow 0.3s ease-in-out;

    &:hover {
        box-shadow: 0 4px 15px rgba(0, 105, 255, 0.3);
    }
`

const DropdownMenu = styled.div<{ isOpen: boolean }>`
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    width: 200px;
    background-color: white;
    border-radius: 12px;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    opacity: ${props => (props.isOpen ? 1 : 0)};
    visibility: ${props => (props.isOpen ? 'visible' : 'hidden')};
    transform: ${props =>
        props.isOpen ? 'translateY(0)' : 'translateY(-10px)'};
    transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s;
    z-index: 9999;
`

const DropdownItem = styled.div`
    display: flex;
    align-items: center;
    padding: 12px 16px;
    cursor: pointer;
    transition: background-color 0.2s ease;

    &:hover {
        background-color: #f5f5f5;
    }
`

const ItemIcon = styled.div`
    margin-right: 14px;
    display: flex;
    align-items: center;
    color: #666;
`

const ItemText = styled.span`
    font-size: 14px;
    color: #333;
`

const UserInfo = styled.div`
    display: flex;
    align-items: center;
    padding: 16px;
    border-bottom: 1px solid #f0f0f0;
`

const UserDetails = styled.div`
    margin-left: 12px;
`

const UserName = styled.div`
    font-weight: 600;
    font-size: 14px;
    margin-bottom: 4px;
`

const UserEmail = styled.div`
    font-size: 12px;
    color: #666;
`

const UserDropdown = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [modalOpen, setModalOpen] = useState(false)

    const dropdownRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        // 문서 전체에 클릭 이벤트 리스너 추가
        const handleClickOutside = (event: MouseEvent) => {
            // 드롭다운 컨테이너 외부를 클릭했을 때
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false)
            }
        }

        // 이벤트 리스너 추가
        document.addEventListener('mousedown', handleClickOutside)

        // 컴포넌트 언마운트 시 메모리 누수 방지를 위해 이벤트 리스너 제거
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, []) // 빈 의존성 배열로 처음 한 번만 실행

    // 로그인 시 담아둔 회원 정보 디비에서 정보들을 넣어줌
    // avatar 사진은 어떻게 할지 고민좀 해봐야함
    const user = {
        name: '박상용',
        id: 'yong4883',
        avatar: userImg,
    }

    const handleProfileClick = () => {
        setModalOpen(true)
    }

    const handleCloseModal = (close: boolean) => {
        setModalOpen(close)
    }

    const handleLogout = () => {
        // 로그아웃 로직 작성
        alert('Logout clicked')
    }

    return (
        <>
            <DropdownContainer ref={dropdownRef}>
                <UserProfileImage
                    src={user.avatar}
                    alt={user.name}
                    onClick={() => setIsOpen(!isOpen)}
                />
                <DropdownMenu isOpen={isOpen}>
                    <UserInfo>
                        <UserProfileImage
                            src={user.avatar}
                            alt={user.name}
                            style={{
                                width: '48px',
                                height: '40px',
                            }}
                        />
                        <UserDetails>
                            <UserName>{user.name}</UserName>
                            <UserEmail>{user.id}</UserEmail>
                        </UserDetails>
                    </UserInfo>
                    <DropdownItem onClick={handleProfileClick}>
                        <ItemIcon>
                            <FontAwesomeIcon icon={faUser} />
                        </ItemIcon>
                        <ItemText>회원 정보 수정</ItemText>
                    </DropdownItem>
                    <DropdownItem onClick={handleLogout}>
                        <ItemIcon>
                            <FontAwesomeIcon icon={faRightFromBracket} />
                        </ItemIcon>
                        <ItemText>로그아웃</ItemText>
                    </DropdownItem>
                </DropdownMenu>
            </DropdownContainer>
            <AModal
                title="회원 정보 수정"
                value={modalOpen}
                onClose={handleCloseModal}
            >
                <AInput
                    label="아이디"
                    type="text"
                    iconType="user"
                    width="100%"
                    mb="13px"
                    placeholder="아이디를 입력 해주세요."
                />
                <AInput
                    label="비밀번호"
                    type="password"
                    iconType="password"
                    width="100%"
                    mb="13px"
                    placeholder="비밀번호를 입력 해주세요."
                />
                <AInput
                    label="이름"
                    type="text"
                    iconType="name"
                    width="100%"
                    placeholder="이름을 입력 해주세요."
                />
            </AModal>
        </>
    )
}

export default UserDropdown
