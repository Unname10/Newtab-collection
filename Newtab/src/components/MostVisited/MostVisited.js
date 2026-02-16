import { memo, useRef, useState, useEffect } from 'react';
import { showList, hideList } from '../utils/Transition';

function MostVisited() {
    const [data, setData] = useState([]);

    useEffect(() => {
        chrome.topSites.get((data) => {
            setData(data.slice(0, 10));
        });
    }, []);

    const NavContentRef = useRef();

    return (
        <div className="nav" onMouseLeave={() => hideList(NavContentRef)}>
            <p className="navTitle" onMouseEnter={() => showList(NavContentRef)}>
                Truy cập nhiều nhất
            </p>
            <div className="navContent" ref={NavContentRef}>
                {data.map((item, index) => (
                    <a key={index} className="item" href={item.url}>
                        <img
                            src={`https://www.google.com/s2/favicons?sz=16&domain_url=${item.url}`}
                            alt="X"
                            className="favicon"
                        />
                        <p className="title">{item.title}</p>
                    </a>
                ))}
            </div>
        </div>
    );
}

export default memo(MostVisited);
