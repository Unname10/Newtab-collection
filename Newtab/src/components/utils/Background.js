export let intervalId;

const loadRandomImage = (numberOfImages) => {
    return `url('./static/media/backgrounds/${
        Math.floor(Math.random() * numberOfImages) + 1
    }.png')`;
};

const setSpecificImage = (backgroundRef, image) => {
    backgroundRef.current.style.backgroundImage = image;
};
const startSlideshow = (backgroundRef, backgroundRef2, numberOfImages, changeBgTime) => {
    intervalId = setInterval(() => {
        if (backgroundRef2.current.style.opacity !== '1') {
            backgroundRef.current.style.opacity = 0;
            setTimeout(() => {
                backgroundRef2.current.style.opacity = 1;
                setSpecificImage(backgroundRef, loadRandomImage(numberOfImages));
            }, 300);
        } else {
            backgroundRef2.current.style.opacity = 0;
            setTimeout(() => {
                backgroundRef.current.style.opacity = 1;
                setSpecificImage(backgroundRef2, loadRandomImage(numberOfImages));
            }, 300);
        }
    }, changeBgTime);
};

const stopSlideshow = () => {
    clearInterval(intervalId);
};

export { loadRandomImage, startSlideshow, setSpecificImage, stopSlideshow };
