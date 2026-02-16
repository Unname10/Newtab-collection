import { useState, useContext, memo, useEffect } from 'react';
import Popup from '../Popup/Popup';
import { DataContext } from '../../Data/DataContext';
import './Config.scss';
import { NavContext } from '../Nav';

function Config() {
    const [config, setConfig] = useState(false);
    const style = {
        width: '52%',
        height: '32%',
    };
    const { background, snows } = useContext(DataContext);
    const { nav, mostVisited, apps } = useContext(NavContext);
    const [numberOfImages, setNumberOfImages] = useState(24);
    const [numberOfSnows, setNumberOfSnows] = useState(100);

    useEffect(() => {
        setNumberOfImages(background.numberOfImages);
    }, [background.numberOfImages]);
    useEffect(() => {
        setNumberOfSnows(snows.numberOfSnows);
    }, [snows.numberOfSnows]);

    const settingList = [
        {
            title: 'Tự động ẩn thanh điều hướng (sau 5 giây)',
            type: 'toggle',
            defaultChecked: nav.hideNavAfter5s,
            onChange: (e) => {
                nav.setHideNavAfter5s(e.target.checked);
                chrome.storage.local.set({ hideNavAfter5s: e.target.checked });
            },
        },
        {
            title: 'Hiện "Truy cập nhiều nhất"',
            type: 'toggle',
            defaultChecked: mostVisited.showMostVisited,
            onChange: (e) => {
                mostVisited.setShowMostVisited(e.target.checked);
                chrome.storage.local.set({ showMostVisited: e.target.checked });
            },
        },
        {
            title: 'Hiện "Ứng dụng"',
            type: 'toggle',
            defaultChecked: apps.showApps,
            onChange: (e) => {
                apps.setShowApps(e.target.checked);
                chrome.storage.local.set({ showApps: e.target.checked });
            },
        },
        {
            title: 'Trình chiếu',
            type: 'toggle',
            defaultChecked: background.numberOfImages > 1 && background.changeBgTime > 0,
            onChange: (e) => {
                background.setSlideshow(e.target.checked);
                chrome.storage.local.set({ slideshow: e.target.checked });
            },
        },
        {
            title: 'Thời gian chuyển ảnh',
            type: 'dropdownList',
            list: [
                { text: '5 giây', value: 5000 },
                { text: '10 giây', value: 10000 },
                { text: '30 giây', value: 30000 },
                { text: '1 phút', value: 60000 },
                { text: '5 phút', value: 300000 },
                { text: '10 phút', value: 600000 },
                { text: '30 phút', value: 1800000 },
            ],
            defaultValue: background.changeBgTime,
            onChange: (e) => {
                background.setChangeBgTime(e.target.value);
                chrome.storage.local.set({ changeBgTime: e.target.value });
            },
        },
        {
            title: 'Số hình ảnh',
            type: 'input',
            onChange: (e) => {
                setNumberOfImages(e.target.value);
                if (Math.sign(e.target.value) === 1) {
                    e.target.style = '';
                    background.setNumberOfImages(parseInt(e.target.value));
                    chrome.storage.local.set({
                        numberOfImages: parseInt(e.target.value),
                    });
                } else e.target.style.borderColor = '#cb2b2b';
            },
            value: numberOfImages,
        },
        {
            title: 'Số bông tuyết',
            type: 'input',
            onChange: (e) => {
                setNumberOfSnows(e.target.value);
                if (Math.sign(e.target.value) === 1 || Math.sign(e.target.value) === 0) {
                    e.target.style = '';
                    snows.setNumberOfSnows(parseInt(e.target.value));
                    chrome.storage.local.set({
                        numberOfSnows: parseInt(e.target.value),
                    });
                } else e.target.style.borderColor = '#cb2b2b';
            },
            value: numberOfSnows,
        },
    ];

    return (
        <div className="config">
            <p className="title" onClick={() => setConfig(true)}>
                Tùy chọn
            </p>
            {config && (
                <Popup
                    tabs
                    style={style}
                    handleClose={() => setConfig(false)}
                    tabsName={['Cài đặt']}
                    activeTab={0}
                    setActiveTab={() => {}}
                >
                    <div className="setting">
                        {settingList.map((setting, index) => (
                            <div className="option" key={index}>
                                <span className="optionTitle">{setting.title}</span>
                                {setting.type === 'toggle' ? (
                                    <label className="switch">
                                        <input
                                            type="checkbox"
                                            defaultChecked={setting.defaultChecked}
                                            onChange={setting.onChange}
                                        />
                                        <span className="slider"></span>
                                    </label>
                                ) : setting.type === 'input' ? (
                                    <input
                                        className="inputBox"
                                        value={setting.value}
                                        onChange={setting.onChange}
                                    />
                                ) : setting.type === 'dropdownList' ? (
                                    <select
                                        className="dropdownList"
                                        onChange={setting.onChange}
                                        defaultValue={setting.defaultValue}
                                    >
                                        {setting.list.map((item, index) => (
                                            <option key={index} value={item.value}>
                                                {item.text}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <></>
                                )}
                            </div>
                        ))}
                    </div>
                </Popup>
            )}
        </div>
    );
}

export default memo(Config);
