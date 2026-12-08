import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {useLenis} from 'lenis/react'
// This file uses the location to retrive the current URL 
// and then uses the useLayoutEffect hook to scroll the window to 
// the top whenever the pathname changes.
export const useScrollToTop = () => {
    const { pathname } = useLocation()
    const lenis = useLenis()

    useLayoutEffect(() => {
        if (lenis) {
            lenis.scrollTo(0, { immediate: true })
        }else{
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'instant',
            });
        }
    }, [pathname, lenis])
}