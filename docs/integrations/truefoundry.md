# TrueFoundry Integration

The resilience layer is implemented in `apps/api/src/services/truefoundry`.

Current MVP behavior:

- Provider order is configured from environment variables.
- The demo panel can enable and disable providers through `/demo/providers`.
- Disabled providers produce `FailoverEvent` records.
- The UI shows the active provider and failover log in `?demo=true` mode.

Production wiring should keep the `matchCharacters` and `generateCostume` functions as the stable API boundary, replacing the mock data generation with AI Gateway requests.
