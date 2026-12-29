import React, { useEffect, useState } from 'react';
import { Card } from '../../types/types';
import GameBoard from './GameBoard';

const TestGame: React.FC = () => {
  const [deck, setDeck] = useState<Card[]>([]);
  const [hand, setHand] = useState<Card[]>([]);
  const [leader, setLeader] = useState<Card | undefined>();
  const [characterField, setCharacterField] = useState<Card[]>([]);
  const [donField, setDonField] = useState<Card[]>([]);
  const [donDeck, setDonDeck] = useState<Card[]>([]);
  const [trash, setTrash] = useState<Card[]>([]);
  const [life, setLife] = useState<Card[]>([]);
  const [isViewingTrash, setIsViewingTrash] = useState(false);

  // Player 2 state
  const [player2Life, setPlayer2Life] = useState<Card[]>([]);

  useEffect(() => {
    // Load deck from localStorage
    let decks: unknown;
    try {
      const savedDecks = localStorage.getItem('optcg_saved_decks');
      decks = savedDecks ? JSON.parse(savedDecks) : [];
    } catch (error) {
      console.error('Error reading saved decks:', error);
      return;
    }
    if (!Array.isArray(decks)) return;

    // Only start a game with a deck that has a leader
    const selectedDeck = decks.find(
      (d): d is { leader: Card; cards: Card[] } =>
        typeof d === 'object' && d !== null &&
        typeof d.leader === 'object' && d.leader !== null &&
        Array.isArray(d.cards)
    );
    if (!selectedDeck) return;
    console.log('Loaded deck:', selectedDeck);

    // Initialize game state
    const shuffledDeck = [...selectedDeck.cards].sort(() => Math.random() - 0.5);
    
    // Add instanceId to cards
    const addInstanceId = (card: Card) => ({
      ...card,
      instanceId: `${card.id}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    });

    // Life count comes from the leader's printed Life value (default 5)
    const leaderLife = selectedDeck.leader.life;
    const lifeCount = typeof leaderLife === 'number' && leaderLife > 0 ? leaderLife : 5;

    // Set up initial hand (5 cards)
    setHand(shuffledDeck.slice(0, 5).map(addInstanceId));
    
    // Set up life cards
    setLife(shuffledDeck.slice(5, 5 + lifeCount).map(addInstanceId));
    setPlayer2Life(Array(5).fill(null)); // Initialize opponent's life cards
    
    // Set leader
    setLeader(addInstanceId(selectedDeck.leader));
    
    // Set remaining deck
    setDeck(shuffledDeck.slice(5 + lifeCount).map(addInstanceId));
    
    // Initialize empty don deck with 10 cards
    setDonDeck(Array(10).fill(null));
  }, []);

  const handleCardPlay = (card: Card, zone: string) => {
    console.log('Playing card to zone:', zone, card);
    // The character field has 5 slots; leave hand and field unchanged when full
    if (zone === 'field' && characterField.length >= 5) {
      return;
    }

    // Remove from hand
    setHand(prev => prev.filter(c => c.instanceId !== card.instanceId));
    
    // Add to character field
    if (zone === 'field') {
      setCharacterField(prev => [...prev, card]);
    }
  };

  const handleMoveToTrash = (card: Card) => {
    console.log('Moving to trash:', card);
    // Remove from hand or field
    setHand(prev => prev.filter(c => c.instanceId !== card.instanceId));
    setCharacterField(prev => prev.filter(c => c.instanceId !== card.instanceId));
    setLeader(prev => (prev?.instanceId === card.instanceId ? undefined : prev));
    
    // Add to trash
    setTrash(prev => [...prev, card]);
  };

  const handleDrawCard = () => {
    if (deck.length === 0) return;
    
    // Take the top card from the deck
    const [drawnCard, ...remainingDeck] = deck;
    
    // Add to hand
    setHand(prev => [...prev, drawnCard]);
    
    // Update deck
    setDeck(remainingDeck);
  };

  const handleViewTrash = () => {
    setIsViewingTrash(true);
  };

  const handleCloseTrash = () => {
    setIsViewingTrash(false);
  };

  return (
    <div className="w-full h-screen bg-gray-900">
      <GameBoard
        deck={deck}
        hand={hand}
        donDeck={donDeck}
        trash={trash}
        leader={leader}
        characterField={characterField}
        donField={donField}
        stageCard={undefined}
        life={life}
        player2Deck={[]}
        player2DonDeck={[]}
        player2Trash={[]}
        player2Leader={undefined}
        player2CharacterField={[]}
        player2DonField={[]}
        player2StageCard={undefined}
        player2Life={player2Life}
        isPlayerTurn={true}
        onCardPlay={handleCardPlay}
        onMoveToTrash={handleMoveToTrash}
        onDrawCard={handleDrawCard}
        onViewTrash={handleViewTrash}
        isViewingTrash={isViewingTrash}
        onCloseTrash={handleCloseTrash}
      />
    </div>
  );
};

export default TestGame; 