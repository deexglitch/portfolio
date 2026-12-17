import { useState } from 'react';
import Scene from './scene/Scene';
import InfoPanel from './ui/InfoPanel';
import { TRINKETS } from './config/trinkets';

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const selected = TRINKETS.find((t) => t.id === selectedId);

  return (
    <div className="app">
      <Scene onSelectTrinket={setSelectedId} />
      <InfoPanel trinket={selected} onClose={() => setSelectedId(null)} />
    </div>
  );
}
