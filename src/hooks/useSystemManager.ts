import { useCallback } from 'react';
import type { System, Resources, LogEntry } from '../types/game';
import { gameSystems } from '../data/gameData';

export function useSystemManager() {
  
  const getScaledCost = useCallback((system: System): Resources => {
    const scaled: Resources = {} as Resources;
    const factor = Math.pow(system.costMultiplier, system.count);
    for (const [res, amt] of Object.entries(system.baseCost)) {
      // ceil to avoid free rounding issues
      (scaled as any)[res] = Math.ceil((amt as number) * factor);
    }
    return scaled;
  }, []);

  const canAfford = useCallback((cost: Resources, resources: Resources): boolean => {
    for (const [res, amt] of Object.entries(cost)) {
      const have = (resources as any)[res] ?? 0;
      if (have < (amt as number)) return false;
    }
    return true;
  }, []);

  const spendResources = useCallback((resources: Resources, cost: Resources): Resources => {
    const next: Resources = { ...resources } as Resources;
    for (const [res, amt] of Object.entries(cost)) {
      (next as any)[res] = Math.max(0, ((next as any)[res] ?? 0) - (amt as number));
    }
    return next;
  }, []);

  const autoDeploySolarPanel = useCallback((
    systems: System[], 
    prevPower: number, 
    newPower: number
  ): { systems: System[]; deploymentLog?: LogEntry } => {
    if (prevPower < 10 && newPower >= 10) {
      const solarPanel = systems.find(s => s.id === 'solar_panel');
      if (solarPanel && solarPanel.count === 0) {
        const updatedSystems = systems.map(s =>
          s.id === 'solar_panel' ? { ...s, count: 1, unlocked: true } : s
        );
        
        const deploymentLog: LogEntry = {
          id: `log_${Date.now()}_${Math.random()}`,
          message: 'Critical power level reached. Solar panel deployed. Array expansion now available.',
          timestamp: Date.now(),
          type: 'success',
          category: 'system'
        };

        return { systems: updatedSystems, deploymentLog };
      }
    }
    return { systems };
  }, []);

  const autoUnlockSystems = useCallback((
    systems: System[], 
    resources: Resources
  ): { systems: System[]; unlockLogs: LogEntry[] } => {
    const unlockLogs: LogEntry[] = [];
    
    const updatedSystems = systems.map(system => {
      // Find the corresponding GameSystem to get unlock conditions
      const gameSystem = gameSystems.find(gs => gs.id === system.id);
      if (!system.unlocked && gameSystem?.unlockCondition) {
        const resourceValue = resources[gameSystem.unlockCondition.resource as keyof Resources] || 0;
        if (resourceValue >= gameSystem.unlockCondition.amount) {
          unlockLogs.push({
            id: `log_${Date.now()}_${Math.random()}`,
            message: `${system.name} unlocked and available for deployment.`,
            timestamp: Date.now(),
            type: 'success',
            category: 'system'
          });
          return { ...system, unlocked: true };
        }
      }
      return system;
    });

    return { systems: updatedSystems, unlockLogs };
  }, []);

  const buildSystem = useCallback((
    systemId: string,
    currentSystems: System[],
    currentResources: Resources,
    addLogFn: (message: string, type?: LogEntry['type'], category?: LogEntry['category']) => LogEntry
  ): { success: boolean; systems: System[]; resources: Resources; logs: LogEntry[] } => {
    const system = currentSystems.find(s => s.id === systemId);
    if (!system) {
      return { 
        success: false, 
        systems: currentSystems, 
        resources: currentResources, 
        logs: [addLogFn(`System ${systemId} not found.`, 'error', 'system')] 
      };
    }

    const cost = getScaledCost(system);
    if (!canAfford(cost, currentResources)) {
      return { 
        success: false, 
        systems: currentSystems, 
        resources: currentResources, 
        logs: [addLogFn(`Insufficient resources to build ${system.name}.`, 'warning', 'system')] 
      };
    }

    const updatedSystems = currentSystems.map(s =>
      s.id === systemId ? { ...s, count: s.count + 1 } : s
    );

    const newResources = spendResources(currentResources, cost);

    // Add immediate power if it's a power-generating system
    const systemPowerDelta = system.baseProduction.power || 0;
    if (systemPowerDelta > 0) {
      newResources.power = Math.min(
        newResources.power + systemPowerDelta,
        1000 // TODO: Get this from powerStorageCap
      );
    }

    const logs: LogEntry[] = [];
    logs.push(addLogFn(`Built ${system.name}.`, 'success', 'system'));
    
    // First-of-type milestone
    if (system.count === 0) {
      if (systemId === 'solar_panel') {
        logs.push(addLogFn('First solar panel deployed. Power generation initiated.', 'success', 'milestone'));
      } else if (systemId === 'mining_drone') {
        logs.push(addLogFn('Mining drone activated. Mineral extraction begun.', 'success', 'milestone'));
      }
    }

    return { 
      success: true, 
      systems: updatedSystems, 
      resources: newResources, 
      logs 
    };
  }, [getScaledCost, canAfford, spendResources]);

  return {
    getScaledCost,
    canAfford,
    spendResources,
    autoDeploySolarPanel,
    autoUnlockSystems,
    buildSystem
  };
}
