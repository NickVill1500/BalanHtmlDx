const NOTAS = {
            'DO0': 16.35,  'DO#0': 17.32,  'RE0': 18.35,  'RE#0': 19.45,  'MI0': 20.60,  'FA0': 21.83,  'FA#0': 23.12,  'SOL0': 24.50,  'SOL#0': 25.96, 'LA0': 27.50, 'LA#0': 29.14, 'SI0': 30.87,
            'DO1': 32.70,  'DO#1': 34.65,  'RE1': 36.71,  'RE#1': 38.89,  'MI1': 41.20,  'FA1': 43.65,  'FA#1': 46.25,  'SOL1': 49.00,  'SOL#1': 51.91, 'LA1': 55.00, 'LA#1': 58.27, 'SI1': 61.74,
            'DO2': 65.41,  'DO#2': 69.30,  'RE2': 73.42,  'RE#2': 77.78,  'MI2': 82.41,  'FA2': 87.31,  'FA#2': 92.50,  'SOL2': 98.00,  'SOL#2': 103.83, 'LA2': 110.00, 'LA#2': 116.54, 'SI2': 123.47,
            'DO3': 130.81, 'DO#3': 138.59, 'RE3': 146.83, 'RE#3': 155.56, 'MI3': 164.81, 'FA3': 174.61, 'FA#3': 185.00, 'SOL3': 196.00, 'SOL#3': 207.65, 'LA3': 220.00, 'LA#3': 233.08, 'SI3': 246.94,
            'DO4': 261.63, 'DO#4': 277.18, 'RE4': 293.66, 'RE#4': 311.13, 'MI4': 329.63, 'FA4': 349.23, 'FA#4': 369.99, 'SOL4': 392.00, 'SOL#4': 415.30, 'LA4': 440.00, 'LA#4': 466.16, 'SI4': 493.88,
            'DO5': 523.25, 'DO#5': 554.37, 'RE5': 587.33, 'RE#5': 622.25, 'MI5': 659.25, 'FA5': 698.46, 'FA#5': 739.99, 'SOL5': 783.99, 'SOL#5': 830.61, 'LA5': 880.00, 'LA#5': 932.33, 'SI5': 987.77,
            'DO6': 1046.50,'DO#6': 1109.73,'RE6': 1174.66,'RE#6': 1244.51,'MI6': 1318.51,'FA6': 1396.91,'FA#6': 1479.98,'SOL6': 1567.98,'SOL#6': 1661.22,'LA6': 1760.00,'LA#6': 1864.66,'SI6': 1975.53,
            'DO7': 2093.00,'DO#7': 2217.46,'RE7': 2349.32,'RE#7': 2489.02,'MI7': 2637.02,'FA7': 2793.83,'FA#7': 2959.96,'SOL7': 3135.96,'SOL#7': 3322.44,'LA7': 3520.00,'LA#7': 3729.31,'SI7': 3951.07,
            'DO8': 4186.01,'DO#8': 4434.92,'RE8': 4698.64,'RE#8': 4978.03,'MI8': 5274.04,'FA8': 5587.65,'FA#8': 5919.91,'SOL8': 6271.93,'SOL#8': 6644.88,'LA8': 7040.00,'LA#8': 7458.62,'SI8': 7902.13
        };

const avivaPastoral = [

            //MELODIA DE FONDO

            { nota: 'RE3', time: 0.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 0.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 0.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 1.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'DO#3', time: 1.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 1.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 2.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 2.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'DO3', time: 3.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 3.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 3.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 4.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'SI2', time: 4.5, duration: 1.5, tipo: 'sine' },
            { nota: 'SI1', time: 4.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 5.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 5.5, duration: 0.5, tipo: 'triangle' },

            //PRIMERA PARTE

            { nota: 'RE3', time: 6.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 6.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 6.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 7.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'RE5', time: 6.0, duration: 1.0, tipo: 'sine' },

            { nota: 'DO#3', time: 7.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 7.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 8.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 8.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'MI5', time: 7.5, duration: 1.0, tipo: 'sine' },

            { nota: 'DO3', time: 9.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 9.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 9.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 10.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'FA5', time: 9.0, duration: 1.0, tipo: 'sine' },

            { nota: 'SI2', time: 10.5, duration: 1.5, tipo: 'sine' },
            { nota: 'SI1', time: 10.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 11.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 11.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'SOL5', time: 10.5, duration: 1.0, tipo: 'sine' },

            //SEGUNDA PARTE

            { nota: 'RE3', time: 12.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 12.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 12.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 13.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'RE5', time: 12.0, duration: 0.25, tipo: 'sine' },
            { nota: 'MI5', time: 12.25, duration: 0.25, tipo: 'sine' },
            { nota: 'RE5', time: 12.5, duration: 1.0, tipo: 'sine' },

            { nota: 'DO#3', time: 13.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 13.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 14.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 14.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'DO5', time: 13.5, duration: 1.5, tipo: 'sine' },

            { nota: 'DO3', time: 15.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 15.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 15.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 16.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'SI4', time: 15.0, duration: 1.5, tipo: 'sine' },

            { nota: 'SI2', time: 16.5, duration: 1.5, tipo: 'sine' },
            { nota: 'SI1', time: 16.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 17.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 17.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'SOL4', time: 16.5, duration: 0.5, tipo: 'sine' },
            { nota: 'LA4', time: 17.0, duration: 0.5, tipo: 'sine' },
            { nota: 'SI4', time: 17.5, duration: 0.5, tipo: 'sine' },

            //TERCERA PARTE

            { nota: 'RE3', time: 18.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 18.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 18.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 19.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'SOL5', time: 18.0, duration: 1.0, tipo: 'sine' },

            { nota: 'DO#3', time: 19.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 19.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 20.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 20.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'LA5', time: 19.5, duration: 1.0, tipo: 'sine' },

            { nota: 'DO3', time: 21.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 21.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 21.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 22.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'LA#5', time: 21.0, duration: 1.5, tipo: 'sine' },

            { nota: 'SI2', time: 22.5, duration: 1.5, tipo: 'sine' },
            { nota: 'SI1', time: 22.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 23.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 23.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'DO6', time: 22.5, duration: 1.5, tipo: 'sine' },

            //CUARTA PARTE

            { nota: 'RE3', time: 24.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 24.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 24.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 25.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'LA5', time: 24.0, duration: 0.25, tipo: 'sine' },
            { nota: 'SI5', time: 24.25, duration: 0.25, tipo: 'sine' },
            { nota: 'SOL5', time: 24.5, duration: 1.0, tipo: 'sine' },

            { nota: 'DO#3', time: 25.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 25.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 26.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 26.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'DO3', time: 27.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 27.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 27.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 28.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'RE5', time: 26.5, duration: 0.25, tipo: 'sine' },
            { nota: 'DO5', time: 26.75, duration: 0.25, tipo: 'sine' },
            { nota: 'RE5', time: 27.0, duration: 1.0, tipo: 'sine' },

            { nota: 'SI2', time: 28.5, duration: 1.0, tipo: 'sine' },
            { nota: 'SI1', time: 28.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 29.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'SILENCIO', time: 29.5 , duration: 0.5 },

            //QUINTA PARTE

            { nota: 'RE3', time: 30.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 30.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 30.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 31.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'DO6', time: 30.0, duration: 1.5, tipo: 'sine' },

            { nota: 'DO#3', time: 31.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 31.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 32.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 32.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'LA#5', time: 31.5, duration: 1.5, tipo: 'sine' },

            { nota: 'DO3', time: 33.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 33.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 33.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 34.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'LA5', time: 33.0, duration: 1.5, tipo: 'sine' },

            { nota: 'SI2', time: 34.5, duration: 1.5, tipo: 'sine' },
            { nota: 'SI1', time: 34.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 35.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 35.5, duration: 0.5, tipo: 'triangle' },

            //SEXTA PARTE

            { nota: 'RE3', time: 36.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 36.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 36.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 37.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'DO6', time: 36.0, duration: 1.5, tipo: 'sine' },

            { nota: 'DO#3', time: 37.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 37.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 38.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 38.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'LA#5', time: 37.5, duration: 1.5, tipo: 'sine' },

            { nota: 'DO3', time: 39.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 39.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 39.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 40.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'LA5', time: 39.0, duration: 1.5, tipo: 'sine' },

            { nota: 'SI2', time: 40.5, duration: 1.5, tipo: 'sine' },
            { nota: 'SI1', time: 40.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 41.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 41.5, duration: 0.5, tipo: 'triangle' },

            //SEPTIMA PARTE

            { nota: 'RE3', time: 42.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 42.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 42.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 43.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'SOL5', time: 42.0, duration: 1.0, tipo: 'sine' },

            { nota: 'DO#3', time: 43.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 43.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 44.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 44.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'FA5', time: 43.5, duration: 1.0, tipo: 'sine' },

            { nota: 'DO3', time: 45.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 45.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 45.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 46.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'MI5', time: 45.0, duration: 1.5, tipo: 'sine' },

            { nota: 'SI2', time: 46.5, duration: 1.0, tipo: 'sine' },
            { nota: 'SI1', time: 46.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 47.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'SILENCIO', time: 46.5 , duration: 0.5 },

            //OCTAVA PARTE

            { nota: 'RE3', time: 48.0, duration: 1.5, tipo: 'sine' },
            { nota: 'RE2', time: 48.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 48.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 49.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'LA5', time: 48.0, duration: 1.5, tipo: 'sine' },

            { nota: 'DO#3', time: 49.5, duration: 1.5, tipo: 'sine' },
            { nota: 'DO#2', time: 49.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 50.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'FA2', time: 50.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'SOL5', time: 49.5, duration: 0.5, tipo: 'sine' },
            { nota: 'FA5', time: 50.0, duration: 0.5, tipo: 'sine' },

            { nota: 'DO3', time: 51.0, duration: 1.5, tipo: 'sine' },
            { nota: 'DO2', time: 51.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 51.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'MI2', time: 52.0, duration: 0.5, tipo: 'triangle' },

            { nota: 'SI2', time: 52.5, duration: 1.5, tipo: 'sine' },
            { nota: 'SI1', time: 52.5, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 53.0, duration: 0.5, tipo: 'triangle' },
            { nota: 'RE#2', time: 53.5, duration: 0.5, tipo: 'triangle' },

            { nota: 'MI5', time: 50.75, duration: 0.25, tipo: 'sine' },
            { nota: 'RE5', time: 51.0, duration: 1.0, tipo: 'sine' },

        ];
// Melodía y bucle adaptados del HTML de referencia para la espera de Game Over.
let avivaPastoralAudioContext = null;
let avivaPastoralSources = [];
let avivaPastoralLoop = null;
window.avivaPastoralSonando = false;

function detenerAvivaPastoral() {
  window.avivaPastoralSonando = false;
  if (avivaPastoralLoop !== null) {
    clearInterval(avivaPastoralLoop);
    avivaPastoralLoop = null;
  }
  const sourcesToStop = avivaPastoralSources;
  avivaPastoralSources = [];
  sourcesToStop.forEach(source => {
    try { source.stop(); } catch (_) {}
  });
}

async function iniciarAvivaPastoral() {
  detenerAvivaPastoral();
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  if (!avivaPastoralAudioContext) avivaPastoralAudioContext = new AudioContext();
  if (avivaPastoralAudioContext.state === 'suspended') {
    try { await avivaPastoralAudioContext.resume(); } catch (_) { return; }
  }
  if (avivaPastoralAudioContext.state !== 'running') return;

  const duration = Math.max(...avivaPastoral.map(note => note.time + note.duration));
  const playCycle = startTime => {
    avivaPastoral.forEach(note => {
      const begin = startTime + note.time;
      const end = begin + note.duration;
      const gain = avivaPastoralAudioContext.createGain();
      gain.gain.setValueAtTime(0, begin);
      gain.gain.linearRampToValueAtTime(0.2, begin + 0.02);
      gain.gain.setValueAtTime(0.2, end - 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      gain.connect(avivaPastoralAudioContext.destination);

      let source;
      if (note.nota === 'NOISE') {
        const bufferSize = avivaPastoralAudioContext.sampleRate * note.duration;
        const buffer = avivaPastoralAudioContext.createBuffer(1, bufferSize, avivaPastoralAudioContext.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        source = avivaPastoralAudioContext.createBufferSource();
        source.buffer = buffer;
      } else {
        const frequency = NOTAS[note.nota];
        if (!frequency) return;
        source = avivaPastoralAudioContext.createOscillator();
        source.type = note.tipo || 'triangle';
        source.frequency.setValueAtTime(frequency, begin);
      }
      source.connect(gain);
      source.start(begin);
      source.stop(end);
      avivaPastoralSources.push(source);
      source.addEventListener('ended', () => {
        avivaPastoralSources = avivaPastoralSources.filter(activeSource => activeSource !== source);
      }, { once: true });
    });
  };

  let cycleStart = avivaPastoralAudioContext.currentTime + 0.05;
  playCycle(cycleStart);
  avivaPastoralLoop = setInterval(() => {
    cycleStart += duration;
    playCycle(cycleStart);
  }, duration * 1000);
  window.avivaPastoralSonando = true;
}

window.iniciarAvivaPastoral = iniciarAvivaPastoral;
window.detenerAvivaPastoral = detenerAvivaPastoral;
window.prepararAvivaPastoral = () => {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;
  if (!avivaPastoralAudioContext) avivaPastoralAudioContext = new AudioContext();
  if (avivaPastoralAudioContext.state === 'suspended') {
    avivaPastoralAudioContext.resume().catch(() => {});
  }
};
