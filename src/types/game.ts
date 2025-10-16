export interface GameState {
  resources: Resources;
  systems: System[];
  lastTick: number;
  totalTicks: number;
  tickRate: number;
  isPaused: boolean;
  passivePowerGeneration: number;
  powerStorageCap: number;
  logs: LogEntry[];
}

export interface Resources {
  power: number;
  minerals?: number;
  processedMaterials?: number;
  advancedComponents?: number;
}

export interface System {
  id: string;
  name: string;
  count: number;
  baseCost: Resources;
  baseProduction: Resources;
  costMultiplier: number;
  unlocked: boolean;
}

// Extended interface that includes UI properties
export interface GameSystem extends System {
  description: string;
  unlockCondition: { resource: keyof Resources; amount: number };
  iconName?: string;
  category: string;
  autoDeployable?: boolean; // Systems that deploy automatically when conditions are met
}

export interface TickResult {
  resourcesGained: Resources;
  systemsUpdated: System[];
}

export interface Tickable {
  onTick: (deltaTime: number, gameState: GameState) => TickResult;
  priority: number; // Lower numbers execute first
}

// Logging System Types
export interface LogEntry {
  id: string;
  message: string;
  timestamp: number;
  type: 'info' | 'warning' | 'success' | 'error';
  category: 'system' | 'resource' | 'milestone' | 'debug' | 'action';
}

export interface LogTrigger {
  id: string;
  condition: LogCondition;
  message: string;
  type: LogEntry['type'];
  category: LogEntry['category'];
  triggered?: boolean; // Track if this trigger has already fired
}

export interface LogCondition {
  type: 'tick' | 'resource' | 'action' | 'system';
  value: any;
  operator?: 'equals' | 'greater' | 'less' | 'greater_equal' | 'less_equal';
} 