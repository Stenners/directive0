import { useState } from "react";
import "./RadialMenu.css";

interface MenuItem {
  id: string;
  name: string;
  unlocked: boolean;
  icon?: React.ReactNode;
  unlockCondition?: {
    resource: string;
    amount: number;
  };
}

interface RadialMenuProps {
  items: MenuItem[];
  onItemSelect?: (item: MenuItem) => void;
  gameState?: any; // Pass game state to check unlock conditions
}

export function RadialMenu({
  items,
  onItemSelect,
  gameState,
}: RadialMenuProps) {
  const [selectedItem] = useState<string | null>(null);

  const handleItemClick = (item: MenuItem) => {
    onItemSelect?.(item);
  };

  return (
    <div className="radial-menu">
      <div className="radial-items">
        {items
          .filter((item) => {
            // Show all items initially, but you can add unlock logic here
            if (!item.unlocked) return false;

            // Check unlock conditions if they exist
            if (item.unlockCondition && gameState) {
              const resourceValue =
                gameState.resources[item.unlockCondition.resource] || 0;
              return resourceValue >= item.unlockCondition.amount;
            }

            return true;
          })
          .map((item, index, filteredItems) => {
            const angle = (360 / filteredItems.length) * index;
            const radius = 140; // Distance from center
            const x = Math.cos((angle - 90) * (Math.PI / 180)) * radius;
            const y = Math.sin((angle - 90) * (Math.PI / 180)) * radius;

            return (
              <div
                key={item.id}
                className="radial-item" 
                style={{
                  transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
                }}
                onClick={() => handleItemClick(item)}
                title={item.name}
              >
                {item?.icon}
              </div>
            );
          })}
      </div>
    </div>
  );
}
