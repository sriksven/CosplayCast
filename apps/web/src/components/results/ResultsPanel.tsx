import { Shirt, Star } from 'lucide-react';
import type { CharacterMatch } from '@cosplaycast/shared-types';
import { useCosplayStore } from '../../store/useCosplayStore';

export function ResultsPanel() {
  const { faceProfile, matches, selectedCharacter, setSelectedCharacter } = useCosplayStore();
  const selected = matches.find((match) => match.characterName === selectedCharacter) ?? matches[0];

  if (!faceProfile || matches.length === 0) {
    return (
      <section className="emptyState">
        <h2>Results appear here</h2>
        <p>
          Upload a clear selfie to generate ranked character matches, costume lists, and a preview.
        </p>
      </section>
    );
  }

  return (
    <section className="resultsLayout" aria-label="Cosplay results">
      <div className="profileSummary">
        <h2>Face Profile</h2>
        <dl>
          <div>
            <dt>Shape</dt>
            <dd>{faceProfile.faceShape}</dd>
          </div>
          <div>
            <dt>Tone</dt>
            <dd>
              {faceProfile.skinTone}, {faceProfile.skinUndertone}
            </dd>
          </div>
          <div>
            <dt>Eyes</dt>
            <dd>
              {faceProfile.eyeColor}, {faceProfile.eyeShape}
            </dd>
          </div>
          <div>
            <dt>Symmetry</dt>
            <dd>{Math.round(faceProfile.symmetryScore * 100)}%</dd>
          </div>
        </dl>
      </div>

      <div className="matchGrid">
        {matches.map((match) => (
          <CharacterCard
            key={match.characterName}
            match={match}
            selected={match.characterName === selected?.characterName}
            onSelect={() => setSelectedCharacter(match.characterName)}
          />
        ))}
      </div>
    </section>
  );
}

function CharacterCard({
  match,
  selected,
  onSelect,
}: {
  match: CharacterMatch;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      className={`characterCard ${selected ? 'selected' : ''}`}
      type="button"
      onClick={onSelect}
    >
      <img src={match.referenceImageUrl} alt={`${match.characterName} reference`} />
      <span className="rankBadge">#{match.rank}</span>
      <div className="characterBody">
        <div>
          <h3>{match.characterName}</h3>
          <p>{match.franchise}</p>
        </div>
        <div className="score">
          <Star size={16} fill="currentColor" />
          {match.confidenceScore}
        </div>
      </div>
      <p className="reason">{match.matchReason}</p>
      <span className="itemCount">
        <Shirt size={16} />
        {match.costumeItems.length} items
      </span>
    </button>
  );
}
