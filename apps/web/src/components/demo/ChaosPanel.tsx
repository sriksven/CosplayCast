import { Activity, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { listProviders, resetProviders, setProvider } from '../../api/cosplaycast.api';
import { useCosplayStore } from '../../store/useCosplayStore';
import type { Provider } from '../../types/domain';

export function ChaosPanel() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const { llmProvider, failoverLog } = useCosplayStore();

  useEffect(() => {
    void listProviders().then(setProviders);
  }, []);

  return (
    <section className="chaosPanel" aria-label="TrueFoundry chaos panel">
      <header>
        <div>
          <h2>Resilience Demo</h2>
          <p>Current provider: {llmProvider}</p>
        </div>
        <button
          className="iconButton"
          type="button"
          onClick={() => void resetProviders().then(setProviders)}
          aria-label="Reset providers"
        >
          <RotateCcw size={18} />
        </button>
      </header>

      <div className="providerToggles">
        {providers.map((provider) => (
          <label key={provider.id}>
            <input
              type="checkbox"
              checked={provider.enabled}
              onChange={(event) =>
                void setProvider(provider.id, event.target.checked).then(setProviders)
              }
            />
            {provider.id}
          </label>
        ))}
      </div>

      <div className="failoverLog">
        {failoverLog.length === 0 ? (
          <p>No failovers recorded.</p>
        ) : (
          failoverLog.map((event) => (
            <div key={`${event.timestamp}-${event.attemptedProvider}`}>
              <Activity size={16} />
              <span>
                {event.attemptedProvider} → {event.fallbackProvider}
              </span>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
