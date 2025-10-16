import { useState, useCallback } from 'react';
import type { LogEntry, GameState } from '../types/game';

interface MilestoneTracker {
  tick1: boolean;
  tick100: boolean;
  tick1000: boolean;
  power5: boolean;
  power10: boolean;
  power50: boolean;
  power200: boolean;
}

const initialMilestoneTracker: MilestoneTracker = {
  tick1: false,
  tick100: false,
  tick1000: false,
  power5: false,
  power10: false,
  power50: false,
  power200: false
};

export function useLoggingSystem() {
  const [milestoneTracker, setMilestoneTracker] = useState<MilestoneTracker>(initialMilestoneTracker);

  const addLog = useCallback((message: string, type: LogEntry['type'] = 'info', category: LogEntry['category'] = 'system'): LogEntry => {
    return {
      id: `log_${Date.now()}_${Math.random()}`,
      message,
      timestamp: Date.now(),
      type,
      category
    };
  }, []);

  const generateMilestoneLogs = useCallback((
    prevState: GameState, 
    newState: GameState
  ): LogEntry[] => {
    const logs: LogEntry[] = [];

    // Tick milestones
    if (newState.totalTicks === 1 && !milestoneTracker.tick1) {
      logs.push(addLog('AI core initialized. Beginning passive power generation.', 'info', 'milestone'));
      setMilestoneTracker(m => ({ ...m, tick1: true }));
    }

    if (prevState.resources.power < 50 && newState.resources.power >= 50 && !milestoneTracker.power50) {
      logs.push(addLog('Sufficient power for mining operations. Drones available.', 'success', 'resource'));
      setMilestoneTracker(m => ({ ...m, power50: true }));
    }

    if (prevState.resources.power < 200 && newState.resources.power >= 200 && !milestoneTracker.power200) {
      logs.push(addLog('Industrial capacity achieved. Refineries online.', 'success', 'resource'));
      setMilestoneTracker(m => ({ ...m, power200: true }));
    }

    return logs;
  }, [addLog, milestoneTracker]);

  const resetMilestones = useCallback(() => {
    setMilestoneTracker(initialMilestoneTracker);
  }, []);

  return {
    addLog,
    generateMilestoneLogs,
    resetMilestones,
    milestoneTracker
  };
}
