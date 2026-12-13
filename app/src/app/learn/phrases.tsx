import { Stack } from 'expo-router';
import React, { useState } from 'react';

import { Card, Chip, Input, Row, Screen, Speak, T } from '@/components/ui';
import { EXPRESSIONS, EXPR_CATS, type ExprCat } from '@/data/expressions';

const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

// Read-and-listen only: for moments when you cannot do exercises.
export default function Phrases() {
  const [cat, setCat] = useState<ExprCat>('survival');
  const [q, setQ] = useState('');
  const t = fold(q.trim());
  const list = t ? EXPRESSIONS.filter((x) => fold(`${x.en} ${x.fr}`).includes(t)) : EXPRESSIONS.filter((x) => x.cat === cat);

  return (
    <Screen>
      <Stack.Screen options={{ title: 'Phrase Library' }} />
      <T dim>{`${EXPRESSIONS.length} expressions and sentences to read and listen to. No exercise needed.`}</T>
      <Input value={q} onChangeText={setQ} placeholder="Search English or French…" autoCapitalize="none" autoCorrect={false} />
      {!t && (
        <Row>
          {EXPR_CATS.map((c) => (
            <Chip key={c.id} label={`${c.label} · ${EXPRESSIONS.filter((x) => x.cat === c.id).length}`} active={c.id === cat} onPress={() => setCat(c.id)} />
          ))}
        </Row>
      )}
      {t && <T v="small" dim>{`${list.length} result${list.length === 1 ? '' : 's'}`}</T>}
      {list.map((x) => (
        <Card key={`${x.cat}|${x.en}`}>
          <T style={{ fontWeight: '600' }}>{x.en}</T>
          <T dim>{x.fr}</T>
          {x.ex ? <T v="small" dim>{`e.g. ${x.ex}`}</T> : null}
          {x.note ? <T v="small" dim>{x.note}</T> : null}
          <Speak text={x.ex && x.cat !== 'long' ? x.ex : x.en} />
        </Card>
      ))}
    </Screen>
  );
}
