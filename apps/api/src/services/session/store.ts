import type {
  CharacterMatch,
  FaceProfile,
  FailoverEvent,
  Session,
} from '@cosplaycast/shared-types';
import { randomUUID } from 'node:crypto';
import { config } from '../../config';
import { ApiError } from '../../models/ApiError';

const sessions = new Map<string, Session>();

function nowIso(): string {
  return new Date().toISOString();
}

function expiryIso(): string {
  return new Date(Date.now() + config.SESSION_TTL_SECONDS * 1000).toISOString();
}

export function createSession(photoUrl: string, faceProfile: FaceProfile): Session {
  const session: Session = {
    sessionId: randomUUID(),
    photoUrl,
    faceProfile,
    matches: [],
    arPreviewUrls: {},
    llmProvider: 'none',
    failoverLog: [],
    createdAt: nowIso(),
    expiresAt: expiryIso(),
  };
  sessions.set(session.sessionId, session);
  return session;
}

export function getSession(sessionId: string): Session {
  const session = sessions.get(sessionId);
  if (!session) {
    throw new ApiError(404, 'SESSION_NOT_FOUND', 'That session could not be found or has expired.');
  }
  if (Date.parse(session.expiresAt) < Date.now()) {
    sessions.delete(sessionId);
    throw new ApiError(
      404,
      'SESSION_EXPIRED',
      'That session has expired. Upload a new photo to continue.',
    );
  }
  return session;
}

export function updateSession(
  sessionId: string,
  patch: Partial<Pick<Session, 'matches' | 'llmProvider' | 'arPreviewUrls' | 'failoverLog'>>,
): Session {
  const session = getSession(sessionId);
  const next = { ...session, ...patch };
  sessions.set(sessionId, next);
  return next;
}

export function addFailoverEvents(sessionId: string, events: FailoverEvent[]): Session {
  const session = getSession(sessionId);
  return updateSession(sessionId, { failoverLog: [...session.failoverLog, ...events] });
}

export function attachCostumes(
  sessionId: string,
  characterName: string,
  costumeItems: CharacterMatch['costumeItems'],
): Session {
  const session = getSession(sessionId);
  const matches = session.matches.map((match) =>
    match.characterName === characterName ? { ...match, costumeItems } : match,
  );
  return updateSession(sessionId, { matches });
}

export function cleanupExpiredSessions(): number {
  let removed = 0;
  for (const [sessionId, session] of sessions) {
    if (Date.parse(session.expiresAt) < Date.now()) {
      sessions.delete(sessionId);
      removed += 1;
    }
  }
  return removed;
}
