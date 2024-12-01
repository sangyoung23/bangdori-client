export const useSession = () => {
    const setSession = (items: unknown) => {
        sessionStorage.setItem('commCodes', JSON.stringify(items))
    }

    const getSession = (key: string) => {
        const commItems = sessionStorage.getItem(key)
        return commItems ? JSON.parse(commItems) : null
    }

    return { setSession, getSession }
}
