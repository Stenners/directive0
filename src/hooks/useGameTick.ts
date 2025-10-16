import { useState, useEffect, useCallback, useRef } from 'react';
import type { GameState } from '../types/game';

export function useGameTick(gameState: GameState, setGameState: (updater: (prev: GameState) => GameState) => void) {
  const [isLoading, setIsLoading] = useState(true);
  const gameStateRef = useRef(gameState);

  // Update ref whenever gameState changes
  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  // Load game state on mount
  useEffect(() => {
    const savedState = localStorage.getItem('gameState');
    if (savedState) {
      try {
        const parsed = JSON.parse(savedState);
        setGameState(prev => ({
          ...prev,
          ...parsed,
          lastTick: Date.now()
        }));
      } catch (error) {
        console.error('Failed to load saved game state:', error);
      }
    }
    setIsLoading(false);
  }, [setGameState]);

  // Save game state periodically
  useEffect(() => {
    if (isLoading) return;

    const saveInterval = setInterval(() => {
      // Use ref to get current state without causing re-renders
      const stateToSave = {
        ...gameStateRef.current,
        lastTick: Date.now()
      };
      console.log('Saving game state...', stateToSave.totalTicks, 'ticks');
      localStorage.setItem('gameState', JSON.stringify(stateToSave));
    }, 5000); // Save every 5 seconds

    return () => clearInterval(saveInterval);
  }, [isLoading]); // Only depend on isLoading

  const togglePause = useCallback(() => {
    setGameState(prev => ({ ...prev, isPaused: !prev.isPaused }));
  }, [setGameState]);

  const resetGame = useCallback((initialGameState: GameState, resetMilestones: () => void) => {
    // Clear saved game from localStorage
    localStorage.removeItem('gameState');
    setGameState(() => initialGameState);
    resetMilestones();
  }, [setGameState]);

  return {
    isLoading,
    togglePause,
    resetGame
  };
}
