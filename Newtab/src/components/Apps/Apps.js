import { memo, useContext, useEffect, useRef, useState } from 'react';
import { showList, hideList } from '../utils/Transition';
import './Apps.scss';

import xmark from '../../assets/icons/circle-xmark-solid.svg';
import plus from '../../assets/icons/plus-solid.svg';
import Popup from '../Popup/Popup';
import { DataContext } from '../../Data/DataContext';

function Apps() {
    const { appsList } = useContext(DataContext);
    const NavContentRef = useRef();
    const UrlRef = useRef();
    const TitleRef = useRef();
    const [addContent, setAddContent] = useState(false);

    const handleAddApps = () => {
        const title = TitleRef.current.value;
        const url = UrlRef.current.value;
        const newAppsList = [...appsList.appsList, { title, url }];

        chrome.storage.local.set({ appsList: newAppsList });
        appsList.setAppsList(newAppsList);
        setAddContent(false);
    };

    const handleRemoveApps = (index) => {
        const newAppsList = [...appsList.appsList];
        newAppsList.splice(index, 1);
        NavContentRef.current.style.height = `${
            NavContentRef.current.scrollHeight - 50
        }px`; // 50 is the height of the item
        chrome.storage.local.set({ appsList: newAppsList });
        appsList.setAppsList(newAppsList);
    };
    useEffect(() => {
        if (addContent) {
            const checkEsc = (event) => {
                if (event.key === 'Enter') handleAddApps();
            };
            document.addEventListener('keydown', checkEsc);
            return () => {
                document.removeEventListener('keydown', checkEsc);
            };
        }
    }, [addContent]);

    return (
        <>
            <div className="nav" onMouseLeave={() => hideList(NavContentRef)}>
                <p className="navTitle" onMouseEnter={() => showList(NavContentRef)}>
                    Ứng dụng
                </p>
                <div className="navContent reduce" ref={NavContentRef}>
                    {appsList.appsList.map((item, index) => (
                        <a key={index} className="item" href={`https://${item.url}`}>
                            <img
                                src={`https://www.google.com/s2/favicons?sz=16&domain_url=${item.url}`}
                                alt="X"
                                className="favicon"
                            />
                            <p className="title">{item.title}</p>
                            <img
                                onClick={(e) => {
                                    e.stopPropagation();
                                    e.preventDefault();
                                    handleRemoveApps(index);
                                }}
                                src={xmark}
                                className="icon"
                            />
                        </a>
                    ))}
                    <div
                        className="item addContent"
                        onClick={() => {
                            setAddContent(true);
                        }}
                    >
                        <img src={plus} className="icon favicon" />
                        <p className="title">Thêm ứng dụng</p>
                    </div>
                </div>
            </div>
            {addContent && (
                <Popup
                    title="Thêm ứng dụng"
                    icon={plus}
                    handleClose={() => setAddContent(false)}
                >
                    <div className="form">
                        <div className="field-Item">
                            <span>https://</span>
                            <input
                                className="form-field"
                                type="text"
                                placeholder="Url trang Web"
                                ref={UrlRef}
                            />
                        </div>
                        <div className="field-Item">
                            <input
                                className="form-field"
                                type="text"
                                placeholder="e.g: Youtube"
                                ref={TitleRef}
                            />
                            <span>Tên ứng dụng</span>
                        </div>
                        <button className="submit" onClick={handleAddApps}>
                            Tạo
                        </button>
                    </div>
                </Popup>
            )}
        </>
    );
}

export default memo(Apps);
