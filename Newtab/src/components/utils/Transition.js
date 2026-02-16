const showList = (Ref) => {
    Ref.current.style.opacity = '1';
    Ref.current.style.height = `${Ref.current.scrollHeight}px`;
    Ref.current.style.width = '48vw';
    Ref.current.style.border = '1px solid rgba(255, 255, 255, 0.75)';
};

const hideList = (Ref) => {
    Ref.current.style.opacity = '0';
    Ref.current.style.height = '';
    Ref.current.style.width = '';
    Ref.current.style.border = '';
};

export { showList, hideList };
