// List of available sybau images/gifs
export const SYBAU_IMAGES = [
    "/sybau/sybau.1.jpg",
    "/sybau/sybau.2.gif",
    "/sybau/sybau.4.jpg",
    "/sybau/sybau.6.gif",
    "/sybau/sybau.7.gif",
    "/sybau/sybau.8.gif",
    "/sybau/sybau.9.gif",
    "/sybau/sybau.10.gif",
    "/sybau/sybau.11.jpeg",
  ];
  
  // List of available sybau audio files
  export const SYBAU_AUDIO = [
    "/sybau_audio/ltg-sybau-broke.mp3",
    "/sybau_audio/ltg-sybau.mp3",
    "/sybau_audio/sybau-shutchobaup-sybau-sybau.mp3",
    "/sybau_audio/sybau-sound.mp3",
    "/sybau_audio/sybau.mp3",
  ];
  
  /**
   * Get a random image/gif from the sybau folder
   */
  export function getRandomSybauImage(): string {
    return SYBAU_IMAGES[Math.floor(Math.random() * SYBAU_IMAGES.length)];
  }
  
  /**
   * Get a random audio file from the sybau_audio folder
   */
  export function getRandomSybauAudio(): string {
    return SYBAU_AUDIO[Math.floor(Math.random() * SYBAU_AUDIO.length)];
  }