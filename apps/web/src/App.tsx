import { ChaosPanel } from './components/demo/ChaosPanel';
import { PreviewPanel } from './components/ar/PreviewPanel';
import { CostumePanel } from './components/results/CostumePanel';
import { ResultsPanel } from './components/results/ResultsPanel';
import { UploadPanel } from './components/upload/UploadPanel';
import { useCosplayStore } from './store/useCosplayStore';
import './styles.css';

export function App() {
  const matches = useCosplayStore((state) => state.matches);
  const demoMode = new URLSearchParams(window.location.search).get('demo') === 'true';

  return (
    <main className="appShell">
      <UploadPanel />

      <div className="workspace">
        <ResultsPanel />
        {matches.length > 0 ? (
          <div className="sideRail">
            <PreviewPanel />
            <CostumePanel />
            {demoMode ? <ChaosPanel /> : null}
          </div>
        ) : demoMode ? (
          <ChaosPanel />
        ) : null}
      </div>
    </main>
  );
}
