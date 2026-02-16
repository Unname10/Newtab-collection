import Clock from '../Clock';
import MostVisited from '../MostVisited';
import Apps from '../Apps';
import Config from '../Config/Config';
import { useRef, useEffect, useState, createContext } from 'react';
import './Nav.scss';

export const NavContext = createContext();

function Nav() {
    const [hideNavAfter5s, setHideNavAfter5s] = useState(true);
    const [showMostVisited, setShowMostVisited] = useState(true);
    const [showApps, setShowApps] = useState(true);
    const NavRef = useRef();

    useEffect(() => {
        if (hideNavAfter5s) {
            const hideNav = () => {
                NavRef.current.style.opacity = 0;
            };
            let idleTimer = setTimeout(hideNav, 5000); // 5000 is the default hidden nav time
            const resetIdle = () => {
                if (NavRef.current.style.opacity === '0')
                    NavRef.current.style.opacity = 1;
                clearTimeout(idleTimer);
                idleTimer = setTimeout(hideNav, 5000);
            };

            document.onmousemove = resetIdle;
            document.onkeydown = resetIdle;
            document.onclick = resetIdle;
            document.onkeyup = resetIdle;
            return () => clearTimeout(idleTimer);
        } else {
            document.onmousemove = '';
            document.onkeydown = '';
            document.onclick = '';
            document.onkeyup = '';
        }
    }, [hideNavAfter5s]);

    const value = {
        nav: { hideNavAfter5s, setHideNavAfter5s },
        mostVisited: { showMostVisited, setShowMostVisited },
        apps: { showApps, setShowApps },
    };

    useEffect(() => {
        chrome.storage.local.get((storageData) => {
            if (storageData.hideNavAfter5s !== undefined)
                setHideNavAfter5s(storageData.hideNavAfter5s);
            if (storageData.showMostVisited !== undefined)
                setShowMostVisited(storageData.showMostVisited);
            if (storageData.showApps !== undefined) setShowApps(storageData.showApps);
        });
    }, []);

    return (
        <NavContext.Provider value={value}>
            <div ref={NavRef} style={{ transition: 'opacity .5s ease-in-out' }}>
                <nav>
                    {showMostVisited && <MostVisited />}
                    {showApps && <Apps />}
                </nav>
                <Config />
                <Clock />
            </div>
        </NavContext.Provider>
    );
}

export default Nav;
