import { Wand2 } from 'lucide-react';
import { getPreview } from '../../api/cosplaycast.api';
import { useCosplayStore } from '../../store/useCosplayStore';

export function PreviewPanel() {
  const { sessionId, matches, selectedCharacter, arPreviewUrls, setPreview } = useCosplayStore();
  const selected = matches.find((match) => match.characterName === selectedCharacter) ?? matches[0];
  const previewUrl = selected ? arPreviewUrls[selected.characterName] : null;

  if (!selected) {
    return null;
  }

  async function refreshPreview() {
    if (!sessionId || !selected) return;
    const preview = await getPreview(sessionId, selected.characterName);
    setPreview(selected.characterName, preview.arPreviewUrl);
  }

  return (
    <section className="previewPanel" aria-label="AR preview">
      <header>
        <div>
          <h2>AR Preview</h2>
          <p>{selected.characterName}</p>
        </div>
        <button
          className="iconButton"
          type="button"
          onClick={refreshPreview}
          aria-label="Regenerate preview"
        >
          <Wand2 size={18} />
        </button>
      </header>
      <img
        src={previewUrl ?? selected.referenceImageUrl}
        alt={`${selected.characterName} preview`}
      />
    </section>
  );
}
