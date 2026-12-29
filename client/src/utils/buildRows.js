export function buildRows(instruments, instrumentIds) {
    const rows = [];
    for (const instrument of instruments) {
        if (!instrumentIds.includes(instrument.id)) {
            continue;
        }
        for (const note of instrument.notes) {
            rows.push({
                instrumentId: instrument.id,
                noteName: note.name,
                url: note.url,
                color: instrument.color,
            });
        }
    }
    return rows;
}