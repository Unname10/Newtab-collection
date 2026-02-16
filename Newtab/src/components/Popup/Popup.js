import { useEffect } from 'react';
import './Popup.scss';

function Popup({
    title = 'Popup',
    icon = '',
    handleClose = () => {},
    tabs = false,
    style = {},
    tabsName = ['Tabs'],
    activeTab = 0,
    setActiveTab = () => {},
    children,
}) {
    useEffect(() => {
        const checkEsc = (event) => {
            if (event.key === 'Escape') handleClose();
        };
        document.addEventListener('keydown', checkEsc);
        return () => {
            document.removeEventListener('keydown', checkEsc);
        };
    }, []);

    if (!tabs)
        return (
            <div className="popup">
                <div className="dialog" style={style}>
                    <div className="header">
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <img src={icon} alt="Icon" className="popupIcon" />
                            <div className="title">{title}</div>
                        </div>
                        <div className="close" onClick={handleClose}>
                            &times;
                        </div>
                    </div>
                    <div className="content">{children}</div>
                </div>
            </div>
        );
    else
        return (
            <div className="popup">
                <div className="dialog" style={style}>
                    <div className="header">
                        <div className="tabBar">
                            {tabsName.map((name, index) => (
                                <div
                                    key={index}
                                    className={`tabName ${
                                        activeTab === index ? 'active' : ''
                                    }`}
                                    onClick={() => setActiveTab(index)}
                                >
                                    {name}
                                </div>
                            ))}
                        </div>
                        <div className="close fixed" onClick={handleClose}>
                            &times;
                        </div>
                    </div>
                    <div className="content scroll">{children}</div>
                </div>
            </div>
        );
}

export default Popup;
