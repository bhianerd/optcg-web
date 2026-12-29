'use client';

import DeckBuilder from '../../components/deckbuilder/DeckBuilder';

export default function DeckBuilderPage() {
  return (
    <main className="min-h-screen bg-gray-100">
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">One Piece TCG Deck Builder</h1>
        <DeckBuilder />
      </div>
    </main>
  );
}
