import { Stack, router } from 'expo-router';
import React, { useState } from 'react';

import { Btn, Card, Row, Screen, T, Tag } from '@/components/ui';
import { useApp } from '@/features/app-context';
import { goalFocus } from '@/features/goals';
import { SCENARIOS } from '@/data/scenarios';
import type { CorrectionMode } from '@/types';

const LEVELS: { label: string; mode: CorrectionMode }[] = [
  { label: 'Beginner', mode: 'beginner' },
  { label: 'Intermediate', mode: 'friendly' },
  { label: 'Advanced', mode: 'immersion' },
  { label: 'Free (Teacher)', mode: 'teacher' },
];

export default function Scenarios() {
  const { updateSettings, profile } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const focus = goalFocus(profile.goals);
  // Scenarios that match your goals come first (the original order is kept inside each group).
  const list = [...SCENARIOS].sort((a, b) => Number(focus.scenarios.has(b.id)) - Number(focus.scenarios.has(a.id)));
  return (
    <Screen>
      <Stack.Screen options={{ title: 'Scenarios' }} />
      {focus.any && <T dim>Marked “For you” = chosen from your goals. You can change them in Settings.</T>}
      {list.map((s) => (
        <Card key={s.id} onPress={() => setOpen(open === s.id ? null : s.id)}>
          <Row style={{ justifyContent: 'space-between' }}>
            <T v="h2">{`${s.icon}  ${s.title}`}</T>
            <Row style={{ gap: 6, flexWrap: 'nowrap' }}>
              {focus.scenarios.has(s.id) && <Tag label="For you" tone="good" />}
              <Tag label={s.level} tone="accent" />
            </Row>
          </Row>
          <T dim v="small">{s.goal}</T>
          {open === s.id && (
            <Row style={{ marginTop: 6 }}>
              {LEVELS.map((l) => (
                <Btn
                  key={l.label}
                  small
                  kind="ghost"
                  label={l.label}
                  onPress={async () => {
                    await updateSettings({ correctionMode: l.mode });
                    router.push({ pathname: '/speak/conversation', params: { scenario: s.id } });
                  }}
                />
              ))}
            </Row>
          )}
        </Card>
      ))}
    </Screen>
  );
}
