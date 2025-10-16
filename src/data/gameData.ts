import type { System, GameSystem } from '../types/game';

// Consolidated system configuration that includes both game logic and UI
export const gameSystems: GameSystem[] = [
  {
    id: 'solar_panel',
    name: 'Solar Panel',
    description: 'Expand solar array and improve power generation efficiency',
    count: 0,
    baseCost: { power: 25 }, // Cost for additional solar panels
    baseProduction: { power: 2 },
    costMultiplier: 1.15,
    unlocked: false, // Will be unlocked when first panel auto-deploys
    unlockCondition: { resource: 'power', amount: 10 },
    iconName: 'solar',
    category: 'power',
    autoDeployable: true // First one auto-deploys, rest are manual
  },
  {
    id: 'mining_drone',
    name: 'Mining Drone',
    description: 'Extracts raw minerals from nearby asteroids',
    count: 0,
    baseCost: { power: 50 },
    baseProduction: { power: -1, minerals: 3 }, // Consumes 1 power, produces 3 minerals
    costMultiplier: 1.15,
    unlocked: false,
    unlockCondition: { resource: 'power', amount: 10 }, // Show at 10 power, but costs 50 to build
    category: 'mining'
  },
  {
    id: 'refinery',
    name: 'Refinery',
    description: 'Processes raw minerals into refined materials',
    count: 0,
    baseCost: { power: 200, minerals: 100 },
    baseProduction: { power: -2, minerals: -5, processedMaterials: 2 },
    costMultiplier: 1.15,
    unlocked: false,
    unlockCondition: { resource: 'power', amount: 200 },
    category: 'processing'
  },
  {
    id: 'assembly',
    name: 'Assembly',
    description: 'Constructs advanced components from processed materials',
    count: 0,
    baseCost: { power: 500, processedMaterials: 50 },
    baseProduction: { power: -5, processedMaterials: -3, advancedComponents: 1 },
    costMultiplier: 1.15,
    unlocked: false,
    unlockCondition: { resource: 'power', amount: 500 },
    category: 'manufacturing'
  },
  {
    id: 'memory_node',
    name: 'Memory Node',
    description: 'Expands computational capacity for complex operations',
    count: 0,
    baseCost: { power: 1000, advancedComponents: 10 },
    baseProduction: { power: -10 },
    costMultiplier: 1.15,
    unlocked: false,
    unlockCondition: { resource: 'power', amount: 1000 },
    category: 'computing'
  },
  {
    id: 'signal_processor',
    name: 'Signal Processor',
    description: 'Enhances communication and data processing capabilities',
    count: 0,
    baseCost: { power: 2500, advancedComponents: 25 },
    baseProduction: { power: -25 },
    costMultiplier: 1.15,
    unlocked: false,
    unlockCondition: { resource: 'power', amount: 2500 },
    category: 'computing'
  }
];



// Legacy export for backward compatibility
export const initialSystems: System[] = gameSystems.map(({ 
  id, name, count, baseCost, baseProduction, costMultiplier, unlocked 
}) => ({
  id, name, count, baseCost, baseProduction, costMultiplier, unlocked
}));

// Helper functions for working with systems
export const getSystemById = (id: string) => gameSystems.find(sys => sys.id === id);
export const getUnlockedSystems = () => gameSystems.filter(sys => sys.unlocked);
export const getSystemsByCategory = (category: string) => gameSystems.filter(sys => sys.category === category); 