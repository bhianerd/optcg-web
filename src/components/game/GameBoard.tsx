import React, { useEffect, useState } from 'react';
import { Card } from '../../types/types';
import CardComponent from './Card';
import CardOptions from './CardOptions';

type GameBoardProps = {
  // Player 1 (bottom player)
  deck: Card[];
  hand: Card[];
  donDeck: Card[];
  trash: Card[];
  leader?: Card;
  characterField: Card[];
  donField: Card[];
  stageCard?: Card;
  life: Card[];  // Add life cards
  
  // Player 2 (top player)
  player2Deck: Card[];
  player2DonDeck: Card[];
  player2Trash: Card[];
  player2Leader?: Card;
  player2CharacterField: Card[];
  player2DonField: Card[];
  player2StageCard?: Card;
  player2Life: Card[];  // Add player 2 life cards

  isPlayerTurn: boolean;
  onCardPlay: (card: Card, zone: string) => void;
  onMoveToTrash: (card: Card) => void;
  onDrawCard?: () => void;
  onViewTrash?: () => void;
  isViewingTrash?: boolean;
  onCloseTrash?: () => void;
};

const GameBoard: React.FC<GameBoardProps> = ({
  // Player 1
  deck,
  hand,
  donDeck,
  trash,
  leader,
  characterField,
  donField,
  stageCard,
  life,
  
  // Player 2
  player2Deck,
  player2DonDeck,
  player2Trash,
  player2Leader,
  player2CharacterField,
  player2DonField,
  player2StageCard,
  player2Life,

  isPlayerTurn,
  onCardPlay,
  onMoveToTrash,
  onDrawCard,
  onViewTrash,
  isViewingTrash,
  onCloseTrash,
}) => {
  const [hoveredCard, setHoveredCard] = useState<Card | null>(null);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [tappedCards, setTappedCards] = useState<Set<string>>(new Set());

  // Load deck from localStorage on mount
  useEffect(() => {
    try {
      const savedDecks = localStorage.getItem('optcg_saved_decks');
      if (savedDecks) {
        const decks = JSON.parse(savedDecks);
        if (decks && decks.length > 0) {
          console.log('Loaded deck:', decks[0]);
        }
      }
    } catch (error) {
      console.error('Error reading saved decks:', error);
    }
  }, []);

  const handleCardHover = (card: Card | null) => {
    setHoveredCard(card);
  };

  const handleCardPlay = (card: Card) => {
    onCardPlay(card, 'field');
  };

  // Tap state is per card instance, so two copies of the same card tap separately
  const tapKey = (card: Card) => card.instanceId ?? card.id;

  const handleTapCard = (cardId: string) => {
    const newTappedCards = new Set(tappedCards);
    newTappedCards.add(cardId);
    setTappedCards(newTappedCards);
  };

  const handleUntapCard = (cardId: string) => {
    const newTappedCards = new Set(tappedCards);
    newTappedCards.delete(cardId);
    setTappedCards(newTappedCards);
  };

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row">
      {/* Card preview section - hidden on mobile/tablet, original size on desktop */}
      <div className="hidden lg:block lg:w-[400px] lg:min-w-[400px] lg:p-8 bg-gray-800">
        {hoveredCard && (
          <div className="space-y-4 sticky top-8">
            <div className="w-[300px] h-[420px] mx-auto rounded-lg overflow-hidden">
              <img 
                src={hoveredCard.img_url} 
                alt={hoveredCard.name}
                className="w-full h-full object-contain"
              />
            </div>
            {/* Card details section */}
            <div className="bg-gray-700 rounded-lg p-4">
              <h3 className="text-xl font-bold text-white">{hoveredCard.name}</h3>
              {hoveredCard.effect && (
                <p className="text-white mt-2 text-sm">{hoveredCard.effect}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Game board section */}
      <div className="flex-1 p-1 lg:p-8 bg-gray-900 flex flex-col h-screen">
        {/* Main board area */}
        <div className="flex-1 overflow-y-auto relative">
          <div className="grid grid-cols-6 gap-0.5 lg:gap-4 w-full max-w-[1400px] mx-auto">
            {/* Row 1: Player 2 Don Field (A1-F1) */}
            <div className="col-span-6 h-12 lg:h-32 border border-gray-600 rounded-lg">
              <span className="text-white text-[10px] lg:text-sm">Player 2 Don Field</span>
            </div>

            {/* Row 2: Player 2 Deck (A2), Trash (B2), Stage (C2), Leader (D2), Life (F2-F3) */}
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg"> {/* A2 */}
              <div className="relative w-full h-full">
                <CardComponent 
                  isFaceDown 
                  onHover={() => handleCardHover(player2Deck[player2Deck.length - 1])}
                  onMouseLeave={() => handleCardHover(null)}
                />
                {player2Deck.length > 0 && (
                  <div className="absolute -bottom-1 -right-1 bg-gray-800 text-white px-1 lg:px-2 py-0.5 lg:py-1 rounded-full text-xs">
                    {player2Deck.length}
                  </div>
                )}
              </div>
              <span className="text-white text-[10px] lg:text-sm mt-0.5 lg:mt-1 block">P2 Deck</span>
            </div>
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg"> {/* B2 */}
              <div className="relative w-full h-full">
                {player2Trash.length > 0 ? (
                  <CardComponent 
                    card={player2Trash[player2Trash.length - 1]}
                    onHover={() => handleCardHover(player2Trash[player2Trash.length - 1])}
                    onMouseLeave={() => handleCardHover(null)}
                  />
                ) : (
                  <CardComponent isFaceDown />
                )}
                {player2Trash.length > 1 && (
                  <div className="absolute -bottom-1 -right-1 bg-gray-800 text-white px-1 lg:px-2 py-0.5 lg:py-1 rounded-full text-xs">
                    +{player2Trash.length - 1}
                  </div>
                )}
              </div>
              <span className="text-white text-[10px] lg:text-sm mt-0.5 lg:mt-1 block">P2 Trash</span>
            </div>
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg"> {/* C2 */}
              {player2StageCard ? (
                <CardComponent 
                  card={player2StageCard}
                  onHover={() => handleCardHover(player2StageCard)}
                  onMouseLeave={() => handleCardHover(null)}
                />
              ) : (
                <div className="w-full h-full border-2 border-dashed border-gray-600 rounded-lg" />
              )}
              <span className="text-white text-[10px] lg:text-sm mt-0.5 lg:mt-1 block">P2 Stage</span>
            </div>
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg"> {/* D2 */}
              {player2Leader ? (
                <CardComponent 
                  card={player2Leader}
                  onHover={() => handleCardHover(player2Leader)}
                  onMouseLeave={() => handleCardHover(null)}
                />
              ) : (
                <div className="w-full h-full border-2 border-dashed border-gray-600 rounded-lg" />
              )}
              <span className="text-white text-[10px] lg:text-sm mt-0.5 lg:mt-1 block">P2 Leader</span>
            </div>
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44"></div> {/* E2 - Empty cell */}
            <div className="row-span-2"> {/* F2-F3 */}
              <div className="h-full border border-gray-600 rounded-lg p-1 lg:p-2">
                <span className="text-white text-[10px] lg:text-sm">P2 Life ({player2Life.length})</span>
              </div>
            </div>

            {/* Row 3: Player 2 Character Field (A3-E3) */}
            {[...Array(5)].map((_, index) => (
              <div key={`p2-char-${index}`} className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg">
                {player2CharacterField[index] && (
                  <CardComponent 
                    card={player2CharacterField[index]}
                    onHover={() => handleCardHover(player2CharacterField[index])}
                    onMouseLeave={() => handleCardHover(null)}
                  />
                )}
              </div>
            ))}

            {/* Row 4: Empty Divider */}
            <div className="col-span-6 h-4 lg:h-8" />

            {/* Row 5: Player 1 Life (A5-A6) and Character Field (B5-F5) */}
            <div className="row-span-2"> {/* A5-A6 */}
              <div className="h-full border border-gray-600 rounded-lg p-1 lg:p-2">
                <span className="text-white text-[10px] lg:text-sm">Life ({life.length})</span>
              </div>
            </div>
            {[...Array(5)].map((_, index) => (
              <div key={`p1-char-${index}`} className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg">
                {characterField[index] && (
                  <CardOptions
                    card={characterField[index]}
                    isSelected={selectedCard?.id === characterField[index].id}
                    isTapped={tappedCards.has(tapKey(characterField[index]))}
                    onTap={() => handleTapCard(tapKey(characterField[index]))}
                    onUntap={() => handleUntapCard(tapKey(characterField[index]))}
                    onTrash={() => onMoveToTrash(characterField[index])}
                    onHover={() => handleCardHover(characterField[index])}
                    onMouseLeave={() => handleCardHover(null)}
                  />
                )}
              </div>
            ))}

            {/* Row 6: Empty (A6 - part of Life), Empty (B6), Deck (C6), Trash (D6), Stage (E6), Leader (F6) */}
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44"></div> {/* B6 - Empty cell */}
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg cursor-pointer" onClick={onDrawCard}> {/* C6 */}
              <div className="relative w-full h-full">
                {deck.length > 0 ? (
                  <>
                    <CardComponent 
                      isFaceDown 
                      onHover={() => handleCardHover(deck[deck.length - 1])}
                      onMouseLeave={() => handleCardHover(null)}
                    />
                    <div className="absolute -bottom-1 -right-1 bg-gray-800 text-white px-1 lg:px-2 py-0.5 lg:py-1 rounded-full text-xs">
                      {deck.length}
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center">
                    <span className="text-gray-500 text-[10px] lg:text-sm">Empty</span>
                  </div>
                )}
              </div>
              <span className="text-white text-[10px] lg:text-sm mt-0.5 lg:mt-1 block">Deck</span>
            </div>
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg cursor-pointer" onClick={onViewTrash}> {/* D6 */}
              <div className="relative w-full h-full">
                {trash.length > 0 ? (
                  <>
                    <CardComponent 
                      card={trash[trash.length - 1]}
                      onHover={() => handleCardHover(trash[trash.length - 1])}
                      onMouseLeave={() => handleCardHover(null)}
                    />
                    {trash.length > 1 && (
                      <div className="absolute -bottom-1 -right-1 bg-gray-800 text-white px-1 lg:px-2 py-0.5 lg:py-1 rounded-full text-xs">
                        +{trash.length - 1}
                      </div>
                    )}
                  </>
                ) : (
                  <CardComponent isFaceDown />
                )}
              </div>
              <span className="text-white text-[10px] lg:text-sm mt-0.5 lg:mt-1 block">Trash ({trash.length})</span>
            </div>
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg"> {/* E6 */}
              {stageCard ? (
                <CardComponent 
                  card={stageCard}
                  onHover={() => handleCardHover(stageCard)}
                  onMouseLeave={() => handleCardHover(null)}
                />
              ) : (
                <div className="w-full h-full border-2 border-dashed border-gray-600 rounded-lg" />
              )}
              <span className="text-white text-[10px] lg:text-sm mt-0.5 lg:mt-1 block">Stage</span>
            </div>
            <div className="w-full aspect-[5/7] min-w-[32px] lg:w-32 lg:h-44 border border-gray-600 rounded-lg"> {/* F6 */}
              {leader ? (
                <CardOptions
                  card={leader}
                  isSelected={selectedCard?.id === leader.id}
                  isTapped={tappedCards.has(tapKey(leader))}
                  onTap={() => handleTapCard(tapKey(leader))}
                  onUntap={() => handleUntapCard(tapKey(leader))}
                  onTrash={() => onMoveToTrash(leader)}
                  onHover={() => handleCardHover(leader)}
                  onMouseLeave={() => handleCardHover(null)}
                />
              ) : (
                <div className="w-full h-full border-2 border-dashed border-gray-600 rounded-lg" />
              )}
              <span className="text-white text-[10px] lg:text-sm mt-0.5 lg:mt-1 block">Leader</span>
            </div>

            {/* Row 7: Player 1 Don Field (A7-F7) */}
            <div className="col-span-6 h-12 lg:h-32 border border-gray-600 rounded-lg">
              <span className="text-white text-[10px] lg:text-sm">Don Field</span>
            </div>
          </div>
        </div>

        {/* Player Hand - Fixed at bottom with increased z-index and padding for hover space */}
        <div className="w-full bg-gray-900 pt-1 pb-16 lg:pb-20 px-1 lg:px-2 shadow-lg relative z-10">
          <div className="flex items-center justify-center gap-0.5 lg:gap-2 overflow-visible">
            {hand.map((card, index) => (
              <div 
                key={card.instanceId || index} 
                className="w-[calc(16.666%-2px)] min-w-[32px] lg:w-32 lg:h-44 aspect-[5/7] shrink-0 relative group"
              >
                {/* Card container with hover transform */}
                <div className="absolute inset-0 transition-all duration-200 group-hover:scale-110 group-hover:-translate-y-2 lg:group-hover:-translate-y-6 z-20 origin-bottom">
                  {/* Options menu container */}
                  <div className="absolute top-0 left-0 w-full transform scale-100 origin-top">
                    <CardOptions
                      card={card}
                      isSelected={selectedCard?.id === card.id}
                      onPlay={() => handleCardPlay(card)}
                      onTrash={() => onMoveToTrash(card)}
                      onHover={() => handleCardHover(card)}
                      onMouseLeave={() => handleCardHover(null)}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Trash View Modal */}
      {isViewingTrash && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg w-[80vw] h-[80vh] flex flex-col relative">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-white text-xl font-bold">Trash ({trash.length} cards)</h2>
              <button 
                onClick={onCloseTrash}
                className="text-white hover:text-gray-300"
              >
                Close
              </button>
            </div>
            <div className="flex-1 overflow-y-auto grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 p-4">
              {trash.map((card, index) => (
                <div key={card.instanceId || index} className="w-full aspect-[5/7]">
                  <CardOptions
                    card={card}
                    onHover={() => handleCardHover(card)}
                    onMouseLeave={() => handleCardHover(null)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameBoard; 