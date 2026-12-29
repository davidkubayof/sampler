const API_URL = import.meta.env.VITE_API_URL;

export async function getInstruments() {
    const response = await fetch(`${API_URL}/api/instruments`);
    if (!response.ok) {
        throw new Error("Failed to load instruments");
    }
    return response.json();
}

export async function getInstrument(id) {
    const response = await fetch(`${API_URL}/api/instruments/${id}`);
    if (!response.ok) {
        throw new Error(`Failed to load instrument "${id}"`);
    }
    return response.json();
}
export async function getState() {
    const response = await fetch(`${API_URL}/api/state`);
    if (!response.ok) {
        throw new Error("Failed to load state");
    }
    return response.json();
}

export async function saveState(state) {
    const response = await fetch(`${API_URL}/api/state`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
    });
    if (!response.ok) {
        throw new Error("Failed to save state");
    }
    return response.json();
}