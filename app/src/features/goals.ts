// The goals picked at onboarding ("What do you need English for?") now steer what is proposed:
// which sentences and words come first, and which scenarios are marked "For you".

export const GOALS = ['Work', 'Conversation', 'Travel', 'Living abroad', 'Studies', 'Exams', 'Technology', 'Films and series', 'Confidence', 'General level'];

interface Topics {
  situations: string[]; // sentence `situation`
  categories: string[]; // vocabulary `cat`
  scenarios: string[]; // scenario ids
}

const WORK: Topics = {
  situations: ['work', 'meetings', 'colleagues', 'email', 'presenting', 'negotiating', 'interview', 'phone', 'technical', 'clarification', 'disagreement', 'request'],
  categories: ['work', 'meetings', 'phone-email', 'connectors'],
  scenarios: ['work-test', 'interview', 'meeting', 'disagree', 'phone-support', 'smalltalk-work', 'first-day', 'conference', 'tech-meeting', 'presentation'],
};
const STUDY: Topics = {
  situations: ['learning', 'presenting', 'opinion', 'clarification', 'email'],
  categories: ['connectors', 'advanced', 'phrasal'],
  scenarios: ['presentation', 'conference'],
};
const FILMS: Topics = {
  situations: ['fluency', 'friends', 'feelings', 'smalltalk'],
  categories: ['modern', 'phrasal', 'everyday'],
  scenarios: [],
};

const TOPICS: Record<string, Topics> = {
  Work: WORK,
  Conversation: {
    situations: ['smalltalk', 'friends', 'family', 'opinion', 'feelings', 'questions', 'fluency'],
    categories: ['everyday', 'social', 'family', 'modern', 'connectors'],
    scenarios: ['smalltalk', 'smalltalk-work', 'disagree'],
  },
  Travel: {
    situations: ['travel', 'restaurant', 'transport', 'shopping', 'emergencies', 'doctor'],
    categories: ['travel', 'transport', 'restaurant', 'shopping', 'health', 'emergencies'],
    scenarios: ['airport', 'hotel', 'restaurant', 'doctor', 'pharmacy', 'hotel-problem'],
  },
  'Living abroad': {
    situations: ['shopping', 'bank', 'post', 'transport', 'doctor', 'emergencies', 'phone', 'complaint'],
    categories: ['housing', 'finance', 'health', 'shopping', 'transport', 'emergencies', 'phone-email'],
    scenarios: ['bank', 'rent-flat', 'doctor', 'pharmacy', 'return-item', 'phone-support'],
  },
  Studies: STUDY,
  Exams: STUDY,
  Technology: {
    situations: ['technical', 'work', 'meetings'],
    categories: ['technology', 'engineering'],
    scenarios: ['tech-meeting', 'work-test', 'phone-support'],
  },
  'Films and series': FILMS,
  'Understanding films': FILMS, // label used before 0.5.x
  Confidence: {
    situations: ['fluency', 'smalltalk', 'opinion'],
    categories: [],
    scenarios: ['smalltalk', 'first-day'],
  },
};

export interface GoalFocus {
  situations: Set<string>;
  categories: Set<string>;
  scenarios: Set<string>;
  any: boolean;
}

export function goalFocus(goals: string[] | undefined): GoalFocus {
  const f: GoalFocus = { situations: new Set(), categories: new Set(), scenarios: new Set(), any: false };
  for (const g of goals ?? []) {
    const t = TOPICS[g];
    if (!t) continue;
    t.situations.forEach((x) => f.situations.add(x));
    t.categories.forEach((x) => f.categories.add(x));
    t.scenarios.forEach((x) => f.scenarios.add(x));
    f.any = true;
  }
  return f;
}
