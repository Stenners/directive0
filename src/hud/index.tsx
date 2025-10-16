import { useGameState } from "../hooks/useGameState";
import { RadialMenu } from "./RadialMenu";
import { gameSystems } from "../data/gameData";
import { SolarIcon } from "./RadialMenu/solar";
import { SystemPanel } from "./SystemPanel";
import { LogPanel } from "./LogPanel";
import { ResourcesPanel } from "./ResourcesPanel";
import { useState } from "react";
import "./hud.css";

// Icon mapping
const iconMap = {
  solar: <SolarIcon />,
  // Add other icons as needed
};

export function GameUI() {
  const { gameState, isLoading, resetGame, togglePause } = useGameState();
  const [selectedSystem, setSelectedSystem] = useState<any>(null);

  // Generate menu items from the consolidated system configuration  
  const menuItems = gameSystems
    .filter(system => {
      // Show auto-deployable systems only after they've been deployed (count > 0)
      if (system.autoDeployable) {
        const currentSystem = gameState.systems.find(s => s.id === system.id);
        return currentSystem && currentSystem.count > 0;
      }
      return true; // Show all other systems normally
    })
    .map(system => {
      // Get the current system state to use the updated unlocked status
      const currentSystem = gameState.systems.find(s => s.id === system.id);
      return {
        id: system.id,
        name: system.name,
        unlocked: currentSystem?.unlocked || system.unlocked,
        unlockCondition: system.unlockCondition,
        icon: system.iconName ? iconMap[system.iconName as keyof typeof iconMap] : undefined,
        description: system.description,
        category: system.category
      };
    });

  const handleItemSelect = (item: any) => {
    const system = gameSystems.find(sys => sys.id === item.id);
    setSelectedSystem(system);
  };

  const handleClosePanel = () => {
    setSelectedSystem(null);
  };

  const handleClearLogs = () => {
    // TODO: Implement clear logs functionality
    console.log('Clear logs');
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="main-ui">
      <div className="resource-container">
        <ResourcesPanel 
          resources={gameState.resources}
          powerStorageCap={gameState.powerStorageCap}
        />
        
        {selectedSystem && (
          <SystemPanel 
            selectedSystem={selectedSystem} 
            onClose={handleClosePanel} 
          />
        )}
      </div>

      <div className="system-container">
        <RadialMenu
          items={menuItems}
          onItemSelect={handleItemSelect}
          gameState={gameState}
        />
      </div>

      <div className="debug-container">
        <div className="debug-header">
          <p>Total Ticks: {gameState.totalTicks}</p>
          <p>Tick Rate: {gameState.tickRate}ms</p>
          <p>Status: {gameState.isPaused ? "PAUSED" : "RUNNING"}</p>
          <div className="debug-actions">
            <button onClick={() => togglePause()}>
              {gameState.isPaused ? "Resume" : "Pause"}
            </button>
            <button onClick={() => resetGame()}>Reset Game</button>
          </div>
        </div>
        
        <LogPanel 
          logs={gameState.logs} 
          onClear={handleClearLogs}
        />
      </div>
    </div>
  );
}
