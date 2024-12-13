import React, { useState, useRef, useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser } from '@fortawesome/free-solid-svg-icons'
import { faRightFromBracket } from '@fortawesome/free-solid-svg-icons'
import {
    DropdownContainer,
    UserProfileImage,
    DropdownMenu,
    DropdownItem,
    ItemIcon,
    ItemText,
    UserInfo,
    UserDetails,
    UserName,
    UserEmail,
} from './UserDropdown.styles'
import userImg from 'assets/img/monkey.jpg'
import AModal from 'components/Elements/AModal/AModal'
import AInput from 'components/Elements/AInput/AInput'

const UserDropdown = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [modalOpen, setModalOpen] = useState(false)

    const dropdownRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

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
        // TODO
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
                <DropdownMenu modalOpen={modalOpen} isOpen={isOpen}>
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
