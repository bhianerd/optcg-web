import React, { useState } from 'react';
import type { Card } from '../../types/types';
import CardComponent from './Card';

interface CardOptionsProps {
  card: Card;
  isTapped?: boolean;
  isSelected?: boolean;
  onPlay?: () => void;
  onTap?: () => void;
  onUntap?: () => void;
  onTrash?: (card: Card) => void;
  onHover?: () => void;
  onMouseLeave?: () => void;
  className?: string;
}

const CardOptions: React.FC<CardOptionsProps> = ({
  card,
  isTapped = false,
  isSelected = false,
  onPlay,
  onTap,
  onUntap,
  onTrash,
  onHover,
  onMouseLeave,
  className = ''
}) => {
  const [showOptions, setShowOptions] = useState(false);

  const handleMouseEnter = () => {
    setShowOptions(true);
    if (onHover) {
      onHover();
    }
  };

  const handleMouseLeave = () => {
    setShowOptions(false);
    if (onMouseLeave) {
      onMouseLeave();
    }
  };

  // Keyboard support: focusing the card opens the menu, and it stays open
  // while focus is on the card or one of its menu buttons.
  const handleFocus = () => {
    setShowOptions(true);
    onHover?.();
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setShowOptions(false);
      onMouseLeave?.();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      setShowOptions(false);
    } else if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) {
      e.preventDefault();
      setShowOptions(true);
    }
  };

  return (
    <div 
      className="relative focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 rounded-lg"
      tabIndex={0}
      role="group"
      aria-label={`${card.name} options`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <div 
        className={`
          transition-transform duration-300 ease-in-out
          ${isTapped ? 'rotate-90' : ''}
          ${className}
        `}
      >
        <CardComponent
          card={card}
          isSelected={isSelected}
        />
      </div>

      {/* Options menu */}
      {showOptions && (
        // Transparent pb-2 keeps the 8px visual gap but leaves no dead zone
        // between the card and the menu, so the pointer can reach the buttons.
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full pb-2 z-50 w-32">
        <div className="bg-white rounded-lg shadow-lg p-2">
          {onPlay && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPlay();
              }}
              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
            >
              Play to Field
            </button>
          )}
          {!isTapped && onTap && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onTap();
              }}
              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
            >
              Tap Card
            </button>
          )}
          {isTapped && onUntap && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onUntap();
              }}
              className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
            >
              Untap Card
            </button>
          )}
          {onTrash && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                console.log('CardOptions: Calling onTrash for card:', card);
                onTrash(card);
              }}
              className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded"
            >
              Move to Trash
            </button>
          )}
        </div>
        </div>
      )}
    </div>
  );
};

export default CardOptions;