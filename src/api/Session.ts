export const useSession = () => {
    const setSession = (items: unknown) => {
        sessionStorage.setItem('commCodes', JSON.stringify(items))
    }

    const getSession = (key: string) => {
        sessionStorage.getItem(key)
    }

    return { setSession, getSession }
}
