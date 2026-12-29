import { useState } from 'react';
import type { Card } from '../types/types';

type CardDisplayProps = {
  card: Card;
  onClick?: () => void;
  onRightClick?: () => void;
  selected?: boolean;
};

export default function CardDisplay({ card, onClick, onRightClick, selected = false }: CardDisplayProps) {
  const [usedPlaceholder, setUsedPlaceholder] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  const handleRightClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent context menu
    onRightClick?.();
  };

  // Keyboard support: Enter/Space acts like a click. The context-menu key
  // (or Shift+F10) fires onContextMenu on the focused element, which maps
  // to the right-click action.
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      className={`relative cursor-pointer transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
        selected ? 'ring-2 ring-blue-500' : ''
      }`}
      role="button"
      tabIndex={0}
      aria-label={card.name}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onContextMenu={handleRightClick}
    >
      <div className="aspect-[2.5/3.5] w-full overflow-hidden rounded-lg">
        {card.img_url && !imageFailed ? (
          <img
            src={card.img_url}
            alt={card.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              // Fall back to the placeholder once; if that also fails, show
              // the "No Image" box instead of retrying forever.
              if (usedPlaceholder) {
                setImageFailed(true);
                return;
              }
              setUsedPlaceholder(true);
              (e.target as HTMLImageElement).src = '/placeholder-card.png';
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-200">
            <span className="text-gray-500">No Image</span>
          </div>
        )}
      </div>
      <div className="mt-2 text-sm">
        <div className="font-medium">{card.name}</div>
        <div className="text-gray-500">
          {typeof card.cost === 'number' && `Cost: ${String(card.cost)} `}
          {typeof card.power === 'number' && `Power: ${String(card.power)}`}
        </div>
      </div>
    </div>
  );
} 