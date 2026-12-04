// How a Lesson works, in the words every page uses. The landing page and the
// About page both explain it, and the Lesson workspace names the same steps
// above the Tutor, so the words live here once. This file imports nothing, so
// any page or client component can use it.

// The two parts of a Lesson, in the order they sit on a wide screen.
export const lessonGuideParts = [
  {
    title: 'The Tutor explains',
    text: 'The Tutor is the written guide. It takes the idea in short steps, points at what is on the screen and answers the questions you ask about the Lesson.',
  },
  {
    title: 'You move the Widgets',
    text: 'A Widget is a small working model of one idea. Raise an interest rate or stretch the years, and one key number answers at once, worked out from the inputs you can see.',
  },
] as const;

// The four steps a learner sees named across the top of a Lesson, in order.
// `id` is the step's name in the Lesson's saved progress (`lib/lesson.ts`).
export const lessonGuideSteps = [
  { id: 'objective', name: 'Goal', text: 'The Lesson says what you will be able to do by the end.' },
  { id: 'worked-example', name: 'Example', text: 'The Tutor works one case through, one number at a time.' },
  { id: 'experiment', name: 'Experiment', text: 'You change the inputs and watch what the idea does.' },
  { id: 'checkpoint', name: 'Checkpoint', text: 'A fresh case, answered by you, shows the idea has landed.' },
] as const;

// "Goal, Example, Experiment and Checkpoint": the steps named in a sentence.
export function lessonGuideStepNames() {
  return new Intl.ListFormat('en-GB', { type: 'conjunction' }).format(lessonGuideSteps.map(({ name }) => name));
}
