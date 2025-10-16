import { useMemo } from 'react';
import { useGameState } from '../hooks/useGameState';

interface SystemPanelProps {
  selectedSystem: any;
  onClose: () => void;
}

export function SystemPanel({ selectedSystem, onClose }: SystemPanelProps) {
  const { gameState, getScaledCost, canAfford, buildSystem } = useGameState();
  if (!selectedSystem) return null;

  const systemFromState = useMemo(() => gameState.systems.find(s => s.id === selectedSystem.id) || selectedSystem, [gameState.systems, selectedSystem]);
  const scaledCost = useMemo(() => getScaledCost(systemFromState), [getScaledCost, systemFromState]);
  const affordable = useMemo(() => canAfford(scaledCost, gameState.resources), [scaledCost, canAfford, gameState.resources]);

  const handleBuild = () => {
    buildSystem(systemFromState.id);
  };

  const handleUpgrade = () => {
    // Placeholder for future upgrades
    console.log(`Upgrading ${systemFromState.name}`);
  };

  return (
    <div className="system-panel">
      <div className="system-panel-header">
        <h3>{systemFromState.name}</h3>
        <button onClick={onClose} className="close-btn">×</button>
      </div>
      
      <div className="system-panel-content">
        <p className="system-description">{selectedSystem.description}</p>
        
        <div className="system-stats">
          <div className="stat">
            <span>Owned:</span>
            <span>{systemFromState.count || 0}</span>
          </div>
          <div className="stat">
            <span>Next Cost:</span>
            <span>{Object.entries(scaledCost).map(([resource, amount]) => 
              `${amount as number} ${resource}`
            ).join(', ')}</span>
          </div>
          <div className="stat">
            <span>Production:</span>
            <span>{Object.entries(systemFromState.baseProduction).map(([resource, amount]) => 
              `${(amount as number) > 0 ? '+' : ''}${amount as number} ${resource}/tick`
            ).join(', ')}</span>
          </div>
        </div>

        <div className="system-actions">
          <button onClick={handleBuild} className="build-btn" disabled={!affordable}>
            {affordable ? 'Build' : 'Insufficient Resources'} ({systemFromState.count || 0})
          </button>
          {systemFromState.count > 0 && (
            <button onClick={handleUpgrade} className="upgrade-btn">
              Upgrade
            </button>
          )}
        </div>
      </div>
    </div>
  );
} 