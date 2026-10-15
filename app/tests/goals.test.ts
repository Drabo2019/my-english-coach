import { afterEach, describe, expect, it, vi } from 'vitest';

import { goalFocus } from '@/features/goals';
import { pickNew } from '@/features/items';
import { VOCAB } from '@/data/vocabulary';
import { SCENARIOS } from '@/data/scenarios';
import { SENTENCES } from '@/data/sentences';
import { DEFAULT_PROFILE } from '@/services/storage/defaults';

afterEach(() => vi.restoreAllMocks());

describe('goals steer the content', () => {
  it('only references categories, situations and scenarios that exist', () => {
    const cats = new Set(VOCAB.map((v) => v.cat));
    const sits = new Set(SENTENCES.map((s) => s.situation));
    const scen = new Set(SCENARIOS.map((s) => s.id));
    const f = goalFocus(['Work', 'Conversation', 'Travel', 'Living abroad', 'Studies', 'Exams', 'Technology', 'Films and series', 'Confidence']);
    for (const c of f.categories) expect(cats.has(c), `category ${c}`).toBe(true);
    for (const s of f.situations) expect(sits.has(s), `situation ${s}`).toBe(true);
    for (const s of f.scenarios) expect(scen.has(s), `scenario ${s}`).toBe(true);
  });

  it('puts travel material first for a traveller', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5); // no jitter
    const travel = goalFocus(['Travel']);
    const cats = new Map(VOCAB.map((v) => [`vocab:${v.id}`, v.cat]));
    const sits = new Map(SENTENCES.map((s) => [`sent:${s.id}`, s.situation]));
    const picked = pickNew({ ...DEFAULT_PROFILE, goals: ['Travel'] }, new Set(), 12);
    const onTopic = picked.filter((p) => travel.categories.has(cats.get(p.id) ?? '') || travel.situations.has(sits.get(p.id) ?? ''));
    expect(onTopic.length).toBeGreaterThanOrEqual(8);
    const none = pickNew({ ...DEFAULT_PROFILE, goals: [] }, new Set(), 12);
    const baseline = none.filter((p) => travel.categories.has(cats.get(p.id) ?? '') || travel.situations.has(sits.get(p.id) ?? ''));
    expect(onTopic.length).toBeGreaterThan(baseline.length);
  });

  it('does nothing without goals or with "General level"', () => {
    expect(goalFocus([]).any).toBe(false);
    expect(goalFocus(['General level']).any).toBe(false);
  });
});
