const loadedSounds = {};

export function loadSound(url) {
  if (!loadedSounds[url]) {
    loadedSounds[url] = new Audio(`${import.meta.env.VITE_API_URL}${url}`);
  }
  return loadedSounds[url];
}

export function playSound(url, volume) {
  const sound = loadSound(url).cloneNode();
  sound.volume = volume;
  sound.play().catch((error) => console.error('Could not play sound', error));
}