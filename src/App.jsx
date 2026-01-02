import React, { useState, useEffect } from 'react';

// Utility functions
const americanToDecimal = (odds) => {
  if (odds > 0) return 1 + (odds / 100);
  return 1 + (100 / Math.abs(odds));
};

const calculatePayout = (bet, odds) => bet * americanToDecimal(odds);

const formatMoney = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
};

const formatOdds = (odds) => (odds > 0 ? `+${odds}` : `${odds}`);

// Branch logic
const getBetAmount = (bankroll) => bankroll < 250 ? bankroll : bankroll / 2;

const getFloor = (bankroll) => {
  if (bankroll < 250) return 0;
  if (bankroll < 450) return 50;
  if (bankroll < 650) return 250;
  if (bankroll < 850) return 450;
  return Math.floor((bankroll - 250) / 200) * 200 + 50;
};

const getTier = (bankroll) => {
  if (bankroll < 250) return { name: 'YOLO', color: '#ff4455', icon: '🎲' };
  if (bankroll < 450) return { name: 'PROTECTED', color: '#ffaa00', icon: '🛡️' };
  if (bankroll < 650) return { name: 'BUILDING', color: '#00d4ff', icon: '📈' };
  return { name: 'STACKING', color: '#00ff88', icon: '💰' };
};

// Main App
export default function BettingSystemV2() {
  const [mode, setMode] = useState('menu');
  const [darkMode, setDarkMode] = useState(true);
  
  const colors = {
    bg: darkMode ? '#0a0a0f' : '#f5f5f7',
    card: darkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)',
    border: darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
    text: darkMode ? '#e0e0e0' : '#1a1a2e',
    muted: darkMode ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.5)'
  };
  
  return (
    <div style={{
      minHeight: '100vh',
      background: darkMode 
        ? 'linear-gradient(180deg, #0a0a0f 0%, #12121a 50%, #0a0a0f 100%)'
        : 'linear-gradient(180deg, #f5f5f7 0%, #e8e8ed 100%)',
      color: colors.text,
      fontFamily: "'SF Mono', 'Fira Code', 'Consolas', monospace"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.02); }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(0, 255, 136, 0.2); }
          50% { box-shadow: 0 0 40px rgba(0, 255, 136, 0.4); }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .fade-in { animation: fadeIn 0.3s ease-out forwards; }
        .pulse { animation: pulse 2s ease-in-out infinite; }
        .glow { animation: glow 2s ease-in-out infinite; }
        
        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: #00ff88 !important;
        }
        
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,255,136,0.3); border-radius: 3px; }
        
        .branch-card { transition: all 0.2s ease; }
        .branch-card:hover { transform: translateY(-2px); }
      `}</style>
      
      {mode === 'menu' && <MainMenu setMode={setMode} darkMode={darkMode} setDarkMode={setDarkMode} colors={colors} />}
      {mode === 'live' && <LiveSession setMode={setMode} darkMode={darkMode} colors={colors} />}
      {mode === 'simulator' && <Simulator setMode={setMode} darkMode={darkMode} colors={colors} />}
    </div>
  );
}

// Main Menu
function MainMenu({ setMode, darkMode, setDarkMode, colors }) {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      position: 'relative'
    }}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          background: colors.card,
          border: `1px solid ${colors.border}`,
          borderRadius: '8px',
          padding: '8px 14px',
          color: colors.text,
          cursor: 'pointer',
          fontSize: '13px'
        }}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>
      
      <div style={{ fontSize: '72px', marginBottom: '20px' }}>🌳</div>
      
      <h1 style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontSize: 'clamp(32px, 6vw, 56px)',
        fontWeight: 700,
        marginBottom: '8px',
        background: 'linear-gradient(135deg, #00ff88, #00d4ff)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        BRANCH BANKROLL
      </h1>
      
      <p style={{
        fontSize: '14px',
        opacity: 0.5,
        marginBottom: '50px',
        textAlign: 'center',
        maxWidth: '380px',
        lineHeight: 1.7
      }}>
        3 bullets. 12 fights. Compound and protect.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', maxWidth: '360px' }}>
        <MenuButton
          icon="⚡"
          title="LIVE SESSION"
          subtitle="Pre-load card, track live"
          onClick={() => setMode('live')}
          color="#00ff88"
          colors={colors}
        />
        <MenuButton
          icon="📊"
          title="SIMULATOR"
          subtitle="Backtest past cards"
          onClick={() => setMode('simulator')}
          color="#00d4ff"
          colors={colors}
        />
      </div>
      
      <div style={{
        marginTop: '50px',
        padding: '24px',
        background: colors.card,
        borderRadius: '16px',
        border: `1px solid ${colors.border}`,
        maxWidth: '420px',
        width: '100%'
      }}>
        <h3 style={{
          fontSize: '11px',
          textTransform: 'uppercase',
          letterSpacing: '2px',
          opacity: 0.4,
          marginBottom: '16px'
        }}>
          The System
        </h3>
        <div style={{ fontSize: '13px', lineHeight: 2, opacity: 0.7 }}>
          <div>💵 <strong>$150 session</strong> — 3 × $50 bullets</div>
          <div>🎯 <strong>Fights 1-3</strong> — Each can start a branch</div>
          <div>🎲 <strong>Under $250</strong> — Bet full bankroll</div>
          <div>🛡️ <strong>Over $250</strong> — Bet half, protect half</div>
          <div>📈 <strong>Floors ratchet</strong> — Lock profits every $200</div>
        </div>
      </div>
    </div>
  );
}

function MenuButton({ icon, title, subtitle, onClick, color, colors }) {
  const [hover, setHover] = useState(false);
  
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        padding: '20px',
        background: hover ? `${color}10` : colors.card,
        border: `1px solid ${hover ? color : colors.border}`,
        borderRadius: '14px',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        transform: hover ? 'translateY(-2px)' : 'none',
        textAlign: 'left',
        width: '100%'
      }}
    >
      <div style={{
        fontSize: '28px',
        width: '48px',
        height: '48px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `${color}15`,
        borderRadius: '12px'
      }}>
        {icon}
      </div>
      <div>
        <div style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '16px',
          fontWeight: 600,
          color: hover ? color : colors.text,
          marginBottom: '2px'
        }}>
          {title}
        </div>
        <div style={{ fontSize: '12px', opacity: 0.5, color: colors.text }}>
          {subtitle}
        </div>
      </div>
    </button>
  );
}

// Live Session with Pre-loaded Card
function LiveSession({ setMode, darkMode, colors }) {
  const [phase, setPhase] = useState('setup'); // setup, preload, live, complete
  const [sessionBankroll, setSessionBankroll] = useState(150);
  const [bulletSize, setBulletSize] = useState(50);
  const [maxBullets, setMaxBullets] = useState(3);
  
  // Pre-loaded card
  const [fights, setFights] = useState([]);
  const [currentFightIndex, setCurrentFightIndex] = useState(0);
  
  // Branches
  const [branches, setBranches] = useState([]);
  const [bulletsUsed, setBulletsUsed] = useState(0);
  const [bulletFights, setBulletFights] = useState([]); // Which fight indices start branches
  
  // Notification
  const [notification, setNotification] = useState(null);
  
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };
  
  const startPreload = () => {
    setPhase('preload');
    setFights([
      { num: 1, fighter: '', odds: '', myPick: true, result: null, isBullet: false },
    ]);
    setBulletFights([]);
  };
  
  const addFight = () => {
    setFights([...fights, {
      num: fights.length + 1,
      fighter: '',
      odds: '',
      myPick: true,
      result: null,
      isBullet: false
    }]);
  };
  
  const updateFight = (index, field, value) => {
    const updated = [...fights];
    updated[index][field] = value;
    setFights(updated);
  };
  
  const removeFight = (index) => {
    if (fights.length > 1) {
      const updated = fights.filter((_, i) => i !== index).map((f, i) => ({ ...f, num: i + 1 }));
      setFights(updated);
    }
  };
  
  const startLiveSession = () => {
    // Validate at least one fight with data
    const validFights = fights.filter(f => f.fighter && f.odds);
    if (validFights.length === 0) {
      showNotification('Add at least one fight', 'error');
      return;
    }
    
    // Validate at least one bullet is assigned
    const bulletCount = validFights.filter(f => f.isBullet).length;
    if (bulletCount === 0) {
      showNotification('Select at least one 🎯 bullet fight', 'error');
      return;
    }
    
    setFights(validFights.map((f, i) => ({ ...f, num: i + 1 })));
    setPhase('live');
    setCurrentFightIndex(0);
    setBranches([]);
    setBulletsUsed(0);
  };
  
  const recordResult = (won) => {
    const fight = fights[currentFightIndex];
    const fightNum = currentFightIndex + 1;
    const oddsNum = parseInt(fight.odds);
    
    // Update fight result
    const updatedFights = [...fights];
    updatedFights[currentFightIndex].result = won ? 'WIN' : 'LOSS';
    setFights(updatedFights);
    
    // Determine if my pick won
    const myPickWon = (fight.myPick && won) || (!fight.myPick && !won);
    
    // Process existing branches
    let updatedBranches = branches.map(branch => {
      if (!branch.active) return branch;
      
      const betAmount = getBetAmount(branch.bankroll);
      const floor = getFloor(branch.bankroll);
      
      if (myPickWon) {
        const payout = calculatePayout(betAmount, oddsNum);
        const profit = payout - betAmount;
        const newBankroll = branch.bankroll - betAmount + payout;
        
        return {
          ...branch,
          bankroll: newBankroll,
          history: [...branch.history, {
            fight: fightNum,
            fighter: fight.fighter,
            odds: oddsNum,
            bet: betAmount,
            result: 'WIN',
            profit,
            bankrollAfter: newBankroll
          }]
        };
      } else {
        const newBankroll = branch.bankroll - betAmount;
        const newActive = newBankroll > floor;
        
        return {
          ...branch,
          bankroll: newBankroll,
          active: newActive,
          history: [...branch.history, {
            fight: fightNum,
            fighter: fight.fighter,
            odds: oddsNum,
            bet: betAmount,
            result: 'LOSS',
            profit: -betAmount,
            bankrollAfter: newBankroll,
            busted: !newActive
          }]
        };
      }
    });
    
    // Check if we should start a new branch (this fight is marked as bullet, have bullets left)
    const canStartNewBranch = fight.isBullet && bulletsUsed < maxBullets;
    
    if (canStartNewBranch && fight.myPick) {
      // Start a new branch
      const newBranchId = bulletsUsed + 1;
      const betAmount = bulletSize; // First bet is always full bullet
      
      if (myPickWon) {
        const payout = calculatePayout(betAmount, oddsNum);
        const profit = payout - betAmount;
        const newBankroll = bulletSize - betAmount + payout;
        
        updatedBranches.push({
          id: newBranchId,
          name: `Branch ${newBranchId}`,
          startFight: fightNum,
          bankroll: newBankroll,
          active: true,
          history: [{
            fight: fightNum,
            fighter: fight.fighter,
            odds: oddsNum,
            bet: betAmount,
            result: 'WIN',
            profit,
            bankrollAfter: newBankroll
          }]
        });
        
        showNotification(`Branch ${newBranchId} started! +${formatMoney(profit)}`, 'success');
      } else {
        updatedBranches.push({
          id: newBranchId,
          name: `Branch ${newBranchId}`,
          startFight: fightNum,
          bankroll: 0,
          active: false,
          history: [{
            fight: fightNum,
            fighter: fight.fighter,
            odds: oddsNum,
            bet: betAmount,
            result: 'LOSS',
            profit: -betAmount,
            bankrollAfter: 0,
            busted: true
          }]
        });
        
        showNotification(`Branch ${newBranchId} busted on entry 💀`, 'error');
      }
      
      setBulletsUsed(bulletsUsed + 1);
    } else if (branches.length > 0) {
      // Just update notification for existing branches
      const activeBranches = updatedBranches.filter(b => b.active);
      if (myPickWon) {
        showNotification(`${activeBranches.length} branch${activeBranches.length !== 1 ? 'es' : ''} hit! 💰`, 'success');
      } else {
        const bustedNow = branches.filter(b => b.active).length - activeBranches.length;
        if (bustedNow > 0) {
          showNotification(`${bustedNow} branch${bustedNow !== 1 ? 'es' : ''} busted 💀`, 'error');
        } else {
          showNotification('Loss absorbed, still alive', 'warning');
        }
      }
    }
    
    setBranches(updatedBranches);
    
    // Move to next fight or complete
    if (currentFightIndex + 1 >= fights.length) {
      setPhase('complete');
    } else {
      setCurrentFightIndex(currentFightIndex + 1);
    }
  };
  
  const skipFight = () => {
    const fightNum = currentFightIndex + 1;
    
    // If this is fight 1-3 and we have a pick but want to skip, we don't use a bullet
    const updatedFights = [...fights];
    updatedFights[currentFightIndex].result = 'SKIP';
    setFights(updatedFights);
    
    if (currentFightIndex + 1 >= fights.length) {
      setPhase('complete');
    } else {
      setCurrentFightIndex(currentFightIndex + 1);
    }
    
    showNotification(`Fight ${fightNum} skipped`, 'info');
  };
  
  const getTotalValue = () => {
    return branches.reduce((sum, b) => sum + b.bankroll, 0);
  };
  
  const resetSession = () => {
    setPhase('setup');
    setFights([]);
    setBranches([]);
    setCurrentFightIndex(0);
    setBulletsUsed(0);
  };
  
  // Setup Phase
  if (phase === 'setup') {
    return (
      <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
        <Header title="⚡ LIVE SESSION" onBack={() => setMode('menu')} colors={colors} />
        
        <div style={{
          background: colors.card,
          borderRadius: '16px',
          padding: '24px',
          border: `1px solid ${colors.border}`,
          marginBottom: '20px'
        }}>
          <InputField
            label="Session Bankroll"
            value={sessionBankroll}
            onChange={(v) => {
              setSessionBankroll(v);
              setBulletSize(Math.floor(v / maxBullets));
            }}
            type="number"
            colors={colors}
            large
          />
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginTop: '20px' }}>
            <InputField
              label="Max Bullets"
              value={maxBullets}
              onChange={(v) => {
                setMaxBullets(v);
                setBulletSize(Math.floor(sessionBankroll / v));
              }}
              type="number"
              colors={colors}
            />
            <InputField
              label="Bullet Size"
              value={bulletSize}
              onChange={setBulletSize}
              type="number"
              colors={colors}
              disabled
            />
          </div>
        </div>
        
        <div style={{
          background: `${colors.card}`,
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '24px',
          border: `1px solid ${colors.border}`,
          fontSize: '13px',
          opacity: 0.7
        }}>
          <strong>How it works:</strong> You can start up to {maxBullets} branches on Fights 1-{maxBullets}. 
          Each branch starts with {formatMoney(bulletSize)} and compounds independently.
        </div>
        
        <ActionButton onClick={startPreload} color="#00ff88">
          Next: Load Fight Card →
        </ActionButton>
      </div>
    );
  }
  
  // Preload Phase
  if (phase === 'preload') {
    return (
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        <Header title="📋 LOAD CARD" onBack={resetSession} colors={colors} />
        
        <div style={{
          background: colors.card,
          borderRadius: '16px',
          padding: '20px',
          border: `1px solid ${colors.border}`,
          marginBottom: '20px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.5 }}>
              {fights.length} Fight{fights.length !== 1 ? 's' : ''}
            </span>
            <button
              onClick={addFight}
              style={{
                background: '#00d4ff20',
                border: '1px solid #00d4ff40',
                borderRadius: '8px',
                padding: '8px 14px',
                color: '#00d4ff',
                cursor: 'pointer',
                fontSize: '12px',
                fontFamily: 'inherit'
              }}
            >
              + Add Fight
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {fights.map((fight, i) => (
              <FightInputRow
                key={i}
                fight={fight}
                index={i}
                onUpdate={updateFight}
                onRemove={removeFight}
                canRemove={fights.length > 1}
                bulletFight={fight.isBullet}
                maxBullets={maxBullets}
                currentBulletCount={fights.filter(f => f.isBullet).length}
                colors={colors}
                darkMode={darkMode}
              />
            ))}
          </div>
        </div>
        
        <div style={{
          background: '#ffaa0015',
          borderRadius: '12px',
          padding: '14px 16px',
          marginBottom: '20px',
          border: '1px solid #ffaa0030',
          fontSize: '12px',
          color: '#ffaa00'
        }}>
          💡 Tap 🎯 on any {maxBullets} fights to mark where your bullets start. 
          Selected: {fights.filter(f => f.isBullet).length}/{maxBullets}
        </div>
        
        <ActionButton onClick={startLiveSession} color="#00ff88">
          Start Live Session →
        </ActionButton>
      </div>
    );
  }
  
  // Live Phase
  if (phase === 'live') {
    const currentFight = fights[currentFightIndex];
    const fightNum = currentFightIndex + 1;
    const activeBranches = branches.filter(b => b.active);
    const canStartBranch = currentFight.isBullet && bulletsUsed < maxBullets && currentFight.myPick;
    
    return (
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        {/* Notification */}
        {notification && (
          <div
            className="fade-in"
            style={{
              position: 'fixed',
              top: '20px',
              left: '50%',
              transform: 'translateX(-50%)',
              padding: '14px 24px',
              borderRadius: '12px',
              background: notification.type === 'success' ? '#00ff8820' : 
                         notification.type === 'error' ? '#ff445520' : 
                         notification.type === 'warning' ? '#ffaa0020' : '#00d4ff20',
              border: `1px solid ${notification.type === 'success' ? '#00ff88' : 
                                  notification.type === 'error' ? '#ff4455' : 
                                  notification.type === 'warning' ? '#ffaa00' : '#00d4ff'}`,
              color: notification.type === 'success' ? '#00ff88' : 
                    notification.type === 'error' ? '#ff4455' : 
                    notification.type === 'warning' ? '#ffaa00' : '#00d4ff',
              fontWeight: 600,
              fontSize: '14px',
              zIndex: 1000
            }}
          >
            {notification.message}
          </div>
        )}
        
        <Header 
          title={`Fight ${fightNum} of ${fights.length}`} 
          onBack={resetSession} 
          colors={colors}
          subtitle={`${maxBullets - bulletsUsed} bullet${maxBullets - bulletsUsed !== 1 ? 's' : ''} remaining`}
        />
        
        {/* Current Fight Card */}
        <div style={{
          background: 'linear-gradient(135deg, #00ff8815 0%, #00d4ff10 100%)',
          borderRadius: '20px',
          padding: '24px',
          marginBottom: '20px',
          border: '1px solid #00ff8840',
          textAlign: 'center'
        }}>
          {canStartBranch && (
            <div style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '2px',
              color: '#ffaa00',
              marginBottom: '12px'
            }}>
              🎯 New Branch Fight
            </div>
          )}
          
          <div style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '28px',
            fontWeight: 700,
            marginBottom: '8px',
            color: colors.text
          }}>
            {currentFight.fighter}
          </div>
          
          <div style={{
            fontSize: '18px',
            color: '#00d4ff',
            marginBottom: '16px'
          }}>
            {formatOdds(parseInt(currentFight.odds))}
          </div>
          
          <div style={{
            fontSize: '12px',
            opacity: 0.6
          }}>
            {currentFight.myPick ? '✓ Your pick' : '✗ Not your pick'}
          </div>
        </div>
        
        {/* Active Branches */}
        {branches.length > 0 && (
          <div style={{
            background: colors.card,
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '20px',
            border: `1px solid ${colors.border}`
          }}>
            <div style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              opacity: 0.5,
              marginBottom: '12px'
            }}>
              Active Branches ({activeBranches.length})
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {branches.map(branch => {
                const tier = getTier(branch.bankroll);
                const betAmount = getBetAmount(branch.bankroll);
                
                return (
                  <div
                    key={branch.id}
                    className="branch-card"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      padding: '14px 16px',
                      background: branch.active ? `${tier.color}10` : 'rgba(255,255,255,0.02)',
                      borderRadius: '12px',
                      border: `1px solid ${branch.active ? `${tier.color}30` : 'rgba(255,255,255,0.05)'}`,
                      opacity: branch.active ? 1 : 0.4
                    }}
                  >
                    <div>
                      <div style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        color: branch.active ? tier.color : colors.muted
                      }}>
                        {tier.icon} {branch.name}
                      </div>
                      <div style={{ fontSize: '11px', opacity: 0.5, marginTop: '2px' }}>
                        {branch.active ? `Betting ${formatMoney(betAmount)}` : 'BUSTED'}
                      </div>
                    </div>
                    <div style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: '20px',
                      fontWeight: 700,
                      color: branch.active ? tier.color : colors.muted
                    }}>
                      {formatMoney(branch.bankroll)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        
        {/* What happens next */}
        <div style={{
          background: colors.card,
          borderRadius: '12px',
          padding: '16px',
          marginBottom: '20px',
          border: `1px solid ${colors.border}`,
          fontSize: '12px'
        }}>
          <div style={{ opacity: 0.5, marginBottom: '8px' }}>If {currentFight.fighter} wins:</div>
          {canStartBranch && (
            <div style={{ color: '#00ff88', marginBottom: '4px' }}>
              • New branch starts: {formatMoney(bulletSize)} → ~{formatMoney(calculatePayout(bulletSize, parseInt(currentFight.odds)))}
            </div>
          )}
          {activeBranches.map(b => (
            <div key={b.id} style={{ color: '#00ff88' }}>
              • {b.name}: {formatMoney(b.bankroll)} → ~{formatMoney(b.bankroll - getBetAmount(b.bankroll) + calculatePayout(getBetAmount(b.bankroll), parseInt(currentFight.odds)))}
            </div>
          ))}
          {!canStartBranch && activeBranches.length === 0 && (
            <div style={{ opacity: 0.5 }}>No active branches</div>
          )}
        </div>
        
        {/* Action Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
          <ActionButton onClick={() => recordResult(true)} color="#00ff88">
            ✓ {currentFight.fighter} Wins
          </ActionButton>
          <ActionButton onClick={() => recordResult(false)} color="#ff4455">
            ✗ {currentFight.fighter} Loses
          </ActionButton>
        </div>
        
        <button
          onClick={skipFight}
          style={{
            width: '100%',
            padding: '14px',
            borderRadius: '10px',
            border: `1px solid ${colors.border}`,
            background: 'transparent',
            color: colors.muted,
            cursor: 'pointer',
            fontSize: '13px',
            fontFamily: 'inherit'
          }}
        >
          Skip Fight (No Bet)
        </button>
      </div>
    );
  }
  
  // Complete Phase
  if (phase === 'complete') {
    const totalValue = getTotalValue();
    const profit = totalValue - sessionBankroll;
    const roi = (profit / sessionBankroll) * 100;
    const activeBranches = branches.filter(b => b.active);
    
    return (
      <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
        <Header title="🏁 SESSION COMPLETE" onBack={resetSession} colors={colors} />
        
        {/* Final Results */}
        <div style={{
          background: profit >= 0 ? '#00ff8815' : '#ff445515',
          borderRadius: '20px',
          padding: '30px',
          marginBottom: '24px',
          border: `1px solid ${profit >= 0 ? '#00ff8840' : '#ff445540'}`,
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '56px', marginBottom: '16px' }}>
            {profit >= 0 ? '🏆' : '💀'}
          </div>
          <div style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '48px',
            fontWeight: 700,
            color: profit >= 0 ? '#00ff88' : '#ff4455',
            marginBottom: '8px'
          }}>
            {formatMoney(totalValue)}
          </div>
          <div style={{
            fontSize: '20px',
            color: profit >= 0 ? '#00ff88' : '#ff4455',
            marginBottom: '20px'
          }}>
            {profit >= 0 ? '+' : ''}{formatMoney(profit)} ({roi.toFixed(1)}% ROI)
          </div>
          
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '30px',
            fontSize: '14px',
            opacity: 0.7
          }}>
            <div>Started: {formatMoney(sessionBankroll)}</div>
            <div>Bullets Used: {bulletsUsed}/{maxBullets}</div>
            <div>Survived: {activeBranches.length}/{branches.length}</div>
          </div>
        </div>
        
        {/* Branch Breakdown */}
        {branches.length > 0 && (
          <div style={{
            background: colors.card,
            borderRadius: '16px',
            padding: '20px',
            marginBottom: '24px',
            border: `1px solid ${colors.border}`
          }}>
            <div style={{
              fontSize: '11px',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              opacity: 0.5,
              marginBottom: '16px'
            }}>
              Branch Results
            </div>
            
            {branches.map(branch => (
              <BranchSummary key={branch.id} branch={branch} colors={colors} />
            ))}
          </div>
        )}
        
        <ActionButton onClick={resetSession} color="#00d4ff">
          Start New Session
        </ActionButton>
      </div>
    );
  }
  
  return null;
}

function FightInputRow({ fight, index, onUpdate, onRemove, canRemove, bulletFight, maxBullets, currentBulletCount, colors, darkMode }) {
  const canToggleBullet = bulletFight || currentBulletCount < maxBullets;
  
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '36px 1fr 70px 60px 32px',
      gap: '8px',
      alignItems: 'center',
      padding: '12px',
      background: darkMode ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.5)',
      borderRadius: '10px',
      border: bulletFight ? '1px solid #ffaa0050' : '1px solid transparent'
    }}>
      <button
        onClick={() => canToggleBullet && onUpdate(index, 'isBullet', !fight.isBullet)}
        style={{
          fontSize: '16px',
          background: bulletFight ? '#ffaa0025' : 'transparent',
          border: 'none',
          borderRadius: '6px',
          padding: '6px',
          cursor: canToggleBullet ? 'pointer' : 'default',
          opacity: bulletFight ? 1 : 0.4
        }}
      >
        {bulletFight ? '🎯' : `#${fight.num}`}
      </button>
      <input
        type="text"
        value={fight.fighter}
        onChange={(e) => onUpdate(index, 'fighter', e.target.value)}
        placeholder="Fighter name"
        style={{
          padding: '10px 12px',
          borderRadius: '8px',
          border: `1px solid ${colors.border}`,
          background: darkMode ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.8)',
          color: colors.text,
          fontSize: '14px',
          fontFamily: 'inherit'
        }}
      />
      <input
        type="text"
        value={fight.odds}
        onChange={(e) => onUpdate(index, 'odds', e.target.value)}
        placeholder="-150"
        style={{
          padding: '10px',
          borderRadius: '8px',
          border: `1px solid ${colors.border}`,
          background: darkMode ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.8)',
          color: colors.text,
          fontSize: '14px',
          fontFamily: 'inherit',
          textAlign: 'center'
        }}
      />
      <button
        onClick={() => onUpdate(index, 'myPick', !fight.myPick)}
        style={{
          padding: '10px 6px',
          borderRadius: '8px',
          border: 'none',
          background: fight.myPick ? '#00ff8825' : '#ff445525',
          color: fight.myPick ? '#00ff88' : '#ff4455',
          cursor: 'pointer',
          fontSize: '10px',
          fontWeight: 600,
          fontFamily: 'inherit'
        }}
      >
        {fight.myPick ? 'PICK' : 'FADE'}
      </button>
      <button
        onClick={() => onRemove(index)}
        disabled={!canRemove}
        style={{
          padding: '8px',
          borderRadius: '8px',
          border: 'none',
          background: 'transparent',
          color: '#ff4455',
          cursor: canRemove ? 'pointer' : 'default',
          fontSize: '18px',
          opacity: canRemove ? 0.6 : 0.2
        }}
      >
        ×
      </button>
    </div>
  );
}

function BranchSummary({ branch, colors }) {
  const [expanded, setExpanded] = useState(false);
  const tier = getTier(branch.bankroll);
  const wins = branch.history.filter(h => h.result === 'WIN').length;
  const losses = branch.history.filter(h => h.result === 'LOSS').length;
  
  return (
    <div style={{ marginBottom: '12px' }}>
      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 16px',
          background: branch.active ? `${tier.color}10` : 'rgba(255,255,255,0.02)',
          borderRadius: expanded ? '12px 12px 0 0' : '12px',
          border: `1px solid ${branch.active ? `${tier.color}30` : 'rgba(255,255,255,0.05)'}`,
          cursor: 'pointer',
          opacity: branch.active ? 1 : 0.5
        }}
      >
        <div>
          <div style={{ fontSize: '14px', fontWeight: 600 }}>
            {tier.icon} {branch.name}
          </div>
          <div style={{ fontSize: '11px', opacity: 0.5, marginTop: '2px' }}>
            Started Fight {branch.startFight} • {wins}W-{losses}L • {branch.active ? 'ACTIVE' : 'BUSTED'}
          </div>
        </div>
        <div style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '20px',
          fontWeight: 700,
          color: branch.active ? tier.color : colors.muted
        }}>
          {formatMoney(branch.bankroll)}
        </div>
      </div>
      
      {expanded && (
        <div style={{
          background: 'rgba(0,0,0,0.2)',
          borderRadius: '0 0 12px 12px',
          padding: '12px',
          borderLeft: `1px solid ${colors.border}`,
          borderRight: `1px solid ${colors.border}`,
          borderBottom: `1px solid ${colors.border}`
        }}>
          {branch.history.map((h, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                fontSize: '12px',
                borderBottom: i < branch.history.length - 1 ? `1px solid ${colors.border}` : 'none'
              }}
            >
              <span>
                <span style={{ opacity: 0.4, marginRight: '8px' }}>#{h.fight}</span>
                {h.fighter}
                <span style={{ opacity: 0.4, marginLeft: '6px' }}>{formatOdds(h.odds)}</span>
              </span>
              <span style={{
                color: h.result === 'WIN' ? '#00ff88' : '#ff4455',
                fontWeight: 600
              }}>
                {h.result === 'WIN' ? '+' : ''}{formatMoney(h.profit)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Simulator Component
function Simulator({ setMode, darkMode, colors }) {
  const [fights, setFights] = useState([
    { fighter: '', odds: '', won: true }
  ]);
  const [startingBankroll, setStartingBankroll] = useState(50);
  const [results, setResults] = useState(null);
  
  const addFight = () => {
    setFights([...fights, { fighter: '', odds: '', won: true }]);
  };
  
  const updateFight = (index, field, value) => {
    const updated = [...fights];
    updated[index][field] = value;
    setFights(updated);
  };
  
  const removeFight = (index) => {
    if (fights.length > 1) {
      setFights(fights.filter((_, i) => i !== index));
    }
  };
  
  const runSimulation = () => {
    let bankroll = startingBankroll;
    let history = [];
    let isActive = true;
    
    const validFights = fights.filter(f => f.fighter && f.odds);
    
    for (let i = 0; i < validFights.length; i++) {
      if (!isActive) break;
      
      const fight = validFights[i];
      const oddsNum = parseInt(fight.odds);
      if (isNaN(oddsNum)) continue;
      
      const betAmount = getBetAmount(bankroll);
      const floor = getFloor(bankroll);
      const won = fight.won;
      
      const payout = calculatePayout(betAmount, oddsNum);
      const profit = won ? payout - betAmount : -betAmount;
      const newBankroll = won ? bankroll - betAmount + payout : bankroll - betAmount;
      
      history.push({
        fight: i + 1,
        fighter: fight.fighter,
        odds: oddsNum,
        bet: betAmount,
        result: won ? 'WIN' : 'LOSS',
        profit,
        bankrollBefore: bankroll,
        bankrollAfter: newBankroll,
        floor,
        tier: getTier(bankroll).name
      });
      
      bankroll = newBankroll;
      
      if (!won && newBankroll <= floor) {
        isActive = false;
      }
    }
    
    setResults({
      history,
      finalBankroll: bankroll,
      startingBankroll,
      profit: bankroll - startingBankroll,
      roi: ((bankroll - startingBankroll) / startingBankroll) * 100,
      wins: history.filter(h => h.result === 'WIN').length,
      losses: history.filter(h => h.result === 'LOSS').length,
      isActive
    });
  };
  
  if (results) {
    return (
      <div style={{ padding: '20px', maxWidth: '700px', margin: '0 auto' }}>
        <Header 
          title="📊 RESULTS" 
          onBack={() => setResults(null)} 
          colors={colors}
        />
        
        <div style={{
          background: results.profit >= 0 ? '#00ff8815' : '#ff445515',
          borderRadius: '20px',
          padding: '30px',
          marginBottom: '24px',
          border: `1px solid ${results.profit >= 0 ? '#00ff8840' : '#ff445540'}`,
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>
            {results.profit >= 0 ? '🏆' : '💀'}
          </div>
          <div style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: '42px',
            fontWeight: 700,
            color: results.profit >= 0 ? '#00ff88' : '#ff4455'
          }}>
            {formatMoney(results.finalBankroll)}
          </div>
          <div style={{
            fontSize: '18px',
            color: results.profit >= 0 ? '#00ff88' : '#ff4455',
            marginTop: '8px'
          }}>
            {results.profit >= 0 ? '+' : ''}{formatMoney(results.profit)} ({results.roi.toFixed(1)}% ROI)
          </div>
          <div style={{ marginTop: '16px', fontSize: '14px', opacity: 0.6 }}>
            {results.wins}W - {results.losses}L • {results.isActive ? 'SURVIVED' : 'BUSTED'}
          </div>
        </div>
        
        <div style={{
          background: colors.card,
          borderRadius: '16px',
          padding: '20px',
          border: `1px solid ${colors.border}`,
          overflowX: 'auto'
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: `1px solid ${colors.border}` }}>
                <th style={{ padding: '12px 8px', textAlign: 'left', opacity: 0.5 }}>#</th>
                <th style={{ padding: '12px 8px', textAlign: 'left', opacity: 0.5 }}>Fighter</th>
                <th style={{ padding: '12px 8px', textAlign: 'right', opacity: 0.5 }}>Odds</th>
                <th style={{ padding: '12px 8px', textAlign: 'right', opacity: 0.5 }}>Bet</th>
                <th style={{ padding: '12px 8px', textAlign: 'center', opacity: 0.5 }}>Result</th>
                <th style={{ padding: '12px 8px', textAlign: 'right', opacity: 0.5 }}>P/L</th>
                <th style={{ padding: '12px 8px', textAlign: 'right', opacity: 0.5 }}>Bankroll</th>
              </tr>
            </thead>
            <tbody>
              {results.history.map((h, i) => (
                <tr key={i} style={{ borderBottom: `1px solid ${colors.border}` }}>
                  <td style={{ padding: '12px 8px', opacity: 0.4 }}>{h.fight}</td>
                  <td style={{ padding: '12px 8px' }}>{h.fighter}</td>
                  <td style={{ padding: '12px 8px', textAlign: 'right', opacity: 0.6 }}>{formatOdds(h.odds)}</td>
                  <td style={{ padding: '12px 8px', textAlign: 'right' }}>{formatMoney(h.bet)}</td>
                  <td style={{ padding: '12px 8px', textAlign: 'center', color: h.result === 'WIN' ? '#00ff88' : '#ff4455' }}>
                    {h.result === 'WIN' ? '✓' : '✗'}
                  </td>
                  <td style={{ padding: '12px 8px', textAlign: 'right', color: h.result === 'WIN' ? '#00ff88' : '#ff4455' }}>
                    {h.profit >= 0 ? '+' : ''}{formatMoney(h.profit)}
                  </td>
                  <td style={{ padding: '12px 8px', textAlign: 'right', fontWeight: 600 }}>{formatMoney(h.bankrollAfter)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div style={{ marginTop: '24px' }}>
          <ActionButton onClick={() => setResults(null)} color="#00d4ff">
            ← Edit & Re-run
          </ActionButton>
        </div>
      </div>
    );
  }
  
  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <Header title="📊 SIMULATOR" onBack={() => setMode('menu')} colors={colors} />
      
      <div style={{
        background: colors.card,
        borderRadius: '16px',
        padding: '20px',
        border: `1px solid ${colors.border}`,
        marginBottom: '20px'
      }}>
        <InputField
          label="Starting Bankroll"
          value={startingBankroll}
          onChange={setStartingBankroll}
          type="number"
          colors={colors}
          large
        />
      </div>
      
      <div style={{
        background: colors.card,
        borderRadius: '16px',
        padding: '20px',
        border: `1px solid ${colors.border}`,
        marginBottom: '20px'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px'
        }}>
          <span style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.5 }}>
            {fights.length} Fight{fights.length !== 1 ? 's' : ''}
          </span>
          <button
            onClick={addFight}
            style={{
              background: '#00d4ff20',
              border: '1px solid #00d4ff40',
              borderRadius: '8px',
              padding: '8px 14px',
              color: '#00d4ff',
              cursor: 'pointer',
              fontSize: '12px',
              fontFamily: 'inherit'
            }}
          >
            + Add
          </button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {fights.map((fight, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '28px 1fr 70px 60px 32px',
                gap: '8px',
                alignItems: 'center',
                padding: '10px',
                background: darkMode ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.5)',
                borderRadius: '10px'
              }}
            >
              <span style={{ fontSize: '11px', opacity: 0.4, textAlign: 'center' }}>#{i + 1}</span>
              <input
                type="text"
                value={fight.fighter}
                onChange={(e) => updateFight(i, 'fighter', e.target.value)}
                placeholder="Fighter"
                style={{
                  padding: '10px',
                  borderRadius: '8px',
                  border: `1px solid ${colors.border}`,
                  background: darkMode ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.8)',
                  color: colors.text,
                  fontSize: '13px',
                  fontFamily: 'inherit'
                }}
              />
              <input
                type="text"
                value={fight.odds}
                onChange={(e) => updateFight(i, 'odds', e.target.value)}
                placeholder="-150"
                style={{
                  padding: '10px',
                  borderRadius: '8px',
                  border: `1px solid ${colors.border}`,
                  background: darkMode ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.8)',
                  color: colors.text,
                  fontSize: '13px',
                  fontFamily: 'inherit',
                  textAlign: 'center'
                }}
              />
              <button
                onClick={() => updateFight(i, 'won', !fight.won)}
                style={{
                  padding: '10px 4px',
                  borderRadius: '8px',
                  border: 'none',
                  background: fight.won ? '#00ff8825' : '#ff445525',
                  color: fight.won ? '#00ff88' : '#ff4455',
                  cursor: 'pointer',
                  fontSize: '10px',
                  fontWeight: 600,
                  fontFamily: 'inherit'
                }}
              >
                {fight.won ? 'WIN' : 'LOSS'}
              </button>
              <button
                onClick={() => removeFight(i)}
                disabled={fights.length <= 1}
                style={{
                  padding: '6px',
                  borderRadius: '6px',
                  border: 'none',
                  background: 'transparent',
                  color: '#ff4455',
                  cursor: fights.length > 1 ? 'pointer' : 'default',
                  fontSize: '16px',
                  opacity: fights.length > 1 ? 0.6 : 0.2
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <ActionButton onClick={runSimulation} color="#00ff88">
        Run Simulation
      </ActionButton>
    </div>
  );
}

// Shared Components
function Header({ title, onBack, colors, subtitle }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '24px',
      paddingTop: '10px'
    }}>
      <button
        onClick={onBack}
        style={{
          background: 'none',
          border: 'none',
          color: colors.text,
          cursor: 'pointer',
          fontSize: '14px',
          opacity: 0.6,
          padding: '8px 0'
        }}
      >
        ← Back
      </button>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: '16px',
          fontWeight: 600
        }}>
          {title}
        </div>
        {subtitle && (
          <div style={{ fontSize: '11px', opacity: 0.5, marginTop: '2px' }}>
            {subtitle}
          </div>
        )}
      </div>
      <div style={{ width: '50px' }} />
    </div>
  );
}

function InputField({ label, value, onChange, type = 'text', colors, large, disabled }) {
  return (
    <div>
      <label style={{
        fontSize: '11px',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        opacity: 0.5,
        display: 'block',
        marginBottom: '8px'
      }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        disabled={disabled}
        style={{
          width: '100%',
          padding: large ? '16px' : '12px',
          borderRadius: '10px',
          border: `1px solid ${colors.border}`,
          background: disabled ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.2)',
          color: colors.text,
          fontSize: large ? '24px' : '16px',
          fontFamily: 'inherit',
          fontWeight: large ? 600 : 400,
          textAlign: large ? 'center' : 'left',
          opacity: disabled ? 0.5 : 1
        }}
      />
    </div>
  );
}

function ActionButton({ onClick, color, children }) {
  const [hover, setHover] = useState(false);
  
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: '100%',
        padding: '16px',
        borderRadius: '12px',
        border: 'none',
        background: hover 
          ? `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)`
          : `linear-gradient(135deg, ${color}dd 0%, ${color}aa 100%)`,
        color: color === '#00ff88' || color === '#ffaa00' ? '#000' : '#fff',
        fontSize: '14px',
        fontWeight: 600,
        cursor: 'pointer',
        fontFamily: "'Space Grotesk', sans-serif",
        textTransform: 'uppercase',
        letterSpacing: '1px',
        transition: 'all 0.2s ease',
        transform: hover ? 'translateY(-1px)' : 'none'
      }}
    >
      {children}
    </button>
  );
}
