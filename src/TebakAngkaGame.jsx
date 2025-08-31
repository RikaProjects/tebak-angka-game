import React, { useState, useEffect } from 'react';

const App = () => {
  const [targetNumber, setTargetNumber] = useState(null);
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('Ayo, tebak angka!');
  const [attempts, setAttempts] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [messageType, setMessageType] = useState('info'); // 'info', 'success', 'error', 'hint'
  const [animation, setAnimation] = useState('');

  useEffect(() => {
    resetGame();
  }, []);

  const resetGame = () => {
    const newTarget = Math.floor(Math.random() * 100) + 1;
    setTargetNumber(newTarget);
    setGuess('');
    setMessage('Tebak angka antara 1 dan 100.');
    setAttempts(0);
    setGameOver(false);
    setHintUsed(false);
    setMessageType('info');
    setAnimation('animate-pulse');
    setTimeout(() => setAnimation(''), 1500);
  };

  const handleInputChange = (e) => {
    setGuess(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (gameOver) return;

    const parsedGuess = parseInt(guess, 10);

    if (isNaN(parsedGuess) || parsedGuess < 1 || parsedGuess > 100) {
      setMessage('Masukkan angka yang valid antara 1 dan 100.');
      setMessageType('error');
      setAnimation('animate-shake');
      setTimeout(() => setAnimation(''), 500);
      return;
    }

    setAttempts(attempts + 1);

    if (parsedGuess < targetNumber) {
      setMessage('Angka yang kamu tebak terlalu rendah!');
      setMessageType('error');
      setAnimation('animate-bounce');
      setTimeout(() => setAnimation(''), 500);
    } else if (parsedGuess > targetNumber) {
      setMessage('Angka yang kamu tebak terlalu tinggi!');
      setMessageType('error');
      setAnimation('animate-bounce');
      setTimeout(() => setAnimation(''), 500);
    } else {
      setMessage(`Kamu berhasil! Angkanya adalah ${targetNumber}. Kamu butuh ${attempts + 1} percobaan.`);
      setMessageType('success');
      setGameOver(true);
      setAnimation('animate-tada');
      setTimeout(() => setAnimation(''), 1000);
    }

    setGuess('');
  };

  const handleHint = () => {
    if (hintUsed) return;
    
    setAttempts(attempts + 1);
    setHintUsed(true);
    
    if (targetNumber % 2 === 0) {
      setMessage('Angka target adalah bilangan genap.');
    } else {
      setMessage('Angka target adalah bilangan ganjil.');
    }
    setMessageType('hint');
    setAnimation('animate-pulse');
    setTimeout(() => setAnimation(''), 1000);
  };

  const getMessageColor = () => {
    switch(messageType) {
      case 'success':
        return 'text-green-400 bg-green-900/30 p-3 rounded-lg';
      case 'error':
        return 'text-red-400 bg-red-900/30 p-3 rounded-lg';
      case 'hint':
        return 'text-yellow-400 bg-yellow-900/30 p-3 rounded-lg';
      default:
        return 'text-blue-400 bg-blue-900/30 p-3 rounded-lg';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 text-white flex items-center justify-center p-4 font-sans">
      <div className="bg-gray-900/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl max-w-md w-full text-center border border-purple-500/30 transform transition-all duration-300 hover:shadow-purple-500/20 hover:shadow-xl">
        <div className="mb-6">
          <h1 className="text-5xl font-extrabold mb-2 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent tracking-wider">Tebak Angka</h1>
          <p className="text-gray-400">Tebak angka antara 1 dan 100</p>
        </div>
        
        <div className={`mb-6 transition-all duration-500 ${getMessageColor()} ${animation}`}>
          <p className="text-lg font-medium">{message}</p>
        </div>
        
        {!gameOver ? (
          <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-6">
            <input
              type="number"
              value={guess}
              onChange={handleInputChange}
              disabled={gameOver}
              className="w-full px-5 py-4 text-center text-gray-900 text-2xl font-bold rounded-2xl border-4 border-purple-300 focus:outline-none focus:ring-4 focus:ring-purple-500/50 transition-all duration-300 bg-gradient-to-b from-white to-purple-100"
              placeholder="1-100"
              min="1"
              max="100"
            />
            <div className="flex w-full space-x-4">
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-xl shadow-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105"
              >
                Tebak
              </button>
              <button
                type="button"
                onClick={handleHint}
                disabled={hintUsed}
                className={`flex-1 px-6 py-3 font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 ${
                  hintUsed
                    ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:from-blue-600 hover:to-indigo-700'
                }`}
              >
                Petunjuk
              </button>
            </div>
          </form>
        ) : (
          <button
            onClick={resetGame}
            className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold rounded-xl shadow-lg hover:from-purple-600 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
          >
            Main Lagi
          </button>
        )}
        
        <div className="mt-8 p-3 bg-gray-800/50 rounded-xl">
          <p className="text-xl font-semibold text-gray-300">Percobaan: <span className="text-white">{attempts}</span></p>
        </div>
        
        <div className="mt-6 text-gray-500 text-sm">
          <p>© 2025 Tebak Angka Game</p>
        </div>
      </div>
    </div>
  );
};

export default App;