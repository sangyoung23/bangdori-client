import { ReactNode } from 'react'

export interface AButtonPropsType {
    children?: ReactNode
    disabled?: boolean
    mr?: string
    width?: string
    onClick?: () => void
}
