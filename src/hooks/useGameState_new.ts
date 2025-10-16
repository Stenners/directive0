import { useState, useEffect, useCallback } from 'react';
import type { GameState, LogEntry, System, Resources } from '../types/game';
import { gameSystems } from '../data/gameData';
import { useLoggingSystem } from './useLoggingSystem';
import { useSystemManager } from './useSystemManager';
import { useResourceManager } from './useResourceManager';
import { useGameTick } from './useGameTick';

const initialGameState: GameState = {
  resources: { power: 0 },
  systems: gameSystems.map(sys => ({
    id: sys.id,
    name: sys.name,
    count: sys.count,
    baseCost: sys.baseCost,
    baseProduction: sys.baseProduction,
    costMultiplier: sys.costMultiplier,
    unlocked: sys.unlocked
  })),
  totalTicks: 0,
  tickRate: 100,
  lastTick: Date.now(),
  isPaused: false,
  passivePowerGeneration: 0.1, // Base passive generation
  powerStorageCap: 5000,
  logs: []
};

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);
  
  // Specialized hooks
  const logging = useLoggingSystem();
  const systemManager = useSystemManager();
  const resourceManager = useResourceManager();
  const gameTick = useGameTick(gameState, setGameState);

  // Enhanced addLog that updates game state
  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info', category: LogEntry['category'] = 'system') => {
    const logEntry = logging.addLog(message, type, category);
    setGameState(prev => ({
      ...prev,
      logs: [...prev.logs, logEntry].slice(-50) // Keep last 50 logs
    }));
  }, [logging]);

  // Expose specialized hook functions
  const { getScaledCost, canAfford } = systemManager;

  const buildSystem = useCallback((systemId: string): boolean => {
    let built = false;
    setGameState(prev => {
      const result = systemManager.buildSystem(systemId, prev.systems, prev.resources, logging.addLog);
      
      if (result.success) {
        built = true;
        // Update game state with new systems and resources
        const newState = {
          ...prev,
          systems: result.systems,
          resources: result.resources,
          logs: [...prev.logs, ...result.logs].slice(-50)
        };
        return newState;
      } else {
        // Add error logs to state
        return {
          ...prev,
          logs: [...prev.logs, ...result.logs].slice(-50)
        };
      }
    });
    return built;
  }, [systemManager, logging]);

  // Game tick function
  const tick = useCallback(() => {
    setGameState(prev => {
      // Calculate new resources using resource manager
      const newResources = resourceManager.calculateResourceGeneration(
        prev.systems,
        prev.passivePowerGeneration,
        prev.powerStorageCap,
        prev.resources
      );

      const newTicks = prev.totalTicks + 1;

      // Auto-deploy solar panel
      const solarResult = systemManager.autoDeploySolarPanel(
        prev.systems, 
        prev.resources.power, 
        newResources.power
      );

      // Auto-unlock systems
      const unlockResult = systemManager.autoUnlockSystems(
        solarResult.systems || prev.systems, 
        newResources
      );

      // Generate milestone logs
      const tempState = {
        ...prev,
        resources: newResources,
        totalTicks: newTicks
      };
      const milestoneLogs = logging.generateMilestoneLogs(prev, tempState);

      // Collect all logs
      const allLogs = [
        ...prev.logs,
        ...(solarResult.deploymentLog ? [solarResult.deploymentLog] : []),
        ...unlockResult.unlockLogs,
        ...milestoneLogs
      ].slice(-50);

      const newState = {
        ...prev,
        systems: unlockResult.systems,
        totalTicks: newTicks,
        lastTick: Date.now(),
        resources: newResources,
        logs: allLogs
      };

      return newState;
    });
  }, [systemManager, resourceManager, logging]);

  // Timer effect
  useEffect(() => {
    if (gameState.isPaused) return;

    const interval = setInterval(tick, gameState.tickRate);
    return () => clearInterval(interval);
  }, [gameState.isPaused, gameState.tickRate, tick]);

  const resetGame = useCallback(() => {
    gameTick.resetGame(initialGameState, logging.resetMilestones);
  }, [gameTick, logging]);

  const handleClearLogs = useCallback(() => {
    setGameState(prev => ({ ...prev, logs: [] }));
  }, []);

  return {
    gameState,
    isLoading: gameTick.isLoading,
    addLog,
    getScaledCost,
    canAfford,
    buildSystem,
    resetGame: resetGame,
    togglePause: gameTick.togglePause,
    handleClearLogs
  };
}
