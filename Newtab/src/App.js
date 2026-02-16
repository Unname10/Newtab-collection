import './App.scss';

import Background from './components/Background/Background';
import Nav from './components/Nav';
import { spawn_snow, spawnSnowCSS, toggle_snow } from './components/utils/Snow';
import { DataContext } from './Data/DataContext';
import { useEffect, useContext } from 'react';

function App() {
    const { snows } = useContext(DataContext);

    useEffect(() => {
        if (snows.numberOfSnows > 0) {
            toggle_snow(true);
            spawn_snow(snows.numberOfSnows);
            spawnSnowCSS(snows.numberOfSnows);

            return () => {
                toggle_snow(false);
            };
        }
    }, [snows.numberOfSnows]);

    return (
        <div className="App">
            <Background />
            <div id="snow"></div>
            <div>
                <div className="topGradient"></div>
                <div className="bottomGradient"></div>
            </div>
            <Nav />
        </div>
    );
}

export default App;
