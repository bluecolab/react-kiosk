import { useRef } from 'react';
import { usePond } from './usePond.js';
import Header from './parts/Header.jsx';
import Dock from './parts/Dock.jsx';
import Splash from './parts/Splash.jsx';
import InfoBubble from './parts/InfoBubble.jsx';
import Compass from './parts/Compass.jsx';
import './pond.css';

// kiosk: positions inside the pond box, since the pond no longer fills the whole window
const local = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
};

export default function App() {
    const canvasRef = useRef(null);
    const pond = usePond(canvasRef);
    const boxRef = useRef(null);

    // kiosk: the space bar shortcut is left out, since the kiosk has no keyboard

    if (pond.status === 'error') {
        return (
            <div className="pond-wakes-up">
                <div className="splash">
                    <h1>Could not load pond data</h1>
                    <p>Please try again later.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="pond-wakes-up" ref={boxRef} onPointerDown={pond.wakeSound}>
            <canvas
                ref={canvasRef}
                className="scene"
                onClick={(e) => pond.inspect(...local(e))}
                onMouseMove={(e) => {
                    e.currentTarget.style.cursor = pond.isAnimalAt(...local(e))
                        ? 'pointer'
                        : 'default';
                }}
            />
            {pond.info && (
                <InfoBubble
                    key={pond.info.title}
                    info={pond.info}
                    onClose={pond.closeInfo}
                    box={boxRef.current}
                />
            )}
            {pond.view && (
                <Header pond={pond}>{pond.started && <Compass frame={pond.view.frame} />}</Header>
            )}
            {pond.view && <Dock pond={pond} />}
            {!pond.started && <Splash onStart={pond.start} />}
        </div>
    );
}
