import type { CharacterMatch, FaceProfile, FailoverEvent } from '@cosplaycast/shared-types';
import { create } from 'zustand';

type CosplayState = {
  sessionId: string | null;
  photoUrl: string | null;
  faceProfile: FaceProfile | null;
  matches: CharacterMatch[];
  selectedCharacter: string | null;
  llmProvider: string;
  failoverLog: FailoverEvent[];
  arPreviewUrls: Record<string, string>;
  setAnalysis: (payload: { sessionId: string; photoUrl: string; faceProfile: FaceProfile }) => void;
  setMatches: (payload: {
    matches: CharacterMatch[];
    llmProvider: string;
    failoverLog: FailoverEvent[];
  }) => void;
  setSelectedCharacter: (characterName: string) => void;
  setPreview: (characterName: string, url: string) => void;
  setCostume: (characterName: string, costumeItems: CharacterMatch['costumeItems']) => void;
  reset: () => void;
};

export const useCosplayStore = create<CosplayState>((set) => ({
  sessionId: null,
  photoUrl: null,
  faceProfile: null,
  matches: [],
  selectedCharacter: null,
  llmProvider: 'none',
  failoverLog: [],
  arPreviewUrls: {},
  setAnalysis: ({ sessionId, photoUrl, faceProfile }) =>
    set({
      sessionId,
      photoUrl,
      faceProfile,
      matches: [],
      selectedCharacter: null,
      arPreviewUrls: {},
    }),
  setMatches: ({ matches, llmProvider, failoverLog }) =>
    set({
      matches,
      llmProvider,
      failoverLog,
      selectedCharacter: matches[0]?.characterName ?? null,
    }),
  setSelectedCharacter: (selectedCharacter) => set({ selectedCharacter }),
  setPreview: (characterName, url) =>
    set((state) => ({ arPreviewUrls: { ...state.arPreviewUrls, [characterName]: url } })),
  setCostume: (characterName, costumeItems) =>
    set((state) => ({
      matches: state.matches.map((match) =>
        match.characterName === characterName ? { ...match, costumeItems } : match,
      ),
    })),
  reset: () =>
    set({
      sessionId: null,
      photoUrl: null,
      faceProfile: null,
      matches: [],
      selectedCharacter: null,
      llmProvider: 'none',
      failoverLog: [],
      arPreviewUrls: {},
    }),
}));
