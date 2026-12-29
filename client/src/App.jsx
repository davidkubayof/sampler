import { useEffect, useState } from 'react';
import { getInstruments, getInstrument, getState, saveState } from './api/api.js';
import Grid from './components/Grid.jsx';
import Controls from './components/Controls.jsx';
import { usePlayer } from './hook/usePlayer.js';
import { buildRows } from './utils/buildRows.js';
import { DEFAULT_SETTINGS, PANEL_BUTTON_STYLE } from './consts/constApp.js';
import InstrumentPicker from './components/InstrumentPicker.jsx';

function App() {
  const [instruments, setInstruments] = useState([]);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState('');
  const rows = buildRows(instruments, settings.instrumentIds);
  const player = usePlayer({ ...settings, rows });

  function updateSettings(changes) {
    setSettings((previous) => ({ ...previous, ...changes }));
    setMessage('');
  }
  function toggleInList(list, value) {
    return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
  }
  function toggleCell(cellId) {
    updateSettings({ activeCells: toggleInList(settings.activeCells, cellId) });
  }
  function toggleInstrument(instrumentId) {
    updateSettings({ instrumentIds: toggleInList(settings.instrumentIds, instrumentId) });
  }

  useEffect(() => {
    async function loadData() {
      try {
        const [list, savedState] = await Promise.all([getInstruments(), getState()]);
        const loadedInstruments = await Promise.all(list.map((item) => getInstrument(item.id)));
        setInstruments(loadedInstruments);
        if (savedState) {
          setSettings({ ...DEFAULT_SETTINGS, ...savedState });
        }
        setIsLoading(false);
      } catch (error) {
        console.error(error);
        setMessage('לא הצלחנו להתחבר לשרת. ודאו שהוא רץ ורעננו את הדף.');
      }
    }
    loadData();
  }, []);
  async function handleSave() {
    try {
      await saveState(settings);
      setMessage('נשמר ✓');
    } catch (error) {
      console.error(error);
      setMessage('השמירה נכשלה');
    }
  }
  if (isLoading) {
    return <p className="min-h-screen bg-[#15171c] p-6 text-center text-[#eee]">{message || 'טוען...'}</p>;
  }
  return (
    <main className="min-h-screen bg-[#15171c] p-6 text-[#eee]">
      <h1 className="mb-5 text-3xl font-bold">🎵 Music Sampler</h1>
      <Controls player={player} settings={settings} onChange={updateSettings} />
      <InstrumentPicker
        instruments={instruments}
        selectedIds={settings.instrumentIds}
        onToggle={toggleInstrument}
      />
      <Grid
        rows={rows}
        columns={settings.columns}
        activeCells={settings.activeCells}
        currentColumn={player.currentColumn}
        onToggleCell={toggleCell}
      />
      <div className="mb-4 flex flex-wrap items-center gap-4">
        <button className={PANEL_BUTTON_STYLE} onClick={handleSave}>💾 שמירה</button>
        <button className={PANEL_BUTTON_STYLE} onClick={() => updateSettings({ activeCells: [] })}>🗑 ניקוי הגריד</button>
        <span role="status">{message}</span>
      </div>
    </main>
  );
}

export default App;
