import { ShoppingBag } from 'lucide-react';
import { useMemo } from 'react';
import { useCosplayStore } from '../../store/useCosplayStore';

export function CostumePanel() {
  const { matches, selectedCharacter } = useCosplayStore();
  const selected = matches.find((match) => match.characterName === selectedCharacter) ?? matches[0];
  const total = useMemo(
    () => selected?.costumeItems.reduce((sum, item) => sum + item.estimatedCostUsd, 0) ?? 0,
    [selected],
  );

  if (!selected) {
    return null;
  }

  return (
    <section className="costumePanel" aria-label="Costume shopping list">
      <header>
        <div>
          <h2>{selected.characterName}</h2>
          <p>{selected.franchise}</p>
        </div>
        <strong>${total}</strong>
      </header>

      <div className="costumeList">
        {selected.costumeItems.map((item) => (
          <article className="costumeItem" key={`${selected.characterName}-${item.name}`}>
            <ShoppingBag size={18} />
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <span>
                {item.category} · {item.difficulty} · ${item.estimatedCostUsd}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
