/**
 * Client-side Web Audio synthesizer for gamelan-style sounds and UI feedback
 */

let audioCtx: AudioContext | null = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playSuccessChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Quick double high notes
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(523.25, now); // C5
    osc1.frequency.setValueAtTime(659.25, now + 0.12); // E5
    
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1046.50, now); // C6
    osc2.frequency.setValueAtTime(1318.51, now + 0.12); // E6
    
    gainNode.gain.setValueAtTime(0.15, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
    
    osc1.connect(gainNode);
    osc2.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc1.start(now);
    osc2.start(now);
    
    osc1.stop(now + 0.4);
    osc2.stop(now + 0.4);
  } catch (e) {
    console.warn('Audio feedback failed', e);
  }
}

export function playErrorChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.25);
    
    gainNode.gain.setValueAtTime(0.15, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.25);
  } catch (e) {
    console.warn('Audio feedback failed', e);
  }
}

export function playClickSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    osc.frequency.exponentialRampToValueAtTime(400, now + 0.08);
    
    gainNode.gain.setValueAtTime(0.08, now);
    gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.08);
  } catch (e) {
    console.warn('Audio feedback failed', e);
  }
}

/**
 * Simulates a beautiful bell-like traditional Javanese Slendro / Gamelan Saron sound
 * based on syllable selected
 */
export function playSyllableSound(syllable: string) {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Choose fundamental frequency based on syllable mapping (Slendro or Pelog feel)
    let freq = 440;
    switch (syllable.toLowerCase()) {
      case 'ha': freq = 311.13; break; // Eb4
      case 'na': freq = 349.23; break; // F4
      case 'ca': freq = 392.00; break; // G4
      case 'ra': freq = 466.16; break; // Bb4
      case 'ka': freq = 523.25; break; // C5
      default: freq = 440;
    }
    
    // Traditional metalophones have a strike (high rich partials) and a warm hum (fundamental)
    const fundamental = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const strike = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const strikeGain = ctx.createGain();
    
    // Sound 1: Fundamental hum
    fundamental.type = 'sine';
    fundamental.frequency.setValueAtTime(freq, now);
    
    // Sound 2: Soft bell-like overtone (typically ~2.7x or ~3.1x the fundamental)
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2.7, now);
    
    // Sound 3: High impact transient
    strike.type = 'triangle';
    strike.frequency.setValueAtTime(freq * 4.4, now);
    
    // Control main volume envelope (exponential decay like a struck bronze slab)
    gainNode.gain.setValueAtTime(0.2, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
    
    // Strike is extremely fast and dies out immediately 
    strikeGain.gain.setValueAtTime(0.3, now);
    strikeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    
    fundamental.connect(gainNode);
    overtone.connect(gainNode);
    strike.connect(strikeGain);
    
    gainNode.connect(ctx.destination);
    strikeGain.connect(ctx.destination);
    
    fundamental.start(now);
    overtone.start(now);
    strike.start(now);
    
    fundamental.stop(now + 1.2);
    overtone.stop(now + 1.2);
    strike.stop(now + 1.2);
    
  } catch (e) {
    console.warn('Audio synthesis failed', e);
  }
}
