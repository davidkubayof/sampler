import { NOTE_NAME_STYLE, CELL_STYLE } from "../consts/constGrid.js";

function getColumnNumbers(columns) {
    const numbers = [];
    for (let column = 0; column < columns; column++) {
        numbers.push(column);
    }
    return numbers;
}

function Grid({ rows, columns, activeCells, currentColumn, onToggleCell }) {
    const columnNumbers = getColumnNumbers(columns);
    return (
        <div className="mb-4 overflow-x-auto" dir="ltr">
            {rows.map((row) => (
                <div key={`${row.instrumentId}-${row.noteName}`} className="mb-1 flex gap-1">
                    <span className={NOTE_NAME_STYLE}>{row.noteName}</span>
                    {columnNumbers.map((column) => {
                        const cellId = `${row.instrumentId}-${row.noteName}-${column}`;
                        const isActive = activeCells.includes(cellId);
                        return (
                            <button
                                key={column}
                                className={`${CELL_STYLE} ${column === currentColumn ? 'border-white' : 'border-transparent'}`}
                                style={isActive ? { backgroundColor: row.color } : undefined}
                                aria-label={`${row.noteName} ${column + 1}`}
                                aria-pressed={isActive}
                                onClick={() => {onToggleCell(cellId, row.url)}}
                            />
                        );
                    })}
                </div>
            ))}
        </div>
    );
}

export default Grid;
