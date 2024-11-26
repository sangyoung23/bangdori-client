import React, { useState, useEffect, Children, ReactNode } from 'react'
import styled from '@emotion/styled'
import AButton from 'components/Elements/AButton'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faXmark } from '@fortawesome/free-solid-svg-icons'

interface AModalProps {
    value: boolean
    title: string
    onClose: (close: boolean) => void
    children?: ReactNode
}

const ModalOverlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
`

const ModalContainer = styled.div`
    background-color: white;
    border-radius: 12px;
    width: 480px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    overflow: hidden;
`

const ModalHeader = styled.div`
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #f0f0f0;
`

const ModalTitle = styled.h2`
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #111827;
`

const CloseButton = styled.button`
    background: none;
    border: none;
    cursor: pointer;
    color: #6b7280;
    transition: color 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 6px;

    &:hover {
        color: #111827;
        background-color: #f3f4f6;
    }
`

const ModalContent = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: left;
    padding: 24px;
    text-align: left;
`

const ModalDescription = styled.p`
    color: #6b7280;
    margin-bottom: 24px;
    line-height: 1.5;
`

const ButtonGroup = styled.div`
    display: flex;
    justify-content: center;
    gap: 12px;
    padding: 0 24px 24px;
`

const Button = styled.button`
    flex: 1;
    padding: 10px 16px;
    border-radius: 8px;
    font-weight: 600;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
`

const CancelButton = styled(Button)`
    background-color: white;
    border: 1px solid #d1d5db;
    color: #111827;

    &:hover {
        background-color: #f9fafb;
    }
`

const ConfirmButton = styled(Button)`
    background-color: #7c3aed;
    color: white;
    border: none;

    &:hover {
        background-color: #6d28d9;
    }
`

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
                        <ModalContent>
                            {children}
                            {/* <ModalDescription>
                                Are you sure you want to deactivate your
                                account? All of your data will be permanently
                                removed. This action cannot be undone.
                            </ModalDescription> */}
                        </ModalContent>
                        <ButtonGroup>
                            <AButton>저장</AButton>
                            <AButton btnType="close" onClick={closeModal}>
                                닫기
                            </AButton>
                        </ButtonGroup>
                    </ModalContainer>
                </ModalOverlay>
            )}
        </>
    )
}

export default AModal
