function InstrumentPicker({ instruments, selectedIds, onToggle }) {
  return (
    <div className="mb-4 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-lg bg-[#1d2027] p-3">
      <span className="text-sm">כלים:</span>
      {instruments.map((instrument) => (
        <label key={instrument.id} className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="accent-[#7c9cff]"
            checked={selectedIds.includes(instrument.id)}
            onChange={() => onToggle(instrument.id)}
          />
          {instrument.name}
        </label>
      ))}
    </div>
  );
}

export default InstrumentPicker;
