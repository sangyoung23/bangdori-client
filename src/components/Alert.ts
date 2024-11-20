import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

interface AlertType {
    icon: 'success' | 'error' | 'warning' | 'info' | 'question'
    title: string
    text: string
}

export const useAlert = ({ icon, title, text }: AlertType) => {
    const MySwal = withReactContent(Swal)

    function open() {
        MySwal.fire({
            icon: icon,
            title: title,
            text: text,
            confirmButtonText: 'OK',
            confirmButtonColor: '#429f50',
        }).then(() => {
            MySwal.close()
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
        }).then(() => {
            // confirm 같은 경우에는 예를 눌렀을 때 해당 then 문에서 특정 로직을
            // 처리할 수 있다. 예를 들어 로그인 페이지로 redirect를 시킨다던지
            MySwal.close()
        })
    }

    return {
        open,
        confirm,
    }
}
