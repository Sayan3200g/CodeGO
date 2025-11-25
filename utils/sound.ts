
export const playAudio = (type: 'correct' | 'wrong' | 'complete' | 'click') => {
  try {
    const soundEnabled = localStorage.getItem('codinglearn_sound') !== 'false';
    if (!soundEnabled) return;

    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();

    const createOscillator = (freq: number, type: OscillatorType, startTime: number, duration: number, vol: number = 0.1) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      // Fade out to avoid clicking
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + startTime);
      osc.stop(ctx.currentTime + startTime + duration);
    };

    switch (type) {
      case 'correct':
        // C Major chord arpeggio: C5, E5, G5
        createOscillator(523.25, 'sine', 0, 0.1, 0.1);
        createOscillator(659.25, 'sine', 0.1, 0.1, 0.1);
        createOscillator(783.99, 'sine', 0.2, 0.3, 0.1);
        break;
      
      case 'wrong':
        // Dissonant/Low: D3 -> C#3
        createOscillator(146.83, 'sawtooth', 0, 0.2, 0.15);
        createOscillator(138.59, 'sawtooth', 0.1, 0.3, 0.15);
        break;

      case 'complete':
        // Victory fanfare
        createOscillator(523.25, 'triangle', 0, 0.1, 0.1);
        createOscillator(659.25, 'triangle', 0.1, 0.1, 0.1);
        createOscillator(783.99, 'triangle', 0.2, 0.1, 0.1);
        createOscillator(1046.50, 'triangle', 0.3, 0.8, 0.1); // C6
        break;
        
       case 'click':
        // Subtle high pitch click
        createOscillator(800, 'sine', 0, 0.05, 0.03);
        break;
    }

  } catch (e) {
    console.error("Audio playback failed", e);
  }
};
