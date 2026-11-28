export const PHONE = '(289) 690-1777';
export const PHONE_HREF = 'tel:+12896901777';
export const EMAIL = 'info@stic.center';

export const NAV = [
  ['Live class', '#classroom'],
  ['About', '#about'],
  ['The method', '#method'],
  ['Programs', '#programs'],
  ['Questions', '#faq'],
  ['Contact', '#contact'],
];

export const BANDS = [
  { range: [0, 0.13], title: 'Say it in English.', es: 'Dilo en inglés.', body: 'English training made for Spanish speakers, from A1 to B1.' },
  { range: [0.16, 0.3], title: 'A coach on your screen, every week.', es: 'Un coach en tu pantalla, cada semana.', body: 'One-on-one Zoom sessions with feedback made for you.' },
  { range: [0.36, 0.62], title: 'Interactive lessons with real people.', es: 'Clases interactivas con personas reales.', body: 'Talk, listen and practise together, online.', narrow: true },
  { range: [0.69, 0.83], low: true, title: 'Raise your hand. Speak up.', es: 'Levanta la mano. Habla.', body: 'A class that cheers you on while you learn.' },
  { range: [0.87, 1], low: true, title: 'Your next chapter speaks English.', es: 'Tu próximo capítulo habla inglés.', cta: true },
];

export const FEATURES = [
  { title: 'Your materials, anywhere', text: 'Full access to our learning platform on your phone, tablet, laptop or PC.', img: 'online-learner.png' },
  { title: 'Personal coaching', text: 'Weekly one-on-one sessions on Zoom to go deeper and get feedback.', img: 'portrait-2.png' },
  { title: 'Skills that build', text: 'Start with greetings and numbers. Move on to daily routines, shopping and work.', img: 'tech-class.webp' },
  { title: 'Learn by doing', text: 'Tests, forums and short projects that show you how far you have come.', img: 'group-study.png' },
  { title: 'Certification', text: 'A digital certificate from CGEDI, with the option to apply for international certification.', img: 'applause.jpg' },
  { title: 'Time that flexes', text: '80 to 120 platform hours over 2 to 3 months, plus weekend coaching.', img: 'study-pair.webp' },
];

const SHOP = 'https://stic.center/product/english-training-program-';
export const PROGRAMS = [
  { level: 'A1', name: 'First words', who: 'Beginner', text: 'Greetings, numbers and introducing yourself without freezing.', months: 3, href: `${SHOP}a1-coaching-installment/` },
  { level: 'A2', name: 'Daily life', who: 'Elementary', text: 'Describe your routine, go shopping and handle everyday talk.', months: 3, href: `${SHOP}a2-coaching-installment/` },
  { level: 'B1', name: 'Real confidence', who: 'Intermediate', text: 'Speak up at work and hold a real conversation.', months: 4, href: `${SHOP}b1-coaching-installment/` },
];

export const LINES = [
  ['Hi, my name is Andrea. Nice to meet you.', 'Hola, me llamo Andrea. Mucho gusto.'],
  ['Could you tell me where the bus stop is?', '¿Me puede decir dónde está la parada del autobús?'],
  ['I usually start work at eight.', 'Normalmente empiezo a trabajar a las ocho.'],
  ['I would love to apply for this job.', 'Me encantaría postularme para este trabajo.'],
];

export const FAQ = [
  ['How long is the course?', 'Plan on 2 to 3 months, with 80 to 120 hours on the platform plus coaching sessions on weekends.'],
  ['How do I access the course materials?', 'Everything is online. Once you enroll you get lessons, resources and community forums right away.'],
  ['What payment options are there?', 'Credit or debit card and PayPal. You can pay in full or in monthly installments.'],
  ['Will I get support during the course?', 'Yes. You have live coaching sessions and a community of learners. Instructors and classmates answer questions and encourage you.'],
  ['Do I get a certificate?', 'When you finish, you receive a digital certificate from the Canadian Global Education and Development Institute (CGEDI).'],
];
