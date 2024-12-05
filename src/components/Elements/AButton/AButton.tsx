import { Button } from './AButton.styles'
import { AButtonPropsType } from 'types/aButton.type'

const AButton = ({
    children,
    disabled,
    mr,
    width,
    onClick,
}: AButtonPropsType) => {
    return (
        <Button width={width} mr={mr} disabled={disabled} onClick={onClick}>
            {children}
        </Button>
    )
}

export default AButton
