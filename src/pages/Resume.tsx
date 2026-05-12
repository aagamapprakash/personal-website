import Navigation from '../components/Navigation';

export default function Resume() {
  return (
    <div className="min-h-screen bg-canyon-night flex flex-col">
      <Navigation />
      <iframe
        src="/compass_Pitch.pdf"
        title="Compass Pitch Deck"
        className="flex-1 w-full border-0 mt-16"
        style={{ height: 'calc(100vh - 4rem)' }}
      />
    </div>
  );
}
