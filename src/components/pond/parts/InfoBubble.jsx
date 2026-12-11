// kiosk: kept inside the pond box (box), not the browser window
export default function InfoBubble({ info, onClose, box }) {
    const boxW = box?.clientWidth ?? window.innerWidth,
        boxH = box?.clientHeight ?? window.innerHeight;
    const width = Math.min(280, boxW - 24); // fits small phones
    const left = Math.max(12, Math.min(boxW - width - 12, info.x - width / 2));
    // kiosk fix: was 260 px, which sent bubbles below the animal (and under the control bar) on
    // the kiosk's shorter pond. 200 px still leaves room for the bubble above.
    const above = info.y > 200; // flip below if it's near the top
    const style = {
        left,
        width,
        ...(above ? { bottom: boxH - info.y + 28 } : { top: info.y + 28 }),
    };
    return (
        <div className="bubble" style={style} role="status">
            <div className="bubble-head">
                <b>{info.title}</b>
                <button onClick={onClose} aria-label="Close">
                    Close
                </button>
            </div>
            <div className="bubble-fact">{info.fact}</div>
            <div className="bubble-reading">{info.reading}</div>
        </div>
    );
}
