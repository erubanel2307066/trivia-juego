import React, { useState, useEffect } from 'react';
import { Trophy, Users, RotateCcw, ArrowLeft, CheckCircle, XCircle, ShieldAlert, Cpu, HardDrive, MousePointer2, Calculator, Mail, Phone } from 'lucide-react';

const GithubIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.17A5.3 5.3 0 0 0 19 4.3a5.2 5.2 0 0 0-.1-3.2s-1.1-.3-3.4 1.2a11.9 11.9 0 0 0-6 0C7.1 1.05 6 1.35 6 1.35a5.2 5.2 0 0 0-.1 3.2A5.3 5.3 0 0 0 4 7.85c0 5.75 3.35 6.78 6.5 7.17A4.7 4.7 0 0 0 9 18v4"></path></svg>
);

const LinkedinIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
);

const FacebookIcon = ({ size }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
);

const CATEGORIES = [
  {
    id: 'conceptos',
    title: 'Conceptos & SW',
    icon: <Cpu className="w-4 h-4" />,
    questions: [
      { id: 'c1', points: 100, question: '¿Qué es una computadora?', options: ['Un procesador de datos para obtener información útil.', 'Un televisor con teclado.', 'Una máquina que solo guarda archivos.'], answerIndex: 0 },
      { id: 'c2', points: 200, question: '¿Cuál característica minimiza errores?', options: ['Velocidad', 'Versatilidad', 'Precisión'], answerIndex: 2 },
      { id: 'c3', points: 300, question: '¿Qué es el Software de Sistema?', options: ['Navegadores como Chrome.', 'Sistemas operativos como Windows o Linux.', 'Antivirus únicamente.'], answerIndex: 1 },
      { id: 'c4', points: 400, question: 'Diferencia entre datos e información:', options: ['Los datos son la entrada bruta; la información el resultado procesado.', 'Son lo mismo.', 'La información entra y los datos salen.'], answerIndex: 0 },
      { id: 'c5', points: 500, question: '¿Qué software permite realizar tareas específicas como escribir?', options: ['Software de Aplicación', 'Software de Sistema', 'Software de Utilidad'], answerIndex: 0 },
      { id: 'c6', points: 600, question: 'La capacidad de realizar múltiples tareas se llama...', options: ['Velocidad', 'Versatilidad', 'Almacenamiento'], answerIndex: 1 },
      { id: 'c7', points: 700, question: 'Un ejemplo de Software de Utilidad es:', options: ['macOS', 'Un Antivirus', 'Microsoft Word'], answerIndex: 1 },
      { id: 'c8', points: 800, question: '¿Qué componente del software gestiona el hardware?', options: ['La aplicación de dibujo', 'El Sistema Operativo', 'El navegador web'], answerIndex: 1 },
    ]
  },
  {
    id: 'hardware',
    title: 'Hardware Int.',
    icon: <HardDrive className="w-4 h-4" />,
    questions: [
      { id: 'h1', points: 100, question: '¿Qué es la CPU?', options: ['El monitor', 'El cerebro de la computadora', 'La memoria a largo plazo'], answerIndex: 1 },
      { id: 'h2', points: 200, question: '¿Qué significa RAM?', options: ['Memoria de Acceso Aleatorio', 'Registro de Almacenamiento Manual', 'Red de Área Moderna'], answerIndex: 0 },
      { id: 'h3', points: 300, question: '¿Qué hace la Placa Base?', options: ['Enfría el sistema', 'Conecta todos los componentes', 'Muestra las imágenes'], answerIndex: 1 },
      { id: 'h4', points: 400, question: 'A mayor Memoria RAM, la computadora tiene mejor...', options: ['Resolución de imagen', 'Capacidad de multitarea', 'Calidad de sonido'], answerIndex: 1 },
      { id: 'h5', points: 500, question: 'Los procesadores modernos usan:', options: ['Un solo núcleo gigante', 'Múltiples núcleos', 'Solo energía solar'], answerIndex: 1 },
      { id: 'h6', points: 600, question: '¿Dónde se insertan las tarjetas de expansión?', options: ['En la Placa Base', 'Dentro del monitor', 'En el teclado'], answerIndex: 0 },
      { id: 'h7', points: 700, question: 'La CPU realiza cálculos y...', options: ['Imprime hojas', 'Toma decisiones lógicas', 'Almacena videos permanentemente'], answerIndex: 1 },
      { id: 'h8', points: 800, question: '¿Qué sucede con la RAM al apagar la PC?', options: ['Se guarda todo', 'Se borra su contenido', 'Se duplica'], answerIndex: 1 },
    ]
  },
  {
    id: 'perifericos',
    title: 'Periféricos',
    icon: <MousePointer2 className="w-4 h-4" />,
    questions: [
      { id: 'p1', points: 100, question: '¿Qué periférico permite introducir texto?', options: ['Monitor', 'Teclado', 'Altavoces'], answerIndex: 1 },
      { id: 'p2', points: 200, question: 'La calidad del monitor se mide en:', options: ['Pulgadas y resolución', 'Peso en kilos', 'Velocidad de escritura'], answerIndex: 0 },
      { id: 'p3', points: 300, question: '¿Qué tipo de impresora crea objetos físicos?', options: ['Láser', 'Inyección de tinta', 'Impresora 3D'], answerIndex: 2 },
      { id: 'p4', points: 400, question: 'Configuración de sonido con 5 satélites y 1 subwoofer:', options: ['2.1', '5.1', 'Stereo'], answerIndex: 1 },
      { id: 'p5', points: 500, question: '¿Qué tecnología de monitor es común hoy?', options: ['LCD/LED', 'Papel digital', 'Proyección de vapor'], answerIndex: 0 },
      { id: 'p6', points: 600, question: 'Ejemplos de almacenamiento externo:', options: ['CPU y RAM', 'SD y microSD', 'Teclado y Mouse'], answerIndex: 1 },
      { id: 'p7', points: 700, question: 'El ratón controla el...', options: ['Volumen', 'Puntero o cursor', 'Encendido'], answerIndex: 1 },
    ]
  },
  {
    id: 'unidades',
    title: 'Medición',
    icon: <Calculator className="w-4 h-4" />,
    questions: [
      { id: 'u1', points: 100, question: '¿Qué es un Bit?', options: ['8 letras', 'La unidad más pequeña (0 o 1)', '1024 Gigabytes'], answerIndex: 1 },
      { id: 'u2', points: 200, question: '¿Cuántos bits tiene un Byte?', options: ['10', '1024', '8'], answerIndex: 2 },
      { id: 'u3', points: 300, question: '¿A qué equivale 1 Kilobyte (KB)?', options: ['1,024 bytes', '1,000 bits', '8 Megabytes'], answerIndex: 0 },
      { id: 'u4', points: 400, question: '¿Cuál es mayor?', options: ['Megabyte', 'Gigabyte', 'Kilobyte'], answerIndex: 1 },
      { id: 'u5', points: 500, question: 'Un Terabyte (TB) equivale a:', options: ['1,024 GB', '500 MB', '100 KB'], answerIndex: 0 },
      { id: 'u6', points: 600, question: 'Unidad usada para una biblioteca entera:', options: ['Bit', 'Byte', 'Terabyte'], answerIndex: 2 },
      { id: 'u7', points: 700, question: '¿Qué unidad sigue después del Terabyte?', options: ['Petabyte (PB)', 'Gigabyte', 'Kilobyte'], answerIndex: 0 },
    ]
  }
];

const App = () => {
  const [gameState, setGameState] = useState('start');
  const [teamScores, setTeamScores] = useState({ 1: 0, 2: 0 });
  const [activeTeam, setActiveTeam] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [usedQuestions, setUsedQuestions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [failedOptions, setFailedOptions] = useState([]);

  const startGame = () => setGameState('board');

  const selectQuestion = (q, catId) => {
    if (usedQuestions.includes(q.id)) return;
    setCurrentQuestion({ ...q, categoryId: catId });
    setGameState('question');
    setSelectedOption(null);
    setIsConfirmed(false);
    setFailedOptions([]);
  };

  const handleOptionClick = (index) => {
    if (isConfirmed || failedOptions.includes(index)) return;
    setSelectedOption(index);
  };

  const confirmAnswer = () => {
    if (selectedOption === null) return;
    setIsConfirmed(true);
  };

  const handleResolution = (isCorrect) => {
    const isSteal = gameState === 'steal';
    const currentTurn = isSteal ? (activeTeam === 1 ? 2 : 1) : activeTeam;

    if (isCorrect) {
      setTeamScores(prev => ({ ...prev, [currentTurn]: prev[currentTurn] + currentQuestion.points }));
      setUsedQuestions([...usedQuestions, currentQuestion.id]);
      setGameState('board');
      setActiveTeam(currentTurn);
    } else {
      if (!isSteal) {
        setFailedOptions([...failedOptions, selectedOption]);
        setGameState('steal');
        setSelectedOption(null);
        setIsConfirmed(false);
      } else {
        setUsedQuestions([...usedQuestions, currentQuestion.id]);
        setGameState('board');
        setActiveTeam(activeTeam === 1 ? 2 : 1);
      }
    }
  };

  const resetGame = () => {
    setTeamScores({ 1: 0, 2: 0 });
    setUsedQuestions([]);
    setActiveTeam(1);
    setGameState('start');
  };

  if (gameState === 'start') {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4 font-sans">
        <div className="bg-slate-800/90 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] border-t-[6px] md:border-t-[8px] border-b-[8px] md:border-b-[12px] border-indigo-500 text-center max-w-xl w-full">
          <img src="/logomater.png" alt="Logo Master" className="h-24 md:h-32 mx-auto mb-6 md:mb-8 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] animate-bounce" />
          <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-green-400 drop-shadow-md">SUPER TRIVIA</h1>
          <p className="text-slate-300 mb-8 md:mb-10 text-lg md:text-xl font-medium">30 Preguntas • 2 Equipos • Modo Robo</p>
          <button onClick={startGame} className="w-full bg-indigo-600 hover:bg-indigo-500 py-4 md:py-6 rounded-2xl md:rounded-3xl font-black text-2xl md:text-3xl transition-all transform hover:scale-105 active:scale-95 shadow-xl">JUGAR AHORA</button>
        </div>
      </div>
    );
  }

  if (gameState === 'board') {
    const totalQuestions = CATEGORIES.reduce((acc, cat) => acc + cat.questions.length, 0);
    const isGameOver = usedQuestions.length === totalQuestions;

    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-950 text-white p-2 sm:p-4 md:p-8 pb-20">
        <div className="flex justify-center mb-4 md:mb-6">
          <img src="/logomater.png" alt="Logo Master" className="h-12 md:h-20 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform" />
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-2 md:gap-6 mb-6 md:mb-8 items-center">
          <div className={`p-3 md:p-6 rounded-xl md:rounded-3xl border-b-4 md:border-b-8 transition-all ${activeTeam === 1 ? 'bg-gradient-to-tr from-blue-700 to-blue-500 border-blue-900 scale-100 md:scale-105 shadow-[0_0_30px_rgba(59,130,246,0.4)]' : 'bg-slate-800 border-slate-900 opacity-60'}`}>
            <p className="text-[10px] md:text-xs font-black uppercase tracking-widest opacity-70">Equipo 1</p>
            <p className="text-xl sm:text-2xl md:text-4xl font-black">{teamScores[1]} <span className="text-xs md:text-xl">pts</span></p>
          </div>
          <div className="text-center">
            <div className={`px-2 py-1 md:px-6 md:py-2 rounded-full text-[10px] md:text-xs font-black inline-block ${activeTeam === 1 ? 'bg-blue-500 text-white' : 'bg-red-500 text-white'}`}>TURNO <span className="hidden sm:inline">EQUIPO</span> {activeTeam}</div>
          </div>
          <div className={`p-3 md:p-6 rounded-xl md:rounded-3xl border-b-4 md:border-b-8 transition-all text-right ${activeTeam === 2 ? 'bg-gradient-to-tr from-red-700 to-red-500 border-red-900 scale-100 md:scale-105 shadow-[0_0_30px_rgba(239,68,68,0.4)]' : 'bg-slate-800 border-slate-900 opacity-60'}`}>
            <p className="text-[10px] md:text-xs font-black uppercase tracking-widest opacity-70">Equipo 2</p>
            <p className="text-xl sm:text-2xl md:text-4xl font-black">{teamScores[2]} <span className="text-xs md:text-xl">pts</span></p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {CATEGORIES.map(cat => (
            <div key={cat.id} className="flex flex-col gap-3">
              <div className="bg-slate-800 p-2 md:p-4 rounded-xl md:rounded-2xl flex items-center justify-center gap-1 md:gap-2 border-b-2 md:border-b-4 border-slate-700">
                <span className="hidden sm:inline">{cat.icon}</span>
                <span className="font-black text-[10px] md:text-xs uppercase tracking-tighter text-center leading-tight">{cat.title}</span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 md:gap-2">
                {cat.questions.map(q => (
                  <button key={q.id} disabled={usedQuestions.includes(q.id)} onClick={() => selectQuestion(q, cat.id)} className={`h-10 md:h-16 rounded-lg md:rounded-xl flex items-center justify-center text-sm sm:text-lg md:text-2xl font-black transition-all shadow-md ${usedQuestions.includes(q.id) ? 'bg-slate-900/50 text-slate-700 border border-slate-800/50 opacity-40 cursor-not-allowed' : 'bg-gradient-to-b from-indigo-500 to-indigo-700 hover:from-green-400 hover:to-green-600 border-b-2 md:border-b-4 border-indigo-900 hover:border-green-800 text-white hover:scale-105 hover:shadow-[0_0_20px_rgba(74,222,128,0.5)] active:border-b-0'}`}>
                    {usedQuestions.includes(q.id) ? '✓' : q.points}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {isGameOver && (
          <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 z-50">
            <div className="bg-slate-800 p-12 rounded-[3rem] text-center border-t-8 border-yellow-500 max-w-lg w-full">
              <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-6 animate-bounce" />
              <h2 className="text-4xl font-black mb-4">¡FIN DE LA TRIVIA!</h2>
              <p className="text-6xl font-black text-indigo-400 mb-10">
                {teamScores[1] > teamScores[2] ? 'EQUIPO 1' : teamScores[2] > teamScores[1] ? 'EQUIPO 2' : 'EMPATE'}
              </p>
              <button onClick={resetGame} className="w-full bg-slate-700 py-4 rounded-2xl font-bold">REINICIAR</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (gameState === 'question' || gameState === 'steal') {
    const isSteal = gameState === 'steal';
    const currentTurn = isSteal ? (activeTeam === 1 ? 2 : 1) : activeTeam;
    const isCorrect = selectedOption === currentQuestion.answerIndex;

    return (
      <div className={`min-h-screen flex items-center justify-center p-2 sm:p-4 pb-20 ${isSteal ? 'bg-orange-950' : 'bg-slate-950'}`}>
        <div className="max-w-4xl w-full bg-slate-900/95 backdrop-blur-3xl rounded-[2rem] md:rounded-[3rem] shadow-[0_0_60px_rgba(0,0,0,0.8)] border-2 border-slate-700 overflow-hidden relative">
          <div className={`relative p-4 md:p-6 flex justify-between items-center px-6 md:px-10 border-b border-t-2 md:border-t-4 ${isSteal ? 'bg-gradient-to-r from-orange-800 to-orange-600 border-t-orange-400' : 'bg-gradient-to-r from-indigo-800 to-indigo-600 border-t-indigo-400'}`}>
            <span className="font-black text-lg md:text-2xl text-white drop-shadow-md z-10 relative">EQUIPO {currentTurn}</span>
            
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-30 pointer-events-none z-0">
              <img src="/logomater.png" className="h-10 md:h-16 grayscale brightness-200" alt="Logo Master" />
            </div>

            <span className="bg-black/50 px-5 md:px-8 py-2 md:py-3 rounded-xl md:rounded-2xl font-black text-green-400 border border-green-500/40 shadow-[0_0_20px_rgba(74,222,128,0.2)] text-2xl md:text-4xl lg:text-5xl z-10 relative tracking-wider">
              ${currentQuestion.points}
            </span>
          </div>

          <div className="p-6 sm:p-8 md:p-14 relative">
            {isSteal && (
              <div className="mb-4 md:mb-6 flex justify-center items-center gap-1.5 md:gap-2 text-orange-400 font-black animate-pulse bg-orange-400/10 py-2 md:py-3 rounded-xl border border-orange-400/20 text-xs md:text-base">
                <ShieldAlert className="w-4 h-4 md:w-5 md:h-5" /> ¡OPORTUNIDAD DE ROBO!
              </div>
            )}
            <h2 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-extrabold text-center mb-8 md:mb-12 leading-tight text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)] tracking-tight">{currentQuestion.question}</h2>

            <div className="grid gap-3 md:gap-4 mb-8 md:mb-10">
              {currentQuestion.options.map((opt, idx) => {
                const failed = failedOptions.includes(idx);
                const selected = selectedOption === idx;
                let style = "bg-slate-800/80 border-slate-600 text-white hover:bg-slate-700 hover:border-green-400 hover:text-green-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(74,222,128,0.2)]";
                if (failed) style = "bg-red-950/20 border-red-900/40 text-red-700 opacity-40 cursor-not-allowed line-through";
                else if (selected) style = isConfirmed ? (isCorrect ? "bg-gradient-to-r from-green-600 to-green-500 text-white border-green-400 font-extrabold shadow-[0_0_30px_rgba(74,222,128,0.5)] scale-[1.02] md:scale-[1.03]" : "bg-gradient-to-r from-red-700 to-red-600 text-white border-red-400 font-extrabold scale-[1.02] md:scale-[1.03]") : "bg-gradient-to-r from-indigo-600 to-indigo-500 text-white border-indigo-400 scale-[1.02] md:scale-[1.03] shadow-[0_0_20px_rgba(99,102,241,0.5)]";

                return (
                  <button key={idx} disabled={isConfirmed || failed} onClick={() => handleOptionClick(idx)} className={`p-4 md:p-6 rounded-xl md:rounded-2xl text-left text-base sm:text-lg md:text-2xl font-bold border-l-4 md:border-l-8 border border-t-0 border-r-0 border-b-2 md:border-b-4 transition-all duration-200 ${style}`}>
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col items-center gap-3 md:gap-4">
              {!isConfirmed ? (
                <button disabled={selectedOption === null} onClick={confirmAnswer} className={`w-full max-w-xs md:max-w-sm py-3 md:py-5 rounded-xl md:rounded-2xl font-black text-lg md:text-2xl transition-all ${selectedOption === null ? 'bg-slate-800 text-slate-500 border border-slate-700 opacity-50' : 'bg-gradient-to-b from-yellow-400 to-yellow-600 text-slate-900 shadow-[0_0_30px_rgba(250,204,21,0.4)] hover:scale-105 active:scale-95 border-b-4 border-yellow-700'}`}>CONFIRMAR</button>
              ) : (
                <button onClick={() => handleResolution(isCorrect)} className="w-full max-w-sm bg-gradient-to-b from-white to-slate-200 text-black py-5 rounded-2xl font-black text-2xl shadow-[0_0_40px_rgba(255,255,255,0.4)] hover:scale-105 active:scale-95 border-b-4 border-slate-400 transition-transform">
                  {isCorrect ? '¡CORRECTO! +' + currentQuestion.points : (isSteal ? 'FALLIDO' : 'FALLO - MODO ROBO')}
                </button>
              )}
              <button onClick={() => setGameState('board')} className="text-slate-500 hover:text-white text-sm uppercase font-bold tracking-widest">
                <ArrowLeft size={14} className="inline mr-1" /> Volver
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ errorInfo });
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', background: 'red', color: 'white', minHeight: '100vh', whiteSpace: 'pre-wrap' }}>
          <h1>Something went wrong.</h1>
          <p>{this.state.error && this.state.error.toString()}</p>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.errorInfo && this.state.errorInfo.componentStack}
          </details>
        </div>
      );
    }
    return this.props.children;
  }
}

const Footer = () => (
  <div className="fixed bottom-0 left-0 w-full flex justify-center z-50 pointer-events-none pb-2 px-2">
    <div className="pointer-events-auto bg-slate-900/60 backdrop-blur-md border border-slate-700/50 transition-all duration-500 rounded-full px-4 md:px-6 py-2 flex flex-row flex-wrap justify-center items-center gap-x-3 md:gap-x-6 gap-y-1 md:gap-y-2 text-[10px] md:text-xs text-slate-400 shadow-xl opacity-80 md:opacity-70 hover:opacity-100 max-w-full overflow-hidden">
      <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-500 hover:from-indigo-400 hover:to-green-400 transition-all duration-500 whitespace-nowrap hidden sm:block">
        Erubanel Gallo <span className="hidden md:inline">Casiano </span><span className="text-slate-500 opacity-80 font-semibold">• Desarrollador</span>
      </span>
      <span className="font-bold text-slate-300 sm:hidden">Erubanel Gallo</span>
      <div className="flex items-center gap-3 md:gap-5">
        <a href="mailto:gace860403@gmail.com" className="flex items-center gap-1 md:gap-1.5 hover:text-indigo-400 transition-colors"><Mail size={12} className="md:w-3.5 md:h-3.5" /> <span className="font-medium tracking-wide">gace860403@gmail.com</span></a>
        <a href="tel:745-135-76-17" className="flex items-center gap-1 md:gap-1.5 hover:text-green-400 transition-colors"><Phone size={12} className="md:w-3.5 md:h-3.5" /> <span className="hidden md:inline font-medium tracking-wide">745-135-76-17</span></a>
        <div className="flex gap-2.5 md:gap-3 items-center pl-2 md:pl-4 border-l border-slate-700 hover:border-slate-500 transition-colors">
          <a href="#" className="hover:text-blue-500 md:hover:-translate-y-1 transform transition-all duration-300 drop-shadow-md"><FacebookIcon size={14} className="md:w-[15px] md:h-[15px]" /></a>
          <a href="#" className="hover:text-blue-400 md:hover:-translate-y-1 transform transition-all duration-300 drop-shadow-md"><LinkedinIcon size={14} className="md:w-[15px] md:h-[15px]" /></a>
          <a href="#" className="hover:text-white md:hover:-translate-y-1 transform transition-all duration-300 drop-shadow-md"><GithubIcon size={14} className="md:w-[15px] md:h-[15px]" /></a>
        </div>
      </div>
    </div>
  </div>
);

const AppWrapper = () => (
  <ErrorBoundary>
    <>
      <App />
      <Footer />
    </>
  </ErrorBoundary>
);

export default AppWrapper;
