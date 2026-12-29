import { PANEL_BUTTON_STYLE, CONTROL_LABEL_STYLE, SLIDER_STYLE, SLIDERS } from '../consts/constControls.js';

function Controls({ player, settings, onChange }) {
    return (
        <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-lg bg-[#1d2027] p-3">
            <button className={PANEL_BUTTON_STYLE} onClick={player.isPlaying ? player.pause : player.play}>
                {player.isPlaying ? '⏸ השהיה' : '▶ נגינה'}
            </button>
            <button className={PANEL_BUTTON_STYLE} onClick={player.stop}>⏮ חזרה להתחלה</button>

            <label className={CONTROL_LABEL_STYLE}>
                <input
                    type="checkbox"
                    className="accent-[#7c9cff]"
                    checked={settings.isLooping}
                    onChange={(e) => onChange({ isLooping: e.target.checked })}
                />
                לופ
            </label>

            {SLIDERS.map(({ key, label, min, max, step, format }) => (
                <label key={key} className={CONTROL_LABEL_STYLE}>
                    {label}: {format ? format(settings[key]) : settings[key]}
                    <input
                        type="range"
                        className={SLIDER_STYLE}
                        min={min}
                        max={max}
                        step={step}
                        value={settings[key]}
                        onChange={(e) => onChange({ [key]: Number(e.target.value) })}
                    />
                </label>
            ))}
        </div>
    );
}

export default Controls;