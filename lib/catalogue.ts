// The Class catalogue: the single source for every Class and Lesson.
// To add a Lesson, add one entry to `content` below. Numbers come from position, so nothing else changes.

export type LessonStatus = 'Available' | 'In progress';

export type LessonEntry = {
  /** Permanent identity, used for saved progress. Never changes. */
  readonly id: string;
  /** The Lesson's part of its URL. Stable, so links survive reordering. */
  readonly slug: string;
  readonly title: string;
  readonly status: LessonStatus;
  /** Each goal completes the sentence "You'll be able to…". */
  readonly goals: readonly [string, string, string];
  readonly keyIdeas: readonly [string, ...string[]];
  /** Position within its Class, starting at 1. */
  readonly number: number;
  readonly classSlug: string;
  readonly classNumber: number;
  readonly classTitle: string;
};

export type ClassEntry = {
  /** Position in the catalogue, starting at 1. */
  readonly number: number;
  readonly slug: string;
  readonly title: string;
  /** Two or three sentences on what the Class covers and why it matters. */
  readonly description: string;
  /** Each outcome completes the sentence "You'll be able to…". */
  readonly outcomes: readonly [string, ...string[]];
  readonly lessons: readonly LessonEntry[];
};

/** Every Class in order, each with its number and its numbered Lessons. */
export function listClasses(): readonly ClassEntry[] {
  return classes;
}

export function findClass(classSlug: string): ClassEntry | undefined {
  return classes.find(({ slug }) => slug === classSlug);
}

export function findLesson(classSlug: string, lessonSlug: string): LessonEntry | undefined {
  return findClass(classSlug)?.lessons.find(({ slug }) => slug === lessonSlug);
}

/** The Lessons just before and just after this one on the whole path, crossing Class boundaries. */
export function previousAndNext(lesson: LessonEntry): { previous: LessonEntry | undefined; next: LessonEntry | undefined } {
  const position = positionOf(lesson);
  return { previous: path[position - 1], next: path[position + 1] };
}

/** The first Available Lesson after this one on the path. */
export function nextAvailableLesson(lesson: LessonEntry): LessonEntry | undefined {
  const position = positionOf(lesson);
  return path.slice(position + 1).find(({ status }) => status === 'Available');
}

export function availableLessonCount(classEntry: ClassEntry): number {
  return classEntry.lessons.filter(({ status }) => status === 'Available').length;
}

/** The closest Available Lesson along the path. An Available Lesson is its own nearest; a tie goes to the earlier Lesson. */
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
    description:
      'Finance runs on a handful of number ideas: percentages, growth that feeds on itself, chance, averages, and how things move together. This Class makes each one familiar, using everyday amounts in rupees. Every later Class leans on them.',
    outcomes: [
      'Read a percentage, a growth rate or a chance and say what it means in rupees',
      'Describe a set of results by its typical value and by how widely it spreads',
      'Tell whether two things tend to move together, and how strongly',
    ],
    lessons: [
      {
        id: 'percentages',
        slug: 'percentages',
        title: 'What does a percentage change really mean?',
        status: 'In progress',
        goals: [
          'Turn a percentage change into rupees, and a change in rupees into a percentage',
          'Explain why a 50% fall needs a 100% rise to get back to where it started',
          'Tell a change in percent apart from a change in percentage points',
        ],
        keyIdeas: [
          'A percentage is always a share of something, so the first question to ask is: a percentage of what?',
          'Rises and falls are not mirror images. Losing 50% of ₹1,000 leaves ₹500, and it takes a 100% gain on ₹500 to get back to ₹1,000.',
          'When a rate moves from 6% to 7%, it has risen by one percentage point. That is a rise of about 17% in the rate itself.',
        ],
      },
      {
        id: 'compound-growth',
        slug: 'compound-growth',
        title: 'How does money grow on itself?',
        status: 'In progress',
        goals: [
          'Work out what an amount becomes after several years of growth at a steady yearly rate',
          'Explain why earning growth on past growth beats earning it on the starting amount alone',
          'Estimate how long money takes to double at a given yearly rate',
        ],
        keyIdeas: [
          'Compounding means each year’s growth is added to the pile, so the next year’s growth is worked out on a bigger amount.',
          '₹1,000 growing at 10% a year becomes ₹1,100 after one year and ₹1,210 after two. The second year also earns 10% on the first year’s ₹100.',
          'A quick estimate: divide 72 by the yearly rate in percent to get the years needed to double. At 8% a year, that is about 9 years.',
        ],
      },
      {
        id: 'probability',
        slug: 'probability',
        title: 'How do you put a number on chance?',
        status: 'In progress',
        goals: [
          'Describe how likely something is with a number between 0% and 100%',
          'Work out the chance of two unrelated things both happening',
          'Weigh each possible result by its chance to find the result to expect on average',
        ],
        keyIdeas: [
          'A probability is a number from 0 (it cannot happen) to 1 (it is certain), and the chances of all the possible results add up to 1. A fair coin lands heads with a probability of 0.5, or 50%.',
          'When two things do not affect each other, multiply their chances to find the chance of both. Two heads in a row has a chance of 50% × 50%, which is 25%.',
          'The expected value is the average result you would get if you could repeat the same situation many times. A 50% chance of ₹100 and a 50% chance of nothing has an expected value of ₹50.',
        ],
      },
      {
        id: 'averages',
        slug: 'averages',
        title: 'What does an average hide?',
        status: 'In progress',
        goals: [
          'Work out the mean and the median of a set of numbers, and say when they differ',
          'Spot when one extreme value is pulling an average away from what is typical',
          'Work out a weighted average, where some values count for more than others',
        ],
        keyIdeas: [
          'The mean adds everything up and divides by the count. The median is the middle value when the numbers are lined up in order.',
          'One extreme value drags the mean but barely moves the median. Salaries of ₹20,000, ₹25,000, ₹30,000, ₹35,000 and ₹2,00,000 have a mean of ₹62,000 and a median of ₹30,000.',
          'A weighted average lets bigger pieces count for more. If 75% of your money earns 4% and 25% earns 12%, the whole earns 6%.',
        ],
      },
      {
        id: 'spread-of-outcomes',
        slug: 'spread-of-outcomes',
        title: 'How far from the average can things land?',
        status: 'In progress',
        goals: [
          'Describe a set of results by how widely they are scattered, not only by their average',
          'Read a standard deviation as the typical distance of a result from the average',
          'Explain why rare, extreme results deserve attention even when most results sit near the middle',
        ],
        keyIdeas: [
          'Two sets of results can share an average and feel completely different. Returns of 9%, 10% and 11% average 10%. So do returns of −20%, 10% and 40%.',
          'The standard deviation measures spread: roughly, how far a typical result sits from the average. A bigger number means a bumpier ride.',
          'A distribution is the full picture of which results are possible and how often each one turns up. Often most results crowd near the middle, with a few far out at the edges.',
        ],
      },
      {
        id: 'correlation',
        slug: 'correlation',
        title: 'Do two things move together?',
        status: 'In progress',
        goals: [
          'Read a correlation as a number from −1 to +1 and say what it means',
          'Tell apart things that move together, things that move in opposite directions, and things with no link',
          'Explain why two things moving together does not prove that one causes the other',
        ],
        keyIdeas: [
          'Correlation measures how closely two things move together. +1 means always in step, −1 means always opposite, and 0 means no steady link.',
          'Umbrella sales and raincoat sales rise and fall together. Umbrella sales and sunscreen sales tend to move in opposite directions.',
          'Moving together is not the same as causing. Ice cream sales and sunburn both rise in summer, but neither causes the other. The heat drives both.',
        ],
      },
    ],
  },
  {
    slug: 'basics-of-finance',
    title: 'Basics of finance',
    description:
      'Finance starts with one question: what is money that arrives later worth today? This Class answers it, then adds risk, bonds, and the statements companies use to show where their money went. By the end, the basic language of money will make sense.',
    outcomes: [
      'Work out what a future payment, or a whole series of them, is worth today',
      'Explain why a riskier investment has to offer a higher expected return',
      'Read the main lines of a company’s financial statements and tell profit from cash',
    ],
    lessons: [
      {
        id: 'present-value',
        slug: 'present-value',
        title: 'What is future money worth today?',
        status: 'Available',
        goals: [
          'Work out what a payment due in one year is worth today',
          'Predict how a higher discount rate changes that value today',
          'Explain why the payment itself stays fixed while its value today moves',
        ],
        keyIdeas: [
          'Money today can grow, so a payment that arrives later is worth less than the same amount in hand now.',
          'The discount rate is the yearly growth you could earn elsewhere. To find the value today of a payment due in one year, divide it by 1 plus that rate.',
          'At 10%, ₹110 due in one year is worth ₹100 today. At a higher rate, less money today grows to the same ₹110, so the value today falls.',
        ],
      },
      {
        id: 'many-payments',
        slug: 'many-payments',
        title: 'What is a stream of payments worth today?',
        status: 'In progress',
        goals: [
          'Find the value today of a payment that is several years away',
          'Add up a series of future payments into one value today',
          'Explain why payments further in the future count for less',
        ],
        keyIdeas: [
          'Each extra year of waiting means one more round of discounting. At 10% a year, ₹121 due in two years is worth ₹100 today.',
          'A stream of payments is worth the sum of what each payment is worth today, taken one by one.',
          'The further away a payment is, the less it adds to the total. That is why the timing of money matters as much as the amount.',
        ],
      },
      {
        id: 'risk-and-return',
        slug: 'risk-and-return',
        title: 'Why does risk need a reward?',
        status: 'In progress',
        goals: [
          'Describe risk as the range of results an investment might deliver, good and bad',
          'Explain why people ask for a higher expected return before they accept more risk',
          'Split an expected return into a safe rate plus an extra reward for taking risk',
        ],
        keyIdeas: [
          'Risk means not knowing what you will end up with. The wider the range of possible results, the riskier the investment.',
          'Most people prefer a sure ₹100 to a coin flip between nothing and ₹200, even though both average ₹100. To take the coin flip, they want to be paid extra.',
          'That extra is called a risk premium: the expected return above what a safe investment, such as lending to the government, would pay.',
        ],
      },
      {
        id: 'bonds',
        slug: 'bonds',
        title: 'How does a bond work?',
        status: 'In progress',
        goals: [
          'Describe a bond as a loan that pays interest and then returns the amount lent',
          'Work out a bond’s price from the payments it promises',
          'Explain why bond prices fall when interest rates rise',
        ],
        keyIdeas: [
          'A bond is a loan you can buy and sell. The borrower pays regular interest, called coupons, and repays the amount borrowed, called the face value, on a set date.',
          'A bond’s price is the value today of all the payments it still owes.',
          'Those payments are fixed. When interest rates rise, new bonds pay more, so an older bond is only worth buying at a lower price.',
        ],
      },
      {
        id: 'profit-and-cash',
        slug: 'profit-and-cash',
        title: 'Why is profit not the same as cash?',
        status: 'In progress',
        goals: [
          'Explain how a company can report a profit and still run short of cash',
          'Tell apart money a company has earned from money it has actually received',
          'Describe why buying something long-lived, such as a machine, hits cash at once but profit slowly',
        ],
        keyIdeas: [
          'Profit counts a sale when it is made. Cash counts it when the customer pays. A shop that sells ₹1,00,000 of goods on credit counts the sale today and gets the cash later.',
          'A machine bought for ₹10,00,000 takes that much cash out today, but its cost is spread over the years it is used. Each year’s share is called depreciation.',
          'Businesses fail when they run out of cash, not when they run out of profit. That is why finance follows the cash.',
        ],
      },
      {
        id: 'financial-statements',
        slug: 'financial-statements',
        title: 'What do a company’s three statements tell you?',
        status: 'In progress',
        goals: [
          'Name the three main financial statements and the question each one answers',
          'Read a balance sheet as what a company owns, what it owes, and what is left for its owners',
          'Follow one sale through all three statements',
        ],
        keyIdeas: [
          'The income statement shows what a company earned and spent over a period, and the profit left over.',
          'The balance sheet is a snapshot of one day: what the company owns (assets), what it owes (liabilities), and the remainder that belongs to its owners (equity). Assets always equal liabilities plus equity.',
          'The cash flow statement shows where cash actually came from and where it went: running the business, investing in it, and raising or repaying money.',
        ],
      },
    ],
  },
  {
    slug: 'corporate-finance-and-valuation',
    title: 'Corporate finance and valuation',
    description:
      'Every business keeps making three choices: what to invest in, how to pay for it, and what to do with the cash it earns. This Class works through each choice, then uses them to answer a bigger question: what is the whole business worth? You will build a valuation from cash flows and check it against market prices.',
    outcomes: [
      'Judge whether a project is worth more than it costs',
      'Explain how a company pays for its plans, and what that money costs it',
      'Estimate what a business is worth from the cash it is expected to produce',
    ],
    lessons: [
      {
        id: 'project-decisions',
        slug: 'project-decisions',
        title: 'Is this project worth the money?',
        status: 'In progress',
        goals: [
          'Lay out a project as the cash it needs now and the cash it should bring in later',
          'Work out a project’s net present value: the value today of what comes in, minus what goes out',
          'Explain why a project should go ahead only when that number is above zero',
        ],
        keyIdeas: [
          'A project is a trade: cash out today for cash in later. To compare the two fairly, bring the later cash back to its value today.',
          'Net present value is what is left after subtracting the cost from the value today of the cash a project brings in. Spend ₹100 for cash worth ₹120 today, and the net present value is ₹20.',
          'A positive net present value means the project earns more than the money could earn elsewhere at similar risk.',
        ],
      },
      {
        id: 'cost-of-capital',
        slug: 'cost-of-capital',
        title: 'What does a company’s money cost?',
        status: 'In progress',
        goals: [
          'Explain why money from lenders and money from owners both come at a cost',
          'Blend the cost of each into one rate for the whole company',
          'Use that rate as the bar a new project has to clear',
        ],
        keyIdeas: [
          'Lenders expect interest. Owners expect a return on their shares. Both are the price a company pays for using their money.',
          'The cost of capital is the weighted average of the two. A company funded half by loans at 8% and half by owners who expect 14% has a cost of capital of 11%.',
          'Owners take more risk than lenders because they are paid last, so their money costs more.',
        ],
      },
      {
        id: 'debt-or-equity',
        slug: 'debt-or-equity',
        title: 'Should a company borrow or sell shares?',
        status: 'In progress',
        goals: [
          'Compare raising money by borrowing with raising it by selling a share of the business',
          'Explain how borrowing can lift returns for owners and also deepen their losses',
          'Describe what makes too much debt dangerous',
        ],
        keyIdeas: [
          'Debt is a promise: fixed payments, whatever happens. Equity is a share: owners get what is left, which may be a lot or nothing.',
          'Borrowing magnifies results. Owners put in ₹50, borrow ₹50, and the business grows 20% to ₹120. Leaving interest aside, repaying the ₹50 leaves the owners ₹70, a 40% gain. A 20% fall would leave them ₹30, a 40% loss.',
          'Interest must be paid in bad years too. A company that cannot pay can lose control of the business to its lenders.',
        ],
      },
      {
        id: 'returning-cash',
        slug: 'returning-cash',
        title: 'What should a company do with spare cash?',
        status: 'In progress',
        goals: [
          'List the choices a company has for cash it does not need right now',
          'Explain when keeping cash in the business beats handing it back to owners',
          'Compare a dividend with a share buyback',
        ],
        keyIdeas: [
          'Cash a company earns belongs to its owners. The company can reinvest it, hold it, or hand it back.',
          'Reinvesting makes sense only when the company can earn more on the cash than its owners could elsewhere at similar risk.',
          'A dividend pays cash to every shareholder. A buyback uses cash to purchase the company’s own shares, so the owners who stay each hold a larger slice.',
        ],
      },
      {
        id: 'discounted-cash-flow',
        slug: 'discounted-cash-flow',
        title: 'What is a whole business worth?',
        status: 'In progress',
        goals: [
          'Describe the value of a business as the value today of all the cash it will produce',
          'Build a simple valuation from forecast cash flows and a discount rate',
          'Explain why two careful people can value the same business differently',
        ],
        keyIdeas: [
          'A business is worth the cash it can hand to its owners over its life, with each future amount brought back to its value today.',
          'This approach is called discounted cash flow. It needs three inputs: how much cash, when it arrives, and how risky it is.',
          'Every input is a forecast, so a valuation is an estimate with a range around it, never a single certain number.',
        ],
      },
      {
        id: 'growth-and-value',
        slug: 'growth-and-value',
        title: 'How much is growth worth?',
        status: 'In progress',
        goals: [
          'Show how a faster growth rate changes what a business is worth',
          'Explain why growth adds value only when it earns more than it costs',
          'Describe why much of a growing company’s value comes from years far in the future',
        ],
        keyIdeas: [
          'Growth is not free. To grow, a company must put cash back into the business instead of paying it out.',
          'Growth adds value only when the reinvested cash earns more than the cost of capital, the return that lenders and owners expect. Growth that earns less leaves owners poorer, however fast sales rise.',
          'No company grows quickly forever. A valuation has to say when fast growth fades and what steady pace follows.',
        ],
      },
      {
        id: 'price-multiples',
        slug: 'price-multiples',
        title: 'How do you compare the prices of two companies?',
        status: 'In progress',
        goals: [
          'Read a price-to-earnings ratio as the price paid for each rupee of yearly profit',
          'Compare two companies fairly by scaling their prices to something they share',
          'Explain why a low ratio can signal a bargain or a problem',
        ],
        keyIdeas: [
          'A share price alone says nothing. A ₹2,000 share is not more expensive than a ₹200 share until you know what each one buys.',
          'A multiple divides price by a measure of the business, such as profit. A share at ₹200 in a company earning ₹10 a share each year trades at 20 times earnings.',
          'Multiples differ for a reason. Faster growth, lower risk and better use of cash all justify a higher multiple, so a low one can mean a bargain or a business in trouble.',
        ],
      },
    ],
  },
  {
    slug: 'diversification',
    title: 'Diversification',
    description:
      'Diversification means spreading money across investments that do not all rise and fall together. This Class shows, with numbers you can move yourself, why a mix can be steadier than any one of its parts. It is where the whole path has been heading.',
    outcomes: [
      'Work out the return and the risk of a mix of investments',
      'Explain why spreading money across investments that move differently lowers risk',
      'Spot hidden concentration, where too much depends on one company, industry or country',
    ],
    lessons: [
      {
        id: 'portfolio-weights',
        slug: 'portfolio-weights',
        title: 'What is a portfolio made of?',
        status: 'In progress',
        goals: [
          'Describe a portfolio by the share of money held in each investment',
          'Work out a portfolio’s return from the returns of its parts',
          'Explain how those shares drift as prices move, even when you do nothing',
        ],
        keyIdeas: [
          'A portfolio is everything you have invested, taken together. Each investment’s weight is its share of the total, and the weights add up to 100%.',
          'A portfolio’s return is the weighted average of its parts. With 60% in an investment that gains 10% and 40% in one that gains 5%, the portfolio gains 8%.',
          'Weights drift. When one investment rises faster than the rest, it becomes a bigger share of the portfolio.',
        ],
      },
      {
        id: 'volatility',
        slug: 'volatility',
        title: 'How bumpy is one investment?',
        status: 'In progress',
        goals: [
          'Describe an investment’s risk by how much its returns swing from year to year',
          'Read volatility as the standard deviation of returns',
          'Compare two investments by their swings as well as their average returns',
        ],
        keyIdeas: [
          'Volatility is the name for how widely an investment’s returns swing around their average. It is measured with the standard deviation.',
          'An investment that averages 10% a year with a volatility of 20% will often land anywhere between a 10% loss and a 30% gain, and sometimes well outside that range.',
          'A higher average return usually comes with bigger swings. Looking at the return alone tells half the story.',
        ],
      },
      {
        id: 'two-investments',
        slug: 'two-investments',
        title: 'Why are two investments calmer than one?',
        status: 'In progress',
        goals: [
          'Work out the risk of a portfolio that holds two investments',
          'Explain why that risk is usually lower than the average risk of the two',
          'Show how a lower correlation between the two makes the mix steadier',
        ],
        keyIdeas: [
          'When two investments do not move in step, one often holds up while the other falls. Their swings partly cancel out.',
          'Returns average, but risk does not. The return of a mix is the weighted average of its parts. Its risk is lower than the weighted average unless the two move perfectly together.',
          'Correlation sets the size of the benefit. Split money equally between two investments that each have a volatility of 20%. At a correlation of +1 the mix has a volatility of 20%, at 0 about 14%, and at −1 it falls to zero.',
        ],
      },
      {
        id: 'how-many-investments',
        slug: 'how-many-investments',
        title: 'How many investments are enough?',
        status: 'In progress',
        goals: [
          'Show how risk falls as more investments are added to a portfolio',
          'Explain why each new investment helps less than the one before',
          'Describe why holding many similar investments is not the same as being diversified',
        ],
        keyIdeas: [
          'The first few additions do most of the work. Going from one investment to ten removes far more risk than going from ten to a hundred.',
          'Number alone is not enough. Ten companies in the same industry tend to fall together, so they behave more like one investment than ten.',
          'Past a certain point, extra investments barely lower risk. What remains is the risk shared by the whole market.',
        ],
      },
      {
        id: 'market-risk',
        slug: 'market-risk',
        title: 'Which risk never goes away?',
        status: 'In progress',
        goals: [
          'Tell apart risk that belongs to one company from risk that hits the whole market',
          'Explain why diversification removes the first kind but not the second',
          'Describe why investors are rewarded only for the risk they cannot spread away',
        ],
        keyIdeas: [
          'Some risks belong to one company: a failed product, a factory fire, a lawsuit. Across many companies these surprises tend to cancel out.',
          'Other risks hit nearly everything at once: a shrinking economy, a jump in interest rates, a crisis. No amount of spreading within the market removes them.',
          'Because the risk of a single company can be spread away almost for free, the market pays no extra return for carrying it. The reward comes from bearing the risk everyone shares.',
        ],
      },
      {
        id: 'concentration',
        slug: 'concentration',
        title: 'What happens when too much sits in one place?',
        status: 'In progress',
        goals: [
          'Measure how much of a portfolio depends on its largest holdings',
          'Spot concentration that hides behind many names, such as one industry or one country',
          'Explain how a single large holding can decide the result of a whole portfolio',
        ],
        keyIdeas: [
          'Concentration means a large share of your money depends on one thing going right.',
          'If one share is 50% of a portfolio and its price halves, the whole portfolio drops 25%, however well the other half is spread.',
          'Concentration is easy to miss. Shares in your employer, a home in the same city and a job in the same industry can all depend on the same thing.',
        ],
      },
      {
        id: 'building-a-mix',
        slug: 'building-a-mix',
        title: 'How do you put a diversified mix together?',
        status: 'In progress',
        goals: [
          'Describe the main kinds of investment and how differently they tend to behave',
          'Explain how the split between them sets most of a portfolio’s risk',
          'Describe what rebalancing is and why it keeps a portfolio’s risk steady',
        ],
        keyIdeas: [
          'Shares, bonds, gold and cash respond differently to the same events. Mixing them spreads risk further than mixing many shares can.',
          'How money is split between these kinds of investment shapes a portfolio’s swings more than the choice of any single share.',
          'Rebalancing means moving money back to the split you chose after prices have shifted it, so the portfolio does not quietly grow riskier than you meant it to be.',
        ],
      },
    ],
  },
  {
    slug: 'money-in-the-real-world',
    title: 'Money in the real world',
    description:
      'Finance does not stay on paper. This Class connects what you have learned to the world outside: how small changes in rates are counted, where money comes from, who sets interest rates, how politics reaches markets, and how companies are kept in check. It ends with reading financial news without getting lost.',
    outcomes: [
      'Follow a news story about interest rates, inflation or policy and say what it means for money',
      'Explain where money comes from and how a central bank influences it',
      'Describe how shareholders, boards and managers share control of a company',
    ],
    lessons: [
      {
        id: 'basis-points',
        slug: 'basis-points',
        title: 'What is a basis point?',
        status: 'In progress',
        goals: [
          'Convert between basis points and percent in either direction',
          'Explain why people in finance talk about small rate changes in basis points',
          'Work out what a change of a few basis points does to a loan or a return in rupees',
        ],
        keyIdeas: [
          'A basis point is one hundredth of one percent. So 100 basis points make 1%, and 25 basis points are 0.25%.',
          'Basis points remove a confusion. “Rates rose 1%” could mean from 8% to 9%, or from 8% to 8.08%. “Rates rose 100 basis points” can only mean from 8% to 9%.',
          'Small numbers matter on large amounts. On a ₹50,00,000 loan, 25 basis points is ₹12,500 of interest a year.',
        ],
      },
      {
        id: 'where-money-comes-from',
        slug: 'where-money-comes-from',
        title: 'Where does money come from?',
        status: 'In progress',
        goals: [
          'Explain how banks create new money when they make loans',
          'Describe what a central bank does that an ordinary bank cannot',
          'Link the amount of money in an economy to rising prices',
        ],
        keyIdeas: [
          'Most money is not notes and coins. It is numbers in bank accounts.',
          'When a bank makes a loan, it adds the amount to the borrower’s account. That deposit is new money that did not exist before.',
          'Inflation is a general rise in prices, which means each rupee buys less. It tends to follow when money grows faster than the goods and services there are to buy.',
        ],
      },
      {
        id: 'central-banks-and-interest-rates',
        slug: 'central-banks-and-interest-rates',
        title: 'Why do central banks move interest rates?',
        status: 'In progress',
        goals: [
          'Describe what a central bank’s policy rate is and who it reaches first',
          'Trace how a rate change reaches loans, savings and prices',
          'Explain why central banks raise rates to slow inflation and cut them to support growth',
        ],
        keyIdeas: [
          'A central bank, such as the Reserve Bank of India, sets the rate at which banks borrow from it. That rate ripples out to home loans, business loans and savings.',
          'Higher rates make borrowing dearer and saving more rewarding, so people and companies spend less and prices rise more slowly. Lower rates do the opposite.',
          'Rate changes also move markets. When rates rise, future payments are discounted more heavily, so the value today of bonds and shares tends to fall.',
        ],
      },
      {
        id: 'politics-and-markets',
        slug: 'politics-and-markets',
        title: 'How does politics move markets?',
        status: 'In progress',
        goals: [
          'Name the main ways government decisions reach companies and investors',
          'Explain why markets often move on what is expected, before anything has happened',
          'Tell a short-lived reaction to a headline apart from a lasting change in value',
        ],
        keyIdeas: [
          'Governments set taxes, spending, trade rules and regulation. Each one changes how much cash companies can earn, or how risky that cash is.',
          'Prices move on surprises. If everyone expects a policy, it is already in the price, and the market moves only when the outcome differs from what was expected.',
          'Uncertainty has a cost of its own. When rules might change, investors ask for a higher return to wait and see, which lowers prices today.',
        ],
      },
      {
        id: 'corporate-governance',
        slug: 'corporate-governance',
        title: 'Who keeps a company honest?',
        status: 'In progress',
        goals: [
          'Describe who owns a company, who runs it, and who watches over those who run it',
          'Explain why managers and owners can want different things',
          'Name the checks that protect smaller shareholders',
        ],
        keyIdeas: [
          'Shareholders own a company but do not run it day to day. They elect a board of directors, and the board appoints and oversees the managers.',
          'Managers decide how other people’s money is used. What suits them, such as a bigger company or higher pay, is not always what makes the business worth more to its owners.',
          'Good governance lines the two up: independent directors, honest accounts checked by outside auditors, and voting rights that let owners be heard.',
        ],
      },
      {
        id: 'reading-financial-news',
        slug: 'reading-financial-news',
        title: 'How do you read financial news?',
        status: 'In progress',
        goals: [
          'Separate what happened from someone’s opinion about what happens next',
          'Put a headline number in context by asking: compared with what, and over how long?',
          'Connect a story about rates, profits or policy to the ideas from earlier Classes',
        ],
        keyIdeas: [
          'A number means little without a comparison. A market index tracks a basket of shares in one number. “The index fell 500 points” sounds dramatic until you learn it started at 80,000, which makes it a fall of about 0.6%.',
          'News explains yesterday. Prices already reflect what is widely known, so a story that everyone has read rarely tells you what happens next.',
          'Most headlines come back to a few questions from earlier Classes: did the expected cash change, did the risk change, or did interest rates change?',
        ],
      },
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
