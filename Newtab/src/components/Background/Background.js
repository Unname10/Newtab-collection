import { memo, useContext, useEffect, useRef } from 'react';
import { DataContext } from '../../Data/DataContext';
import {
    setSpecificImage,
    startSlideshow,
    loadRandomImage,
    stopSlideshow,
    intervalId,
} from '../utils/Background';

function Background() {
    const { background } = useContext(DataContext);
    const backgroundRef = useRef();
    const backgroundRef2 = useRef();

    useEffect(() => {
        if (background.slideshow && background.numberOfImages > 1) {
            if (
                backgroundRef.current !== undefined &&
                backgroundRef2.current !== undefined
            ) {
                const image = backgroundRef.current.style.backgroundImage
                    ? backgroundRef.current.style.backgroundImage.slice(1, -1)
                    : loadRandomImage(background.numberOfImages);
                const image2 = backgroundRef2.current.style.backgroundImage
                    ? backgroundRef2.current.style.backgroundImage.slice(1, -1)
                    : loadRandomImage(background.numberOfImages);
                setSpecificImage(backgroundRef, image);
                setSpecificImage(backgroundRef2, image2);
                startSlideshow(
                    backgroundRef,
                    backgroundRef2,
                    background.numberOfImages,
                    background.changeBgTime
                );
            }

            return () => stopSlideshow();
        } else if (intervalId === undefined)
            setSpecificImage(backgroundRef, loadRandomImage(background.numberOfImages));
    }, [background.changeBgTime, background.numberOfImages, background.slideshow]);

    return (
        <>
            <div className="background" ref={backgroundRef}></div>
            <div className="background" ref={backgroundRef2}></div>
        </>
    );
}

export default memo(Background);
