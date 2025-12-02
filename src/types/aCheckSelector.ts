import { SelectObjectType } from 'types/select'

export interface MultiSelectProps {
    options: SelectObjectType[]
    selectedItems?: string[]
    onChange?: (selectedItems: string[]) => void
    placeholder?: string
    mr?: string
}
