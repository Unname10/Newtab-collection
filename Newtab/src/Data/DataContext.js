import { createContext, useEffect, useState } from 'react';

export const DataContext = createContext();

function DataProvider({ children }) {
    const [numberOfSnows, setNumberOfSnows] = useState(0);
    const [numberOfImages, setNumberOfImages] = useState(24);
    const [changeBgTime, setChangeBgTime] = useState(5000);
    const [slideshow, setSlideshow] = useState(true);
    const [appsList, setAppsList] = useState([]);
    const value = {
        background: {
            numberOfImages,
            setNumberOfImages,
            changeBgTime,
            setChangeBgTime,
            slideshow,
            setSlideshow,
        },
        snows: { numberOfSnows, setNumberOfSnows },
        appsList: { appsList, setAppsList },
    };

    useEffect(() => {
        chrome.storage.local.get((storageData) => {
            if (storageData.numberOfSnows !== undefined)
                setNumberOfSnows(storageData.numberOfSnows);
            if (storageData.numberOfImages !== undefined)
                setNumberOfImages(parseInt(storageData.numberOfImages));
            if (storageData.changeBgTime !== undefined)
                setChangeBgTime(storageData.changeBgTime);
            if (storageData.slideshow !== undefined) setSlideshow(storageData.slideshow);
            if (storageData.appsList !== undefined) setAppsList(storageData.appsList);
            else {
                const appsList = [
                    {
                        title: 'Youtube',
                        url: 'https://www.youtube.com/',
                    },
                    {
                        title: 'Facebook',
                        url: 'https://www.facebook.com/',
                    },
                ];
                chrome.storage.local.set({ appsList });
                setAppsList(appsList);
            }
        });
    }, []);
    return <DataContext.Provider value={value}> {children} </DataContext.Provider>;
}

export default DataProvider;
