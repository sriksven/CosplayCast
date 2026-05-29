# Perfect Corp Integration

The API boundary is implemented in `apps/api/src/services/perfectcorp`.

Current MVP behavior:

- `face-analysis.ts` returns a deterministic mock `FaceProfile` based on the uploaded image hash.
- `ar-overlay.ts` returns a generated placeholder preview URL.
- Setting `PERFECT_CORP_MODE=live` returns a `501` until the approved endpoint contract is wired in.

Production wiring should keep the same public functions:

- `analyzeFace(buffer)`
- `createArPreview(photoUrl, characterName)`

That keeps controllers and frontend behavior stable while replacing the provider internals.
