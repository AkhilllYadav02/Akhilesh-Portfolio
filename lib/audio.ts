"use client";

class AudioEngine {
  private audioContext: AudioContext | null = null;
  private isInitialized = false;

  private init() {
    if (typeof window === "undefined") return;
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    // Resume context if suspended (browser autoplay policy)
    if (this.audioContext.state === "suspended") {
      this.audioContext.resume();
    }
    
    this.isInitialized = true;
  }

  // Play a tiny, high-frequency tick for typing
  playTypingSound() {
    this.init();
    if (!this.audioContext) return;

    const t = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.type = "sine";
    // Very high pitch, very short duration
    osc.frequency.setValueAtTime(800 + Math.random() * 200, t);
    
    // Tiny volume
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.015, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.03);

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.start(t);
    osc.stop(t + 0.03);
  }

  // Play an ascending "swoosh/pop" for sending a message
  playSendSound() {
    this.init();
    if (!this.audioContext) return;

    const t = this.audioContext.currentTime;
    const osc = this.audioContext.createOscillator();
    const gain = this.audioContext.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(300, t);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.1);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.05, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);

    osc.connect(gain);
    gain.connect(this.audioContext.destination);

    osc.start(t);
    osc.stop(t + 0.15);
  }

  // Play a pleasant double-pop for receiving a message
  playReceiveSound() {
    this.init();
    if (!this.audioContext) return;

    const playTone = (freq: number, startTime: number) => {
      if (!this.audioContext) return;
      const osc = this.audioContext.createOscillator();
      const gain = this.audioContext.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.2, startTime + 0.05);

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.05, startTime + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.1);

      osc.connect(gain);
      gain.connect(this.audioContext.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.1);
    };

    const t = this.audioContext.currentTime;
    playTone(500, t);
    playTone(700, t + 0.1);
  }
}

// Export a singleton instance
export const audio = new AudioEngine();
