#!/usr/bin/env python3
"""Validate the authored expansion's graph and production claims, not gameplay."""
import json
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "data/original_expansion_v13.json"


def validate():
    data = json.loads(DATA.read_text())
    checks = []

    def require(condition, label):
        if not condition:
            raise AssertionError(label)
        checks.append(label)

    groups = ("fighters", "stages", "enemy_roles", "bosses", "acts", "missions",
              "team_synergies", "bonus_activities", "support_content")
    records = [entry for group in groups for entry in data[group]]
    ids = [entry["id"] for entry in records]
    require(len(ids) == len(set(ids)), "unique identifiers across all content categories")
    require(all(i.startswith("or13_") for i in ids), "original content uses its own namespace")

    counts = data["counts"]
    expected = {"original_fighters": ("fighters", 10), "original_stages": ("stages", 20),
                "original_enemy_roles": ("enemy_roles", 10), "original_boss_encounters": ("bosses", 10),
                "story_acts": ("acts", 5), "story_missions": ("missions", 20),
                "team_synergies": ("team_synergies", 5), "optional_bonus_activities": ("bonus_activities", 5)}
    require(all(counts[k] == len(data[g]) == n for k, (g, n) in expected.items()),
            "published content counts match actual authored records")
    sources = {x["id"] for x in data["sources"]}
    require(all(set(x.get("source_ids", [])) <= sources for x in records), "source references resolve")
    require(all(s["url"].startswith("https://") and s.get("does_not_support") for s in data["sources"]),
            "each source has an address and an explicit evidence boundary")

    fighters = {x["id"]: x for x in data["fighters"]}
    stages = {x["id"]: x for x in data["stages"]}
    enemies = {x["id"]: x for x in data["enemy_roles"]}
    bosses = {x["id"]: x for x in data["bosses"]}
    missions = {x["id"]: x for x in data["missions"]}
    acts = {x["id"]: x for x in data["acts"]}
    require(all(m["stage_id"] in stages and m["act_id"] in acts and
                set(m["enemy_ids"]) <= enemies.keys() and
                (m["boss_id"] is None or m["boss_id"] in bosses) and
                set(m["next_ids"]) <= missions.keys() and
                set(m["unlocks"]) <= fighters.keys() for m in missions.values()),
            "all mission dependencies and outcomes resolve")
    require(Counter(m["stage_id"] for m in missions.values()) == Counter(stages.keys()),
            "each of the twenty stages has exactly one primary mission")
    require(Counter(s for a in acts.values() for s in a["stages"]) == Counter(stages.keys()),
            "acts cover every stage exactly once")
    require(all(m["stage_id"] in acts[m["act_id"]]["stages"] for m in missions.values()),
            "mission and act assignments agree")

    visited, stack = set(), set()

    def traverse(mid):
        if mid in stack:
            raise AssertionError("cyclic primary progression")
        if mid in visited:
            return
        stack.add(mid)
        for nxt in missions[mid]["next_ids"]:
            traverse(nxt)
        stack.remove(mid)
        visited.add(mid)

    traverse(data["missions"][0]["id"])
    require(visited == missions.keys(), "all main missions are reachable without a progression cycle")
    require(sum(not m["next_ids"] for m in missions.values()) == 1, "main progression has one final outcome")
    require(all(b["stage_id"] in stages and len(b["phases"]) == 3 and b["melee_only_route"] and
                all(p["telegraph"] and p["counterplay"] for p in b["phases"]) for b in bosses.values()),
            "boss designs have stages, three telegraphed phases and a proposed melee route")
    require(all(m["boss_id"] is None or bosses[m["boss_id"]]["stage_id"] == m["stage_id"]
                for m in missions.values()), "boss and mission locations agree")
    require(Counter(m["boss_id"] for m in missions.values() if m["boss_id"]) == Counter(bosses.keys()),
            "each boss has one primary encounter")

    starters = [f for f in fighters.values() if f["unlock"]["type"] == "available_at_start"]
    require(len(starters) == 2, "two characters are available before the first unlock")
    rewards = Counter(fid for m in missions.values() for fid in m["unlocks"])
    require(all((f["id"] not in rewards and f["unlock"]["stage_id"] is None)
                if f in starters else (rewards[f["id"]] == 1 and
                any(f["id"] in m["unlocks"] and m["stage_id"] == f["unlock"]["stage_id"] for m in missions.values()))
                for f in fighters.values()), "eight permanent character rewards have one attainable source each")
    require(all(f["narrative"]["rival_id"] in fighters and f["narrative"]["rival_id"] != f["id"]
                for f in fighters.values()), "rivalries resolve without self-rivals")
    require(all(len(t["fighters"]) == len(set(t["fighters"])) == 2 and set(t["fighters"]) <= fighters.keys()
                for t in data["team_synergies"]), "every duo has two distinct existing fighters")
    require(all(a["stage_id"] in stages and a["required_for_main_story"] is False
                for a in data["bonus_activities"]), "bonus activities cannot block the primary route")
    require(all(len(f["moveset"]["normal_designs"]) == 12 and len(f["moveset"]["specials"]) == 4 and
                len(f["moveset"]["throws"]) == 2 and f["moveset"]["finisher"]["trigger"]
                for f in fighters.values()), "authored kits contain the declared move families and finisher conditions")

    plan = data["production_assets"]
    asset_ids, paths = [a["id"] for a in plan], [a["planned_path"] for a in plan]
    require(len(asset_ids) == len(set(asset_ids)) and len(paths) == len(set(paths)),
            "planned asset IDs and destinations are unique")
    owners = {r["id"]: r for r in records}
    require(all(a["owner_id"] in owners and a["id"] in owners[a["owner_id"]].get("planned_asset_ids", [])
                for a in plan), "every production task is linked to its actual owner")
    require(set(asset_ids) == {aid for r in records for aid in r.get("planned_asset_ids", [])},
            "no dangling planned asset references")
    require(all(a["actual_asset_path"] is None and a["status"] == "planned" for a in plan),
            "planned tasks do not masquerade as produced files")
    require(all(p.startswith("assets/original/dernier_signal/") and ".." not in Path(p).parts for p in paths),
            "planned paths stay within the expansion namespace")
    require(counts["planned_static_images"] == sum(p.endswith(".png") for p in paths) and
            counts["planned_audio_files"] == sum(p.endswith(".wav") for p in paths),
            "image and audio task counts are recalculated from the plan")
    require(all(counts[k] == 0 for k in ("actual_images", "actual_audio", "implemented_fighters",
                                        "implemented_missions", "fidelity_certified_assets")),
            "zero-production claims are preserved")
    require(all(not r.get("assets") and r["production"]["visual"] == "missing" and
                r["production"]["implementation"] == "not_implemented" and
                r["production"]["fidelity_1_to_1_certified"] is False
                for r in records if "production" in r),
            "all content keeps a separate design, visual and implementation status")
    hunter = bosses["or13_b_hunters"]
    require({hunter["id"] + suffix for suffix in ("_full_right", "_full_left", "_dal_full_right", "_dal_full_left")}
            <= set(hunter["planned_asset_ids"]), "the two Hunter bodies have separate left and right sprite tasks")

    embedded = ROOT / "prototype/originals_v13/data.js"
    if embedded.exists():
        text = embedded.read_text()
        prefix = "window.HaloOriginalsV13Data = "
        require(text.startswith(prefix) and text.rstrip().endswith(";"), "offline data uses the declared entry point")
        other = json.loads(text[len(prefix):].rstrip().removesuffix(";"))
        require(other == data, "offline browser data equals the authoritative JSON")

    return {"status": "passed", "checks": len(checks), "scope": "design data consistency only",
            "counts": counts, "verified": checks,
            "not_verified": ["visual fidelity", "canonical status", "gameplay implementation", "balance", "browser rendering"]}


if __name__ == "__main__":
    print(json.dumps(validate(), ensure_ascii=False, indent=2))
