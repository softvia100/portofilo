/**
 * hero.js — Signature Element Animation, Scroll Reveal, & Language Toggle
 */

(function () {
  'use strict';

  // ── Tokens from DESIGN.md ──
  const DURATION_HERO = 900; // ms
  const TYPING_CHAR_DELAY = 35; // ms per character

  // ── Content from CONTENT.md ──
  const CONTENT = {
    en: {
      lang: 'en',
      dir: 'ltr',
      
      // Hero
      eyebrowRole: 'Front-end Engineer',
      eyebrowLocation: 'Cairo, Egypt',
      headline: 'I build interfaces people trust the first time they see them.',
      subhead: 'I\'m Abdelrahman Ahmed, a 15-year-old developer from Cairo, Egypt. With 8 years of self-taught experience, I build full-stack web and native iOS/Android apps, but my true obsession lies in crafting pixel-perfect front-end interfaces.',
      ctaPrimary: 'View My Work',
      ctaSecondary: 'Download R\u00e9sum\u00e9',
      navLinks: ['About', 'Skills', 'Work', 'Journey', 'Contact'],
      navCta: "Let\u2019s Talk",
      codeLine: 'const ui = await buildInterface({ trust: true });',
      
      // About
      aboutTitle: 'How I Work',
      aboutBody: "I started writing code when I was just 7 years old, teaching myself by taking things apart and rebuilding them until they worked properly. Eight years later, that habit hasn't changed \u2014 I still care more about the pixel that's one degree off than almost anything else in a build. While I have 8 years of full-stack experience and build native iOS and Android apps, the front-end is where I go deepest. One standard ties it all together: if it doesn't feel right, it isn't done yet.",
      pillar1Title: 'Performance',
      pillar1Desc: 'Every interaction is a promise. Load times stay honest and animations stay smooth, even under real-world conditions.',
      pillar2Title: 'Accessibility',
      pillar2Desc: "Good design works for everyone, not just the happy path. Keyboard, screen reader, and RTL support aren't optional.",
      pillar3Title: 'Design Systems',
      pillar3Desc: "Consistency isn't a nice-to-have. It's what lets a product scale without falling apart.",
      pillar4Title: 'Motion & Detail',
      pillar4Desc: 'The gap between good and impeccable is usually 200 milliseconds and a lot of attention.',
      
      // Skills
      skillsTitle: 'What I Work With',
      skillsFrontend: 'Front-end',
      skillsBackend: 'Back-end',
      skillsMobile: 'Mobile',
      skillsTooling: 'Tooling',
      
      // Work
      workTitle: 'Selected Work',
      workIntro: 'A mix of web products and mobile apps.',
      project1Title: 'Canon Concept',
      project1Problem: 'High-fidelity landing page concept for Canon.',
      project1Role: 'Role: Front-end Engineer',
      project1Outcome: 'Developed a premium, animated landing page demonstrating advanced UI/UX capabilities.',
      project1Link2: 'Live Demo',
      project2Title: 'Palette SaaS',
      project2Problem: 'A free, full-stack tool that generates complete brand kits from URLs, images, or text.',
      project2Role: 'Role: Full-stack Developer',
      project2Outcome: 'Integrated Supabase Auth, NVIDIA NIM (deepseek-ai) for instant JSON generation, and a live preview engine.',
      project2Link1: 'Live Demo',
      
      // Journey
      journeyTitle: 'The Journey',
      journey1: 'First lines of code \u2014 exploring HTML/CSS out of curiosity.',
      journey2: 'First real project shipped \u2014 a small, functioning web app.',
      journey3: 'Went deep on JavaScript and React \u2014 started building production-quality UI.',
      journey4: 'Expanded into full-stack \u2014 APIs, databases, deployment.',
      journey5: 'Added native mobile \u2014 shipped a first iOS/Android build.',
      journey6: 'Today \u2014 front-end specialist, taking on enterprise-grade work.',
      
      // Contact
      contactTitle: "Let's Build Something Impeccable",
      contactBody: "Have a project, a role, or just a good problem worth solving? I'd like to hear about it. Reach out directly at +201025873990.",
      contactWhatsapp: 'Chat on WhatsApp',
      contactEmail: 'Send an Email',
      labelName: 'Name',
      labelEmail: 'Email',
      labelMessage: 'Message',
      contactSubmit: 'Send Message'
    },
    ar: {
      lang: 'ar',
      dir: 'rtl',
      
      // Hero
      eyebrowRole: '\u0645\u0647\u0646\u062f\u0633 \u0648\u0627\u062c\u0647\u0627\u062a \u0623\u0645\u0627\u0645\u064a\u0629',
      eyebrowLocation: '\u0627\u0644\u0642\u0627\u0647\u0631\u0629\u060c \u0645\u0635\u0631',
      headline: '\u0623\u0635\u0645\u0645 \u0648\u0627\u062c\u0647\u0627\u062a \u064a\u062b\u0642 \u0628\u0647\u0627 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645 \u0645\u0646 \u0623\u0648\u0644 \u0646\u0638\u0631\u0629.',
      subhead: '\u0623\u0646\u0627 \u0639\u0628\u062f\u0627\u0644\u0631\u062d\u0645\u0646 \u0623\u062d\u0645\u062f\u060c \u0645\u0637\u0648\u0631 \u0628\u0631\u0645\u062c\u064a\u0627\u062a \u0639\u0645\u0631\u064a 15 \u0639\u0627\u0645\u0627\u064b \u0645\u0646 \u0627\u0644\u0642\u0627\u0647\u0631\u0629\u060c \u0645\u0635\u0631. \u0628\u062e\u0628\u0631\u0629 8 \u0633\u0646\u0648\u0627\u062a \u0645\u0646 \u0627\u0644\u062a\u0639\u0644\u0645 \u0627\u0644\u0630\u0627\u062a\u064a\u060c \u0623\u0642\u0648\u0645 \u0628\u0628\u0646\u0627\u0621 \u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0648\u064a\u0628 \u0645\u062a\u0643\u0627\u0645\u0644\u0629 (Full-Stack) \u0648\u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0623\u0635\u0644\u064a\u0629 \u0644\u0623\u0646\u0638\u0645\u0629 iOS \u0648Android\u060c \u0648\u0644\u0643\u0646 \u0634\u063a\u0641\u064a \u0627\u0644\u062d\u0642\u064a\u0642\u064a \u064a\u0643\u0645\u0646 \u0641\u064a \u062a\u0635\u0645\u064a\u0645 \u0648\u0627\u062c\u0647\u0627\u062a \u0623\u0645\u0627\u0645\u064a\u0629 \u0645\u062b\u0627\u0644\u064a\u0629.',
      ctaPrimary: '\u0634\u0627\u0647\u062f \u0623\u0639\u0645\u0627\u0644\u064a',
      ctaSecondary: '\u062a\u062d\u0645\u064a\u0644 \u0627\u0644\u0633\u064a\u0631\u0629 \u0627\u0644\u0630\u0627\u062a\u064a\u0629',
      navLinks: ['\u0646\u0628\u0630\u0629', '\u0627\u0644\u0645\u0647\u0627\u0631\u0627\u062a', '\u0627\u0644\u0623\u0639\u0645\u0627\u0644', '\u0627\u0644\u0645\u0633\u064a\u0631\u0629', '\u062a\u0648\u0627\u0635\u0644'],
      navCta: '\u0644\u0646\u062a\u062d\u062f\u062b',
      codeLine: 'const ui = await buildInterface({ trust: true });',
      
      // About
      aboutTitle: '\u0643\u064a\u0641 \u0623\u0639\u0645\u0644',
      aboutBody: '\u0628\u062f\u0623\u062a \u0643\u062a\u0627\u0628\u0629 \u0627\u0644\u0623\u0643\u0648\u0627\u062f \u0648\u0623\u0646\u0627 \u0641\u064a \u0627\u0644\u0633\u0627\u0628\u0639\u0629 \u0645\u0646 \u0639\u0645\u0631\u064a\u060c \u062d\u064a\u062b \u0639\u0644\u0645\u062a \u0646\u0641\u0633\u064a \u0645\u0646 \u062e\u0644\u0627\u0644 \u062a\u0641\u0643\u064a\u0643 \u0627\u0644\u0623\u0634\u064a\u0627\u0621 \u0648\u0625\u0639\u0627\u062f\u0629 \u0628\u0646\u0627\u0626\u0647\u0627 \u062d\u062a\u0649 \u062a\u0639\u0645\u0644 \u0628\u0634\u0643\u0644 \u0635\u062d\u064a\u062d. \u0628\u0639\u062f \u062b\u0645\u0627\u0646\u064a \u0633\u0646\u0648\u0627\u062a\u060c \u0644\u0645 \u062a\u062a\u063a\u064a\u0631 \u0647\u0630\u0647 \u0627\u0644\u0639\u0627\u062f\u0629 \u2014 \u0644\u0627 \u0632\u0644\u062a \u0623\u0647\u062a\u0645 \u0628\u0627\u0644\u0628\u0643\u0633\u0644 \u0627\u0644\u0645\u0646\u062d\u0631\u0641 \u0628\u0645\u0642\u062f\u0627\u0631 \u062f\u0631\u062c\u0629 \u0648\u0627\u062d\u062f\u0629 \u0623\u0643\u062b\u0631 \u0645\u0646 \u0623\u064a \u0634\u064a\u0621 \u0622\u062e\u0631 \u0641\u064a \u0627\u0644\u0628\u0646\u0627\u0621. \u0628\u064a\u0646\u0645\u0627 \u0623\u0645\u062a\u0644\u0643 8 \u0633\u0646\u0648\u0627\u062a \u0645\u0646 \u0627\u0644\u062e\u0628\u0631\u0629 \u0641\u064a \u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0640 Full-Stack \u0648\u0628\u0646\u0627\u0621 \u062a\u0637\u0628\u064a\u0642\u0627\u062a iOS \u0648Android\u060c \u0625\u0644\u0627 \u0623\u0646 \u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629 \u0647\u0648 \u0627\u0644\u0645\u062c\u0627\u0644 \u0627\u0644\u0630\u064a \u0623\u062a\u0639\u0645\u0642 \u0641\u064a\u0647 \u0623\u0643\u062b\u0631. \u0645\u0639\u064a\u0627\u0631 \u0648\u0627\u062d\u062f \u064a\u0631\u0628\u0637 \u0643\u0644 \u0630\u0644\u0643: \u0625\u0630\u0627 \u0644\u0645 \u064a\u0643\u0646 \u0627\u0644\u0634\u0639\u0648\u0631 \u0628\u0647 \u0635\u062d\u064a\u062d\u064b\u0627\u060c \u0641\u0647\u0648 \u0644\u0645 \u064a\u0643\u062a\u0645\u0644 \u0628\u0639\u062f.',
      pillar1Title: '\u0627\u0644\u0623\u062f\u0627\u0621',
      pillar1Desc: '\u0643\u0644 \u062a\u0641\u0627\u0639\u0644 \u0647\u0648 \u0648\u0639\u062f. \u0623\u0648\u0642\u0627\u062a \u0627\u0644\u062a\u062d\u0645\u064a\u0644 \u062a\u0628\u0642\u0649 \u0635\u0627\u062f\u0642\u0629 \u0648\u0627\u0644\u0631\u0633\u0648\u0645 \u0627\u0644\u0645\u062a\u062d\u0631\u0643\u0629 \u0633\u0644\u0633\u0629\u060c \u062d\u062a\u0649 \u0641\u064a \u0638\u0631\u0648\u0641 \u0627\u0644\u0639\u0627\u0644\u0645 \u0627\u0644\u062d\u0642\u064a\u0642\u064a.',
      pillar2Title: '\u0625\u0645\u0643\u0627\u0646\u064a\u0629 \u0627\u0644\u0648\u0635\u0648\u0644',
      pillar2Desc: '\u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u0627\u0644\u062c\u064a\u062f \u064a\u0639\u0645\u0644 \u0644\u0644\u062c\u0645\u064a\u0639. \u062f\u0639\u0645 \u0644\u0648\u062d\u0629 \u0627\u0644\u0645\u0641\u0627\u062a\u064a\u062d\u060c \u0642\u0627\u0631\u0626 \u0627\u0644\u0634\u0627\u0634\u0629\u060c \u0648\u0627\u0644\u0640 RTL \u0644\u064a\u0633 \u062e\u064a\u0627\u0631\u064b\u0627.',
      pillar3Title: '\u0623\u0646\u0638\u0645\u0629 \u0627\u0644\u062a\u0635\u0645\u064a\u0645',
      pillar3Desc: '\u0627\u0644\u0627\u062a\u0633\u0627\u0642 \u0644\u064a\u0633 \u0645\u062c\u0631\u062f \u0634\u064a\u0621 \u062c\u0645\u064a\u0644. \u0625\u0646\u0647 \u0645\u0627 \u064a\u0633\u0645\u062d \u0644\u0644\u0645\u0646\u062a\u062c \u0628\u0627\u0644\u062a\u0648\u0633\u0639 \u062f\u0648\u0646 \u0623\u0646 \u064a\u0646\u0647\u0627\u0631.',
      pillar4Title: '\u0627\u0644\u062d\u0631\u0643\u0629 \u0648\u0627\u0644\u062a\u0641\u0627\u0635\u064a\u0644',
      pillar4Desc: '\u0627\u0644\u0641\u062c\u0648\u0629 \u0628\u064a\u0646 \u0627\u0644\u062c\u064a\u062f \u0648\u0627\u0644\u0645\u062a\u0642\u0646 \u0639\u0627\u062f\u0629 \u0645\u0627 \u062a\u0643\u0648\u0646 200 \u0645\u0644\u0644\u064a \u062b\u0627\u0646\u064a\u0629 \u0648\u0627\u0644\u0643\u062b\u064a\u0631 \u0645\u0646 \u0627\u0644\u0627\u0646\u062a\u0628\u0627\u0647.',
      
      // Skills
      skillsTitle: '\u0645\u0627 \u0623\u0633\u062a\u062e\u062f\u0645\u0647',
      skillsFrontend: '\u0648\u0627\u062c\u0647\u0627\u062a \u0623\u0645\u0627\u0645\u064a\u0629',
      skillsBackend: '\u0648\u0627\u062c\u0647\u0627\u062a \u062e\u0644\u0641\u064a\u0629',
      skillsMobile: '\u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0645\u0648\u0628\u0627\u064a\u0644',
      skillsTooling: '\u0623\u062f\u0648\u0627\u062a',
      
      // Work
      workTitle: '\u0623\u0639\u0645\u0627\u0644 \u0645\u062e\u062a\u0627\u0631\u0629',
      workIntro: '\u0645\u0632\u064a\u062c \u0645\u0646 \u0645\u0646\u062a\u062c\u0627\u062a \u0627\u0644\u0648\u064a\u0628 \u0648\u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0627\u0644\u0645\u0648\u0628\u0627\u064a\u0644.',
      project1Title: '\u0645\u0641\u0647\u0648\u0645 \u0644\u0634\u0631\u0643\u0629 \u0643\u0627\u0646\u0648\u0646',
      project1Problem: '\u0645\u0641\u0647\u0648\u0645 \u0644\u0635\u0641\u062d\u0629 \u0647\u0628\u0648\u0637 \u0639\u0627\u0644\u064a\u0629 \u0627\u0644\u062f\u0642\u0629 \u0644\u0634\u0631\u0643\u0629 \u0643\u0627\u0646\u0648\u0646.',
      project1Role: '\u0627\u0644\u062f\u0648\u0631: \u0645\u0637\u0648\u0631 \u0648\u0627\u062c\u0647\u0627\u062a \u0623\u0645\u0627\u0645\u064a\u0629',
      project1Outcome: '\u062a\u0637\u0648\u064a\u0631 \u0635\u0641\u062d\u0629 \u0647\u0628\u0648\u0637 \u0645\u062a\u062d\u0631\u0643\u0629 \u0648\u0627\u062d\u062a\u0631\u0627\u0641\u064a\u0629 \u062a\u0633\u062a\u0639\u0631\u0636 \u0625\u0645\u0643\u0627\u0646\u064a\u0627\u062a \u0645\u062a\u0642\u062f\u0645\u0629 \u0641\u064a \u0648\u0627\u062c\u0647\u0629 \u0648\u062a\u062c\u0631\u0628\u0629 \u0627\u0644\u0645\u0633\u062a\u062e\u062f\u0645.',
      project1Link2: '\u0639\u0631\u0636 \u062d\u064a',
      project2Title: '\u0628\u0627\u0644\u064a\u062a (Palette SaaS)',
      project2Problem: '\u0623\u062f\u0627\u0629 SaaS \u0645\u062c\u0627\u0646\u064a\u0629 \u0648\u0645\u062a\u0643\u0627\u0645\u0644\u0629 \u0644\u062a\u0648\u0644\u064a\u062f \u0647\u0648\u064a\u0627\u062a \u0628\u0635\u0631\u064a\u0629 \u0643\u0627\u0645\u0644\u0629 \u0645\u0646 \u0627\u0644\u0631\u0648\u0627\u0628\u0637\u060c \u0627\u0644\u0635\u0648\u0631\u060c \u0623\u0648 \u0627\u0644\u0646\u0635\u0648\u0635.',
      project2Role: '\u0627\u0644\u062f\u0648\u0631: \u0645\u0637\u0648\u0631 Full-stack',
      project2Outcome: '\u062f\u0645\u062c \u0645\u0635\u0627\u062f\u0642\u0629 Supabase \u0648\u0645\u062d\u0631\u0643 NVIDIA NIM \u0644\u062a\u0648\u0644\u064a\u062f \u0628\u064a\u0627\u0646\u0627\u062a \u0644\u062d\u0638\u064a\u0629 \u0645\u0639 \u0639\u0631\u0636 \u062d\u064a \u0648\u0645\u0628\u0627\u0634\u0631.',
      project2Link1: '\u0639\u0631\u0636 \u062d\u064a',
      
      // Journey
      journeyTitle: '\u0627\u0644\u0631\u062d\u0644\u0629',
      journey1: '\u0623\u0648\u0644\u0649 \u0623\u0633\u0637\u0631 \u0627\u0644\u0643\u0648\u062f \u2014 \u0627\u0633\u062a\u0643\u0634\u0627\u0641 HTML/CSS \u0628\u062f\u0627\u0641\u0639 \u0627\u0644\u0641\u0636\u0648\u0644.',
      journey2: '\u0625\u0637\u0644\u0627\u0642 \u0623\u0648\u0644 \u0645\u0634\u0631\u0648\u0639 \u062d\u0642\u064a\u0642\u064a \u2014 \u062a\u0637\u0628\u064a\u0642 \u0648\u064a\u0628 \u0635\u063a\u064a\u0631 \u064a\u0639\u0645\u0644.',
      journey3: '\u0627\u0644\u062a\u0639\u0645\u0642 \u0641\u064a JavaScript \u0648 React \u2014 \u0627\u0644\u0628\u062f\u0621 \u0641\u064a \u0628\u0646\u0627\u0621 \u0648\u0627\u062c\u0647\u0627\u062a \u0645\u0633\u062a\u062e\u062f\u0645 \u0628\u062c\u0648\u062f\u0629 \u0627\u0644\u0625\u0646\u062a\u0627\u062c.',
      journey4: '\u0627\u0644\u062a\u0648\u0633\u0639 \u0641\u064a Full-stack \u2014 \u0648\u0627\u062c\u0647\u0627\u062a \u0628\u0631\u0645\u062c\u0629 \u0627\u0644\u062a\u0637\u0628\u064a\u0642\u0627\u062a\u060c \u0642\u0648\u0627\u0639\u062f \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a\u060c \u0648\u0627\u0644\u0646\u0634\u0631.',
      journey5: '\u0625\u0636\u0627\u0641\u0629 \u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0627\u0644\u0645\u0648\u0628\u0627\u064a\u0644 \u0627\u0644\u0623\u0635\u0644\u064a\u0629 \u2014 \u0625\u0637\u0644\u0627\u0642 \u0623\u0648\u0644 \u0625\u0635\u062f\u0627\u0631 \u0644\u0640 iOS/Android.',
      journey6: '\u0627\u0644\u064a\u0648\u0645 \u2014 \u0645\u062a\u062e\u0635\u0635 \u0641\u064a \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629\u060c \u0623\u062a\u0648\u0644\u0649 \u0623\u0639\u0645\u0627\u0644\u064b\u0627 \u0639\u0644\u0649 \u0645\u0633\u062a\u0648\u0649 \u0627\u0644\u0634\u0631\u0643\u0627\u062a.',
      
      // Contact
      contactTitle: '\u0644\u0646\u0628\u0646\u0650 \u0634\u064a\u0626\u064b\u0627 \u0645\u062a\u0642\u0646\u064b\u0627',
      contactBody: '\u0647\u0644 \u0644\u062f\u064a\u0643 \u0645\u0634\u0631\u0648\u0639\u060c \u0623\u0648 \u062f\u0648\u0631\u060c \u0623\u0648 \u0645\u062c\u0631\u062f \u0645\u0634\u0643\u0644\u0629 \u062c\u064a\u062f\u0629 \u062a\u0633\u062a\u062d\u0642 \u0627\u0644\u062d\u0644\u061f \u0623\u0648\u062f \u0623\u0646 \u0623\u0633\u0645\u0639 \u0639\u0646\u0647\u0627. \u064a\u0645\u0643\u0646\u0643 \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u064a \u0645\u0628\u0627\u0634\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0631\u0642\u0645 +201025873990.',
      contactWhatsapp: '\u062a\u062d\u062f\u062b \u0639\u0628\u0631 \u0648\u0627\u062a\u0633\u0627\u0628',
      contactEmail: '\u0625\u0631\u0633\u0627\u0644 \u0628\u0631\u064a\u062f \u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
      labelName: '\u0627\u0644\u0627\u0633\u0645',
      labelEmail: '\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a',
      labelMessage: '\u0627\u0644\u0631\u0633\u0627\u0644\u0629',
      contactSubmit: '\u0625\u0631\u0633\u0627\u0644 \u0627\u0644\u0631\u0633\u0627\u0644\u0629'
    },
  };

  // ── DOM refs ──
  const html = document.documentElement;
  
  // Elements to update
  const updatableElements = {
    // Hero
    'eyebrow-text': 'eyebrowRole',
    'eyebrow-location': 'eyebrowLocation',
    'hero-headline': 'headline',
    'hero-subhead': 'subhead',
    'cta-primary-text': 'ctaPrimary',
    'cta-secondary-text': 'ctaSecondary',
    'nav-cta': 'navCta',
    
    // About
    'about-title': 'aboutTitle',
    'about-body': 'aboutBody',
    'pillar-1-title': 'pillar1Title',
    'pillar-1-desc': 'pillar1Desc',
    'pillar-2-title': 'pillar2Title',
    'pillar-2-desc': 'pillar2Desc',
    'pillar-3-title': 'pillar3Title',
    'pillar-3-desc': 'pillar3Desc',
    'pillar-4-title': 'pillar4Title',
    'pillar-4-desc': 'pillar4Desc',
    
    // Skills
    'skills-title': 'skillsTitle',
    'skills-frontend': 'skillsFrontend',
    'skills-backend': 'skillsBackend',
    'skills-mobile': 'skillsMobile',
    'skills-tooling': 'skillsTooling',
    
    // Work
    'work-title': 'workTitle',
    'work-intro': 'workIntro',
    'project-1-title': 'project1Title',
    'project-1-problem': 'project1Problem',
    'project-1-role': 'project1Role',
    'project-1-outcome': 'project1Outcome',
    'project-1-link-1': 'project1Link1',
    'project-1-link-2': 'project1Link2',
    'project-2-title': 'project2Title',
    'project-2-problem': 'project2Problem',
    'project-2-role': 'project2Role',
    'project-2-outcome': 'project2Outcome',
    'project-2-link-1': 'project2Link1',
    'project-2-link-2': 'project2Link2',
    
    // Journey
    'journey-title': 'journeyTitle',
    'journey-1': 'journey1',
    'journey-2': 'journey2',
    'journey-3': 'journey3',
    'journey-4': 'journey4',
    'journey-5': 'journey5',
    'journey-6': 'journey6',
    
    // Contact
    'contact-title': 'contactTitle',
    'contact-body': 'contactBody',
    'contact-whatsapp': 'contactWhatsapp',
    'contact-email': 'contactEmail',
    'label-name': 'labelName',
    'label-email': 'labelEmail',
    'label-message': 'labelMessage',
    'contact-submit': 'contactSubmit'
  };

  const codeLineEl = document.getElementById('hero-code-line');
  const codeTextEl = document.getElementById('hero-code-text');
  const cursorEl = document.getElementById('hero-cursor');
  const headlineEl = document.getElementById('hero-headline');
  const navLinksContainer = document.getElementById('nav-links');
  
  const langToggles = document.querySelectorAll('.nav__lang-toggle');

  let currentLang = 'en';
  let animationHasPlayed = false;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Update all text content for the given language
   */
  function setContent(lang) {
    const c = CONTENT[lang];
    html.setAttribute('lang', c.lang);
    html.setAttribute('dir', c.dir);

    // Update simple mapped elements
    for (const [id, key] of Object.entries(updatableElements)) {
      const el = document.getElementById(id);
      if (el) el.textContent = c[key];
    }

    // Update Nav links
    if (navLinksContainer) {
      const links = navLinksContainer.querySelectorAll('.nav__link');
      c.navLinks.forEach((label, i) => {
        if (links[i]) links[i].textContent = label;
      });
    }

    // Update SEO
    if (lang === 'ar') {
      document.title = '\u0639\u0628\u062f\u0627\u0644\u0631\u062d\u0645\u0646 \u0623\u062d\u0645\u062f \u2014 \u0645\u0647\u0646\u062f\u0633 \u0648\u0627\u062c\u0647\u0627\u062a \u0623\u0645\u0627\u0645\u064a\u0629\u060c \u0627\u0644\u0642\u0627\u0647\u0631\u0629';
      document.querySelector('meta[name="description"]').setAttribute(
        'content',
        '\u0645\u062a\u062e\u0635\u0635 \u0641\u064a \u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0627\u0644\u0623\u0645\u0627\u0645\u064a\u0629 \u0628\u062e\u0628\u0631\u0629 Full-Stack \u0648\u062a\u0637\u0628\u064a\u0642\u0627\u062a \u0645\u0648\u0628\u0627\u064a\u0644\u060c \u0645\u0642\u064a\u0645 \u0641\u064a \u0627\u0644\u0642\u0627\u0647\u0631\u0629\u060c \u0645\u0635\u0631. \u0634\u0627\u0647\u062f \u0623\u0639\u0645\u0627\u0644\u064a \u0648\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u064a.'
      );
    } else {
      document.title = 'Abdelrahman Ahmed \u2014 Front-end Engineer, Cairo';
      document.querySelector('meta[name="description"]').setAttribute(
        'content',
        'Front-end specialist with full-stack and native mobile app experience, based in Cairo, Egypt. View selected work and get in touch.'
      );
    }
  }

  /**
   * Signature Element
   */
  function playSignatureAnimation(lang) {
    if (animationHasPlayed) return;
    animationHasPlayed = true;

    const c = CONTENT[lang];
    const codeString = c.codeLine;

    if (prefersReducedMotion) {
      codeLineEl.classList.add('hero__code-line--hidden');
      cursorEl.classList.add('hero__cursor--hidden');
      headlineEl.classList.add('hero__headline--visible');
      return;
    }

    let charIndex = 0;
    codeTextEl.textContent = '';

    function typeNextChar() {
      if (charIndex < codeString.length) {
        codeTextEl.textContent += codeString[charIndex];
        charIndex++;
        setTimeout(typeNextChar, TYPING_CHAR_DELAY);
      } else {
        setTimeout(dissolveCode, 200);
      }
    }

    function dissolveCode() {
      cursorEl.classList.add('hero__cursor--hidden');
      codeLineEl.classList.add('hero__code-line--dissolving');

      setTimeout(function () {
        codeLineEl.classList.add('hero__code-line--hidden');
        headlineEl.classList.add('hero__headline--visible');
      }, 350);
    }

    typeNextChar();
  }

  /**
   * Scroll Reveal Animation using IntersectionObserver
   */
  function initScrollReveal() {
    if (prefersReducedMotion) return;
    
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px',
      threshold: 0.1
    };
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
      revealObserver.observe(el);
    });
  }

  /**
   * Language toggle handler with View Transitions API
   */
  function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';

    const performDOMUpdate = () => {
      setContent(currentLang);
      
      if (!animationHasPlayed || currentLang !== 'en') {
        codeLineEl.classList.add('hero__code-line--hidden');
        cursorEl.classList.add('hero__cursor--hidden');
        headlineEl.classList.add('hero__headline--visible');
        animationHasPlayed = true;
      }
    };

    if (document.startViewTransition && !prefersReducedMotion) {
      document.startViewTransition(performDOMUpdate);
    } else {
      performDOMUpdate();
    }
  }

  /**
   * Theme toggling logic
   */
  const themeToggleBtns = document.querySelectorAll('#theme-toggle');
  
  function getInitialTheme() {
    if (localStorage.getItem('theme')) {
      return localStorage.getItem('theme');
    }
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }
  
  function applyTheme(theme) {
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }
  
  function toggleTheme() {
    const isDark = html.classList.contains('dark');
    const newTheme = isDark ? 'light' : 'dark';
    
    if (document.startViewTransition && !prefersReducedMotion) {
      document.startViewTransition(() => {
        applyTheme(newTheme);
      });
    } else {
      applyTheme(newTheme);
    }
  }

  // ── Init ──
  langToggles.forEach(btn => btn.addEventListener('click', toggleLanguage));
  if (themeToggleBtns) {
    themeToggleBtns.forEach(btn => btn.addEventListener('click', toggleTheme));
  }
  
  // Set initial theme
  applyTheme(getInitialTheme());

  setContent('en');
  playSignatureAnimation('en');
  initScrollReveal();
})();
