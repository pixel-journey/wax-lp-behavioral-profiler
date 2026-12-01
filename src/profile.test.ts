import { describe, expect, it } from "vitest";
import { SAMPLE_MOVES, compareProfiles, profile, profileFromStrings } from "./profile";

describe("lp moves", () => {
  it("labels churn when removes outnumber adds", () => {
    expect(profile(SAMPLE_MOVES)).toEqual({
      adds: 1,
      removes: 2,
      holds: 1,
      label: "churn",
      maxRemoveStreak: 2,
      netAdds: -1,
    });
    expect(profile(["add", "add", "remove"]).label).toBe("steady");
    expect(profile(["add", "remove"]).label).toBe("steady");
    expect(profile([]).label).toBe("empty");
  });

  it("counts holds without changing the label rule", () => {
    expect(profile(["hold", "hold"]).label).toBe("steady");
    expect(profile(["hold", "hold"]).holds).toBe(2);
  });

  it("tracks max consecutive removes; hold breaks the run", () => {
    expect(profile(["remove", "hold", "remove"]).maxRemoveStreak).toBe(1);
    expect(profile(["remove", "remove", "add", "remove"]).maxRemoveStreak).toBe(2);
  });

  it("refuses an unknown move string", () => {
    expect(() => profile(["add", "swap" as never])).toThrow(/add, remove, or hold/);
    expect(profileFromStrings(["add", "swap"]).ok).toBe(false);
  });

  it("compareProfiles ranks sample more negative than an equal pair", () => {
    const row = compareProfiles(SAMPLE_MOVES, ["add", "remove"]);
    expect(row.a.label).toBe("churn");
    expect(row.b.label).toBe("steady");
    expect(row.netAddsDelta).toBe(-1);
    expect(row.aMoreNegative).toBe(true);
  });
});
