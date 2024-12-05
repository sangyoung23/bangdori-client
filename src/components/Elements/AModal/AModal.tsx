import React, { useState, useEffect } from 'react'
import AButton from 'components/Elements/AButton/AButton'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'
import { AModalProps } from 'types/aModal.type'
import {
    ModalOverlay,
    ModalContainer,
    ModalHeader,
    ModalTitle,
    CloseButton,
    ModalContent,
    ButtonGroup,
} from './AModal.styles'

const AModal: React.FC<AModalProps> = ({ value, title, onClose, children }) => {
    const [isOpen, setIsOpen] = useState(value)

    useEffect(() => {
        setIsOpen(value)
    }, [value])

    const closeModal = () => {
        onClose(false)
    }

    return (
        <>
            {isOpen && (
                <ModalOverlay>
                    <ModalContainer>
                        <ModalHeader>
                            <ModalTitle>{title}</ModalTitle>
                            <CloseButton onClick={closeModal}>
                                <FontAwesomeIcon icon={faXmark} />
                            </CloseButton>
                        </ModalHeader>
                        <ModalContent>{children}</ModalContent>
                        <ButtonGroup>
                            {/* 저장 api 연결 */}
                            <AButton>저장</AButton>
                            <AButton onClick={closeModal}>닫기</AButton>
                        </ButtonGroup>
                    </ModalContainer>
                </ModalOverlay>
            )}
        </>
    )
}

export default AModal
