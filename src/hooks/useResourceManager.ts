import { useCallback } from 'react';
import type { System, Resources } from '../types/game';

export function useResourceManager() {
  
  const calculateSystemPower = useCallback((systems: System[]): number => {
    return systems.reduce((total, system) => {
      const powerPerTick = system.baseProduction.power || 0;
      return total + (powerPerTick * system.count);
    }, 0);
  }, []);

  const calculateResourceGeneration = useCallback((
    systems: System[],
    passivePowerGeneration: number,
    powerStorageCap: number,
    currentResources: Resources
  ): Resources => {
    const systemPower = calculateSystemPower(systems);
    const totalPowerGeneration = systemPower + passivePowerGeneration;
    
    return {
      ...currentResources,
      power: Math.min(currentResources.power + totalPowerGeneration, powerStorageCap)
    };
  }, [calculateSystemPower]);

  const getStorageCapacity = useCallback((powerStorageCap: number): { power: number } => {
    return {
      power: powerStorageCap
    };
  }, []);

  const validateResources = useCallback((resources: Resources): Resources => {
    // Ensure no negative resources
    const validated: Resources = {};
    for (const [key, value] of Object.entries(resources)) {
      (validated as any)[key] = Math.max(0, value || 0);
    }
    return validated;
  }, []);

  return {
    calculateSystemPower,
    calculateResourceGeneration,
    getStorageCapacity,
    validateResources
  };
}
