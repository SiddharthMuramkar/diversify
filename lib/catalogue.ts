export type LessonStatus = 'Available' | 'In progress';

export type LessonEntry = {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly status: LessonStatus;
  readonly number: number;
  readonly classSlug: string;
  readonly classNumber: number;
  readonly classTitle: string;
};

export type ClassEntry = {
  readonly number: number;
  readonly slug: string;
  readonly title: string;
  readonly lessons: readonly LessonEntry[];
};

export function listClasses(): readonly ClassEntry[] {
  return classes;
}

export function findClass(classSlug: string): ClassEntry | undefined {
  return classes.find(({ slug }) => slug === classSlug);
}

export function findLesson(classSlug: string, lessonSlug: string): LessonEntry | undefined {
  return findClass(classSlug)?.lessons.find(({ slug }) => slug === lessonSlug);
}

export function previousAndNext(lesson: LessonEntry): { previous: LessonEntry | undefined; next: LessonEntry | undefined } {
  const position = positionOf(lesson);
  return { previous: path[position - 1], next: path[position + 1] };
}

export function availableLessonCount(classEntry: ClassEntry): number {
  return classEntry.lessons.filter(({ status }) => status === 'Available').length;
}

export function nearestAvailableLesson(lesson: LessonEntry): LessonEntry | undefined {
  const position = positionOf(lesson);
  for (let distance = 0; distance < path.length; distance += 1) {
    const nearest = [path[position - distance], path[position + distance]].find((candidate) => candidate?.status === 'Available');
    if (nearest) return nearest;
  }
  return undefined;
}

function positionOf(lesson: LessonEntry): number {
  const position = path.findIndex(({ id }) => id === lesson.id);
  if (position < 0) throw new Error(`Lesson "${lesson.id}" is not in the Class catalogue.`);
  return position;
}

type LessonContent = Omit<LessonEntry, 'number' | 'classSlug' | 'classNumber' | 'classTitle'>;
type ClassContent = Omit<ClassEntry, 'number' | 'lessons'> & { readonly lessons: readonly LessonContent[] };

const content: readonly ClassContent[] = [
  {
    slug: 'numbers-and-stats',
    title: 'Numbers and stats',
    lessons: [
      { id: 'percentages', slug: 'percentages', title: 'What does a percentage change really mean?', status: 'In progress' },
      { id: 'compound-growth', slug: 'compound-growth', title: 'How does money grow on itself?', status: 'In progress' },
      { id: 'probability', slug: 'probability', title: 'How do you put a number on chance?', status: 'In progress' },
      { id: 'averages', slug: 'averages', title: 'What does an average hide?', status: 'In progress' },
      { id: 'spread-of-outcomes', slug: 'spread-of-outcomes', title: 'How far from the average can things land?', status: 'In progress' },
      { id: 'correlation', slug: 'correlation', title: 'Do two things move together?', status: 'In progress' },
    ],
  },
  {
    slug: 'basics-of-finance',
    title: 'Basics of finance',
    lessons: [
      { id: 'present-value', slug: 'present-value', title: 'What is future money worth today?', status: 'Available' },
      { id: 'many-payments', slug: 'many-payments', title: 'What is a stream of payments worth today?', status: 'In progress' },
      { id: 'risk-and-return', slug: 'risk-and-return', title: 'Why does risk need a reward?', status: 'In progress' },
      { id: 'bonds', slug: 'bonds', title: 'How does a bond work?', status: 'In progress' },
      { id: 'profit-and-cash', slug: 'profit-and-cash', title: 'Why is profit not the same as cash?', status: 'In progress' },
      { id: 'financial-statements', slug: 'financial-statements', title: 'What do a company’s three statements tell you?', status: 'In progress' },
    ],
  },
  {
    slug: 'corporate-finance-and-valuation',
    title: 'Corporate finance and valuation',
    lessons: [
      { id: 'project-decisions', slug: 'project-decisions', title: 'Is this project worth the money?', status: 'In progress' },
      { id: 'cost-of-capital', slug: 'cost-of-capital', title: 'What does a company’s money cost?', status: 'In progress' },
      { id: 'debt-or-equity', slug: 'debt-or-equity', title: 'Should a company borrow or sell shares?', status: 'In progress' },
      { id: 'returning-cash', slug: 'returning-cash', title: 'What should a company do with spare cash?', status: 'In progress' },
      { id: 'discounted-cash-flow', slug: 'discounted-cash-flow', title: 'What is a whole business worth?', status: 'In progress' },
      { id: 'growth-and-value', slug: 'growth-and-value', title: 'How much is growth worth?', status: 'In progress' },
      { id: 'price-multiples', slug: 'price-multiples', title: 'How do you compare the prices of two companies?', status: 'In progress' },
    ],
  },
  {
    slug: 'diversification',
    title: 'Diversification',
    lessons: [
      { id: 'portfolio-weights', slug: 'portfolio-weights', title: 'What is a portfolio made of?', status: 'In progress' },
      { id: 'volatility', slug: 'volatility', title: 'How bumpy is one investment?', status: 'In progress' },
      { id: 'two-investments', slug: 'two-investments', title: 'Why are two investments calmer than one?', status: 'In progress' },
      { id: 'how-many-investments', slug: 'how-many-investments', title: 'How many investments are enough?', status: 'In progress' },
      { id: 'market-risk', slug: 'market-risk', title: 'Which risk never goes away?', status: 'In progress' },
      { id: 'concentration', slug: 'concentration', title: 'What happens when too much sits in one place?', status: 'In progress' },
      { id: 'building-a-mix', slug: 'building-a-mix', title: 'How do you put a diversified mix together?', status: 'In progress' },
    ],
  },
  {
    slug: 'money-in-the-real-world',
    title: 'Money in the real world',
    lessons: [
      { id: 'basis-points', slug: 'basis-points', title: 'What is a basis point?', status: 'In progress' },
      { id: 'where-money-comes-from', slug: 'where-money-comes-from', title: 'Where does money come from?', status: 'In progress' },
      { id: 'central-banks-and-interest-rates', slug: 'central-banks-and-interest-rates', title: 'Why do central banks move interest rates?', status: 'In progress' },
      { id: 'politics-and-markets', slug: 'politics-and-markets', title: 'How does politics move markets?', status: 'In progress' },
      { id: 'corporate-governance', slug: 'corporate-governance', title: 'Who keeps a company honest?', status: 'In progress' },
      { id: 'reading-financial-news', slug: 'reading-financial-news', title: 'How do you read financial news?', status: 'In progress' },
    ],
  },
];

const classes: readonly ClassEntry[] = content.map((entry, classIndex) => ({
  ...entry,
  number: classIndex + 1,
  lessons: entry.lessons.map((lesson, lessonIndex) => ({
    ...lesson,
    number: lessonIndex + 1,
    classSlug: entry.slug,
    classNumber: classIndex + 1,
    classTitle: entry.title,
  })),
}));

const path: readonly LessonEntry[] = classes.flatMap(({ lessons }) => lessons);
