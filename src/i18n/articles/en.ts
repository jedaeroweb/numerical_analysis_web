import type { Article } from './index.ts'

export const en: Article = {
  breadcrumb: 'You are here',
  home: {
    metaTitle: 'Numerical Analysis Calculator – Solve Equations on a Graph',
    metaDescription:
      'Enter an equation up to degree 4 to find every real solution on a graph. Free numerical analysis tool comparing Newton–Raphson, secant, bisection and false position.',
    usage: {
      title: 'How to enter an equation',
      paragraphs: ['Type the equation the way you would write it. The graph and solutions update as you type, so there is no calculate button.'],
      list: [
        'Write powers as x^4. Decimals and fractions such as 1/2 also work.',
        'Expressions in parentheses, such as (x − 1)²(x + 2) = 0, are expanded for you.',
        'Both sides of the equation can contain terms, as in x³ = 2x + 1. Without an equals sign, = 0 is assumed.',
      ],
    },
  },
  methods: {
    menu: 'Methods',
    title: 'How equations are solved',
    metaTitle: 'Numerical Analysis: Newton, Secant, Bisection and False Position',
    metaDescription:
      'How numerical analysis finds every real solution of an equation, with clear explanations of the Newton–Raphson, secant, bisection and false position methods.',
    intro: {
      title: 'What is numerical analysis?',
      paragraphs: [
        'Numerical analysis is the study of methods that reach a close enough approximation by repeating calculations, instead of rearranging a formula to get an exact answer. It is used to solve equations, and also to compute integrals and differential equations.',
        'For example, √2, a solution of x² = 2, cannot be written out in full as a decimal. Starting from 1, four steps of the Newton–Raphson method give a value that is correct to seven decimal places. This solver works in the same way.',
      ],
    },
    sections: [
      {
        title: 'How every real solution is found',
        paragraphs: [
          'The real solutions of an equation are the x-coordinates where the graph of f(x) meets the x-axis. The solver first finds where the derivative f′(x) is zero, which gives every place where the graph can change direction.',
          'Between two neighbouring points of this kind, the graph only rises or only falls. Each interval therefore holds at most one solution, and checking them all finds every real solution, whatever the starting value.',
        ],
      },
      {
        title: 'The Newton–Raphson method',
        paragraphs: [
          'Draw the tangent to the graph at the current point and take the place where it crosses the x-axis as the next value. Repeat until the value barely changes.',
          'Near a solution that is not repeated, it converges very quickly. If the tangent is almost horizontal it can jump far away, and depending on the starting value it may reach a different solution or none at all. In the numerical analysis calculator, click the graph to change the starting value and see the difference.',
        ],
        formula: 'newton',
      },
      {
        title: 'The secant method',
        paragraphs: [
          'Draw a straight line through two points on the graph and take the place where it crosses the x-axis as the next value. Repeat with the two most recent points.',
          'It replaces the tangent of Newton–Raphson with a line through two points, so no derivative is needed. It usually takes a few more steps than Newton–Raphson and fewer than bisection, but it does not keep the solution inside an interval, so some starting values may not converge.',
        ],
        formula: 'secant',
      },
      {
        title: 'The bisection method',
        paragraphs: [
          'Start with an interval where f(a) and f(b) have opposite signs, then keep halving it. Check the sign at the midpoint and keep the half that contains the solution.',
          'It is slower than Newton–Raphson, but for a continuous function with opposite signs at the ends it always closes in on a solution. It cannot be used where the graph only touches the x-axis without crossing it.',
        ],
        formula: 'bisection',
      },
      {
        title: 'The false position method',
        paragraphs: [
          'Like bisection, it starts with an interval where f(a) and f(b) have opposite signs. Instead of the midpoint, it splits the interval where the straight line between the two end points crosses the x-axis, and keeps the part that contains the solution.',
          'The solution always stays inside the interval, and it is often faster than bisection. If the graph curves strongly to one side, however, one end may barely move and it can become slower than bisection.',
        ],
        formula: 'falsePosition',
      },
    ],
  },
  faq: {
    menu: 'FAQ',
    title: 'Frequently asked questions (FAQ)',
    metaTitle: 'FAQ – Numerical Analysis Calculator',
    metaDescription:
      'Answers about entering equations, double roots and complex solutions, the accuracy of results, and how the four methods differ.',
    all: 'All',
    categories: { input: 'Input', results: 'Solutions and graph', methods: 'Methods' },
    items: [
      {
        id: 'powers',
        category: 'input',
        question: 'How do I enter powers and fractions?',
        answer: 'Type the exponent after ^, as in x^4, or press the x⁴ button. Write fractions as 1/2 and decimals with a period, as in 0.5.',
      },
      {
        id: 'degree',
        category: 'input',
        question: 'Can it solve equations of degree 5 or higher?',
        answer: 'Only equations that simplify to degree 4 or lower can be solved. That includes linear, quadratic and cubic equations.',
      },
      {
        id: 'complex',
        category: 'results',
        question: 'Can it find complex solutions?',
        answer: 'It shows real solutions only. If the graph never meets the x-axis, it tells you that there is no real solution.',
      },
      {
        id: 'double-root',
        category: 'results',
        question: 'What is a double root?',
        answer: 'It is the same solution occurring twice. In (x − 1)² = 0, for example, x = 1 is a double root, and the graph touches the x-axis there and turns back.',
      },
      {
        id: 'accuracy',
        category: 'results',
        question: 'Are the results exact?',
        answer: 'They are numerical approximations shown to six decimal places. For example, √2 appears as 1.414214.',
      },
      {
        id: 'which-method',
        category: 'methods',
        question: 'Which method should I choose?',
        answer: 'The list of real solutions is the same whichever you choose. The method only affects the calculation steps shown. Newton–Raphson and secant usually close in within a few steps, while bisection and false position keep narrowing an interval that contains the solution. The comparison table shows the step counts of all four.',
      },
      {
        id: 'no-convergence',
        category: 'methods',
        question: 'Why does it say the method did not converge?',
        answer: 'Newton–Raphson fails when its tangent becomes horizontal, and the secant method fails when the line through its two points does. Both can also keep jumping back and forth. Try a starting value closer to a solution. If the equation has no real solution, no starting value will converge.',
      },
      {
        id: 'start-value',
        category: 'methods',
        question: 'How do I change the starting value?',
        answer: 'With Newton–Raphson and secant, click the graph or type a number in the starting value box. The secant method has two starting values. With bisection and false position, enter the two ends of the interval, a and b.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    metaTitle: 'Privacy Policy – Numerical Analysis Calculator',
    metaDescription:
      'What information the Numerical Analysis Calculator app and website handle, what is used for advertising, and the choices you have.',
    effective: 'Effective date: December 21, 2026',
    sections: [
      {
        title: 'Summary',
        paragraphs: [
          'This policy covers the Numerical Analysis Calculator app (iOS and Android) and website provided by Jedaeroweb.',
        ],
        list: [
          'There are no accounts, and we do not ask for your name, email address or phone number.',
          'The equations you enter and your settings are stored only on your device.',
          'We use Google advertising services to show ads, and Google processes some information when it does so.',
        ],
      },
      {
        title: 'Information stored on your device',
        paragraphs: [
          'Your list of equations and your choice of language and theme are kept on your device, in app storage or browser storage, so that they are there next time. This information is not sent to us.',
          'You can delete equations from the list. Deleting the app, or clearing the site data in your browser, removes everything that was stored.',
        ],
      },
      {
        title: 'Advertising and information processed by Google',
        paragraphs: [
          'The app shows ads through Google AdMob and the website through Google AdSense. Google and its advertising partners may collect and process the following information to deliver and personalize ads, measure their performance and prevent fraudulent clicks.',
          'This information may be processed on servers outside your country, and Google’s policies determine how long it is kept. We do not use it to identify you.',
        ],
        list: [
          'IP address, and an approximate location estimated from it',
          'Advertising identifiers (where available), cookies and similar technologies',
          'Device, operating system and browser information',
          'Usage such as ad views and clicks, and error and performance data',
        ],
        link: { to: 'google', label: 'How Google uses information from sites or apps that use its services' },
      },
      {
        title: 'Your advertising choices',
        paragraphs: [
          'If you do not want personalized ads, you can limit them in the following ways. The calculator will still work, and you may see ads that are not personalized.',
        ],
        list: [
          'iOS: Settings > Privacy & Security > Tracking',
          'Android: delete your advertising ID in the Ads section of Settings (its location varies by device)',
          'Web: block or delete cookies in your browser settings',
        ],
        link: { to: 'ads', label: 'Google My Ad Center' },
      },
      {
        title: 'Website access logs',
        paragraphs: [
          'When you visit the website, the server may automatically record your IP address, the time of access, the address requested and your browser type. We use these logs only for security and troubleshooting and delete them when they are no longer needed. We do not share them unless the law requires it.',
        ],
      },
      {
        title: 'Children’s privacy',
        paragraphs: [
          'We do not knowingly collect personal information directly from children. Parents or guardians with concerns about a child’s information can reach us using the contact below.',
        ],
      },
      {
        title: 'Your rights and contact',
        paragraphs: [
          'Depending on where you live, you may have the right to access, correct or delete your personal information, or to object to its processing. Because we hold no account information, we may be unable to find records that relate to you. For information processed by Google, you can make a request to Google directly.',
          'Privacy contact: Jedaeroweb. Please get in touch through the website below.',
        ],
        link: { to: 'contact', label: 'Jedaeroweb website' },
      },
      {
        title: 'Changes to this policy',
        paragraphs: [
          'If this policy changes, we will post the new version and its effective date on this page.',
        ],
      },
    ],
  },
}
