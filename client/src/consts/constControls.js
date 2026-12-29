export const PANEL_BUTTON_STYLE = 'cursor-pointer rounded-md bg-[#2e323c] px-4 py-2 hover:bg-[#3d4250]';
export const CONTROL_LABEL_STYLE = 'flex items-center gap-2 text-sm';
export const SLIDER_STYLE = 'w-32 cursor-pointer accent-[#7c9cff]';

export const SLIDERS = [
    { key: 'speed', label: 'מהירות', min: 60, max: 480, step: 10 },
    { key: 'volume', label: 'עוצמה', min: 0, max: 1, step: 0.05, format: (value) => `${Math.round(value * 100)}%` },
    { key: 'columns', label: 'עמודות', min: 4, max: 32, step: 1 },
];
