import { Camera, ImagePlus, RotateCcw, Sparkles } from 'lucide-react';
import { useRef, useState } from 'react';
import { analyzePhoto, getCostume, getPreview, matchCharacters } from '../../api/cosplaycast.api';
import { apiErrorMessage } from '../../api/client';
import { useCosplayStore } from '../../store/useCosplayStore';
import type { StepKey } from '../../types/domain';

const stepLabels: Record<StepKey, string> = {
  upload: 'Photo received',
  analyze: 'Scanning facial features',
  match: 'Matching characters',
  costume: 'Generating costume lists',
  preview: 'Creating AR preview',
  done: 'Ready',
};

export function UploadPanel() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeStep, setActiveStep] = useState<StepKey>('upload');
  const [error, setError] = useState<string | null>(null);
  const [working, setWorking] = useState(false);
  const { setAnalysis, setMatches, setCostume, setPreview, reset } = useCosplayStore();

  async function runFlow(file: File) {
    setError(null);
    setWorking(true);
    reset();

    try {
      setActiveStep('analyze');
      const analysis = await analyzePhoto(file);
      setAnalysis(analysis);

      setActiveStep('match');
      const matchResult = await matchCharacters(analysis.sessionId);
      setMatches(matchResult);

      setActiveStep('costume');
      await Promise.all(
        matchResult.matches.slice(0, 5).map(async (match) => {
          const costume = await getCostume(
            analysis.sessionId,
            match.characterName,
            match.franchise,
          );
          setCostume(match.characterName, costume.costumeItems);
        }),
      );

      setActiveStep('preview');
      const topMatch = matchResult.matches[0];
      if (topMatch) {
        const preview = await getPreview(analysis.sessionId, topMatch.characterName);
        setPreview(topMatch.characterName, preview.arPreviewUrl);
      }
      setActiveStep('done');
    } catch (caught) {
      setError(apiErrorMessage(caught));
    } finally {
      setWorking(false);
    }
  }

  const steps: StepKey[] = ['analyze', 'match', 'costume', 'preview'];
  const activeIndex = steps.indexOf(activeStep);

  return (
    <section className="uploadPanel" aria-label="Cosplay selfie upload">
      <div className="brandRow">
        <div className="brandMark" aria-hidden="true">
          <Sparkles size={22} />
        </div>
        <div>
          <h1>CosplayCast</h1>
          <p>Selfie-to-cosplay matching with AR preview and resilient AI failover.</p>
        </div>
      </div>

      <button
        className="dropzone"
        type="button"
        disabled={working}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const file = event.dataTransfer.files[0];
          if (file) void runFlow(file);
        }}
      >
        <ImagePlus size={30} />
        <span>{working ? stepLabels[activeStep] : 'Upload or drag in a selfie'}</span>
        <small>JPEG, PNG, or WebP up to 5 MB</small>
      </button>

      <input
        ref={inputRef}
        className="visuallyHidden"
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void runFlow(file);
        }}
      />

      <div className="actions">
        <button
          className="primaryButton"
          type="button"
          disabled={working}
          onClick={() => inputRef.current?.click()}
        >
          <Camera size={18} />
          Choose Photo
        </button>
        <button className="ghostButton" type="button" disabled={working} onClick={reset}>
          <RotateCcw size={18} />
          Reset
        </button>
      </div>

      <ol className="progressList" aria-live="polite">
        {steps.map((step, index) => (
          <li
            key={step}
            className={
              index < activeIndex || activeStep === 'done'
                ? 'complete'
                : index === activeIndex
                  ? 'active'
                  : ''
            }
          >
            <span />
            {stepLabels[step]}
          </li>
        ))}
      </ol>

      {error ? <p className="errorBanner">{error}</p> : null}
    </section>
  );
}
