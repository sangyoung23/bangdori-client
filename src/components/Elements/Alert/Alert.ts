import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'
import { AlertType } from 'types/alert.type'

export const useAlert = ({ icon, title, text }: AlertType) => {
    const MySwal = withReactContent(Swal)

    function open() {
        MySwal.fire({
            icon: icon,
            title: title,
            text: text,
            confirmButtonText: 'OK',
            confirmButtonColor: '#429f50',
        })
    }

    function confirm() {
        MySwal.fire({
            icon: icon,
            title: title,
            text: text,
            showCancelButton: true,
            confirmButtonText: '예',
            cancelButtonText: '아니오',
            confirmButtonColor: '#429f50',
            cancelButtonColor: '#d33',
        })
    }

    return {
        open,
        confirm,
    }
}
