/**
 * Count add, remove, and hold events the caller listed.
 * Not a fee score and not an Alcor history parse.
 */

export type Move = "add" | "remove" | "hold";

export type Profile = {
  adds: number;
  removes: number;
  holds: number;
  label: "empty" | "steady" | "churn";
  /** Longest run of consecutive removes (add or hold breaks the run). */
  maxRemoveStreak: number;
  /** adds - removes (holds ignored). */
  netAdds: number;
};

export function profile(moves: readonly Move[]): Profile {
  let adds = 0;
  let removes = 0;
  let holds = 0;
  let maxRemoveStreak = 0;
  let streak = 0;
  for (const move of moves) {
    if (move === "add") {
      adds += 1;
      streak = 0;
    } else if (move === "remove") {
      removes += 1;
      streak += 1;
      if (streak > maxRemoveStreak) maxRemoveStreak = streak;
    } else if (move === "hold") {
      holds += 1;
      streak = 0;
    } else {
      throw new Error("move must be add, remove, or hold");
    }
  }
  const label =
    moves.length === 0 ? "empty" : removes > adds ? "churn" : "steady";
  return {
    adds,
    removes,
    holds,
    label,
    maxRemoveStreak,
    netAdds: adds - removes,
  };
}

/** Safe form for UI string lists. */
export function profileFromStrings(
  raw: readonly string[]
): { ok: false; reason: string } | ({ ok: true } & Profile) {
  const moves: Move[] = [];
  for (const s of raw) {
    if (s !== "add" && s !== "remove" && s !== "hold") {
      return { ok: false, reason: `unknown move: ${s}` };
    }
    moves.push(s);
  }
  return { ok: true, ...profile(moves) };
}

/**
 * Side-by-side of two move lists. netAddsDelta is a.netAdds - b.netAdds.
 * Does not claim either list is a live position.
 */
export function compareProfiles(
  a: readonly Move[],
  b: readonly Move[]
): {
  a: Profile;
  b: Profile;
  netAddsDelta: number;
  aMoreNegative: boolean;
} {
  const pa = profile(a);
  const pb = profile(b);
  const netAddsDelta = pa.netAdds - pb.netAdds;
  return {
    a: pa,
    b: pb,
    netAddsDelta,
    aMoreNegative: netAddsDelta < 0,
  };
}

export const SAMPLE_MOVES: Move[] = ["add", "hold", "remove", "remove"];
