import React, { useState } from 'react'
// import Header from 'components/Elements/Header'
// import ACheckBoxGroup from 'components/Elements/ACheckBoxGroup'
import AModal from 'components/Elements/AModal'
import AInput from 'components/Elements/AInput'

function Home() {
    const [modalOpen, setModalOpen] = useState(false)
    const handleOpenModal = () => {
        setModalOpen(true)
    }
    const handleCloseModal = (close: boolean) => {
        setModalOpen(close)
    }
    return (
        <div>
            <button onClick={handleOpenModal}>Open Modal</button>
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
                    placeholder="아이디를 입력 해주세요."
                />
                <AInput
                    label="비밀번호"
                    type="password"
                    iconType="password"
                    width="100%"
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
        </div>
    )
}

export default Home
