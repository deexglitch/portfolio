import { useState } from 'react';
import { COLORS } from '../../config/theme';
import { H } from '../../config/dimensions';
import { TRINKETS } from '../../config/trinkets';
import Base from './Base';
import Lid from './Lid';
import Trinket from '../trinkets/Trinket';

// Owns the open/closed state and assembles tray, lid and trinkets.
export default function Briefcase({ onSelectTrinket }) {
  const [open, setOpen] = useState(false);

  return (
    <group>
      <Base />
      <Lid open={open} onToggle={() => setOpen((o) => !o)} />

      {TRINKETS.map((trinket) => (
        <Trinket
          key={trinket.id}
          data={trinket}
          enabled={open}
          onSelect={onSelectTrinket}
        />
      ))}

      {/* warm light inside the tray */}
      <pointLight
        position={[0, H * 0.7, 0]}
        intensity={open ? 6 : 0}
        color={COLORS.glow}
      />
    </group>
  );
}
