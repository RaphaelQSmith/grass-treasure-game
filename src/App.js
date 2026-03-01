import React, { useState, useEffect } from 'react';

// Define our unique and common items
const SPECIAL_ITEMS = [
  { type: 'hazard', icon: '🐍', value: -3, isInstantLoss: true }, // One Snake/Scorpion
  { type: 'jackpot', icon: '💎', value: 3, isInstantWin: true },  // One Diamond
];

const COMMON_ITEMS = [
  { type: 'can', icon: '🥫', value: -1 },
  { type: 'coin', icon: '🪙', value: 1 },
];

const GridGame = () => {
  const [grid, setGrid] = useState([]);
  const [score, setScore] = useState(0);
  const [revealedIndices, setRevealedIndices] = useState([]);
  const [status, setStatus] = useState('playing'); // 'playing', 'won', 'lost'

  const initGame = () => {
    // 1. Create a base grid of 25 empty grass tiles
    let newGrid = Array(25).fill(null).map(() => ({ type: 'empty', icon: '🍃', value: 0 }));
    
    // 2. Create a shuffled list of 25 positions (0-24)
    let positions = [...Array(25).keys()].sort(() => Math.random() - 0.5);

    // 3. Place exactly ONE Snake or Scorpion (randomly chosen)
    const hazardIcon = Math.random() > 0.5 ? '🐍' : '🦂';
    newGrid[positions[0]] = { ...SPECIAL_ITEMS[0], icon: hazardIcon };

    // 4. Place exactly ONE Diamond
    newGrid[positions[1]] = SPECIAL_ITEMS[1];

    // 5. Fill some of the remaining spots with Cans and Coins to add risk/reward
    // Let's add 3 Cans and 5 Coins randomly
    for (let i = 2; i < 5; i++) newGrid[positions[i]] = COMMON_ITEMS[0]; // Cans
    for (let i = 5; i < 10; i++) newGrid[positions[i]] = COMMON_ITEMS[1]; // Coins

    setGrid(newGrid);
    setScore(0);
    setRevealedIndices([]);
    setStatus('playing');
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleTileClick = (index) => {
    if (revealedIndices.includes(index) || status !== 'playing') return;

    const tile = grid[index];
    const newRevealed = [...revealedIndices, index];
    const newScore = score + tile.value;

    setRevealedIndices(newRevealed);
    setScore(newScore);

    // WIN: Found the 1 Diamond OR Score hit 5
    if (tile.isInstantWin || newScore >= 5) {
      setStatus('won');
    } 
    // LOSS: Found the 1 Snake/Scorpion OR Score hit -3
    else if (tile.isInstantLoss || newScore <= -3) {
      setStatus('lost');
    }
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'system-ui, sans-serif', padding: '20px', backgroundColor: '#f0f4f0', minHeight: '100vh' }}>
      <h1 style={{ color: '#2e7d32' }}>Nature's Luck</h1>
      <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '10px' }}>
        Score: <span style={{ color: score < 0 ? '#d32f2f' : '#2e7d32' }}>{score}</span>
      </div>

      <div style={{ position: 'relative', display: 'inline-block', padding: '15px', background: '#388E3C', borderRadius: '12px', boxShadow: '0 8px 16px rgba(0,0,0,0.2)' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 60px)',
          gap: '8px',
          opacity: status === 'playing' ? 1 : 0.3,
          pointerEvents: status === 'playing' ? 'auto' : 'none'
        }}>
          {grid.map((tile, i) => (
            <button
              key={i}
              onClick={() => handleTileClick(i)}
              style={{
                width: '60px',
                height: '60px',
                backgroundColor: revealedIndices.includes(i) ? '#fff' : '#a5d6a7',
                border: 'none',
                borderRadius: '6px',
                fontSize: '24px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease'
              }}
            >
              {revealedIndices.includes(i) ? tile.icon : ''}
            </button>
          ))}
        </div>

        {status !== 'playing' && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: 'white',
            padding: '25px',
            borderRadius: '12px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
            zIndex: 10,
            width: '180px'
          }}>
            <h2 style={{ margin: '0 0 15px 0', color: status === 'won' ? '#2E7D32' : '#C62828' }}>
              {status === 'won' ? '🏆 YOU WIN!' : '💀 GAME OVER'}
            </h2>
            <button 
              onClick={initGame}
              style={{ padding: '10px 20px', fontSize: '16px', cursor: 'pointer', background: '#333', color: '#fff', border: 'none', borderRadius: '5px' }}
            >
              Play Again
            </button>
          </div>
        )}
      </div>
      
      <p style={{ marginTop: '20px', color: '#666' }}>Find the 💎 or reach 5 points to win.<br/>Avoid the 🐍/🦂 or falling to -3!</p>
    </div>
  );
};

export default GridGame;