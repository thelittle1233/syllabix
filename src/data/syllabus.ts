import { ExamScheduleItem, SubjectData } from '../types';

export const EXAM_SCHEDULE: ExamScheduleItem[] = [
  { id: 'UT-1', name: 'Unit Test 1 / PT-1', dates: '06 Jul – 09 Jul 2026', start: '2026-07-06' },
  { id: 'UT-2', name: 'Unit Test 2 / PT-2', dates: '04 Aug – 07 Aug 2026', start: '2026-08-04' },
  { id: 'Half-Yearly', name: 'Half-Yearly / Mid-Term', dates: '05 Oct – 15 Oct 2026', start: '2026-10-05' },
  { id: 'UT-3', name: 'Unit Test 3 / PT-3', dates: '02 Dec – 05 Dec 2026', start: '2026-12-02' },
  { id: 'UT-4', name: 'Unit Test 4 / PT-4', dates: '20 Jan – 25 Jan 2027', start: '2027-01-20' },
  { id: 'Annual', name: 'Annual Examination', dates: '02 Mar – 15 Mar 2027', start: '2027-03-02' }
];

export const SYLLABUS: SubjectData[] = [
  /* ========================================================================
     1. ENGLISH LANGUAGE & LITERATURE (184)
     ======================================================================== */
  {
    id: 'english',
    name: 'English Language & Literature (184)',
    shortName: 'English',
    code: 'Code 184',
    textbook: 'KAVERI & Words and Expressions-I (WAE-I)',
    accentHex: '#4338ca',
    accentDarkHex: '#818cf8',
    markingScheme: [
      { label: 'Reading Skills', marks: '20 Marks' },
      { label: 'Writing Skills with Grammar', marks: '20 Marks' },
      { label: 'Language through Literature', marks: '40 Marks' },
      { label: 'Internal Assessment (PT, MA, Portfolio, ASL)', marks: '20 Marks' }
    ],
    chapters: [
      // PROSE
      { id: 'eng-p1', group: 'Prose (Kaveri)', title: '1) How I taught my grandmother to read', month: 'April 2026', exam: 'UT-1', weight: '15% (Apr)', topics: 'Prose chapter from Kaveri.' },
      { id: 'eng-p2', group: 'Prose (Kaveri)', title: '2) The pot maker', month: 'May – June 2026', exam: 'UT-1', weight: '10% (May–Jun)', topics: 'Prose chapter from Kaveri.' },
      { id: 'eng-p3', group: 'Prose (Kaveri)', title: '3) Winds of change', month: 'July 2026', exam: 'UT-2', weight: '20% (Jul)', topics: 'Prose chapter from Kaveri.' },
      { id: 'eng-p4', group: 'Prose (Kaveri)', title: '4) Vitamin M', month: 'July 2026', exam: 'UT-2', weight: '20% (Jul)', topics: 'Prose chapter from Kaveri.' },
      { id: 'eng-p5', group: 'Prose (Kaveri)', title: '5) The world of limitless possibilities', month: 'September 2026', exam: 'Half-Yearly', weight: '10% (Sep)', topics: 'Prose chapter from Kaveri.' },
      { id: 'eng-p6', group: 'Prose (Kaveri)', title: '6) Twin melodies', month: 'Oct – Nov 2026', exam: 'UT-3', weight: '10% (Oct–Nov)', topics: 'Prose chapter from Kaveri.' },
      { id: 'eng-p7', group: 'Prose (Kaveri)', title: '7) Carrier of words', month: 'January 2027', exam: 'UT-4', weight: '10% (Jan)', topics: 'Prose chapter from Kaveri.' },
      { id: 'eng-p8', group: 'Prose (Kaveri)', title: '8) Follow that dream', month: 'February 2027', exam: 'Annual', weight: '10% (Feb)', topics: 'Prose chapter from Kaveri.' },

      // POEM
      { id: 'eng-po1', group: 'Poems (Kaveri)', title: '1) Bharat our land', month: 'April 2026', exam: 'UT-1', topics: 'Poem from Kaveri.' },
      { id: 'eng-po2', group: 'Poems (Kaveri)', title: '2) Gifts of grace: honoring our vocations', month: 'May – June 2026', exam: 'UT-1', topics: 'Poem from Kaveri.' },
      { id: 'eng-po3', group: 'Poems (Kaveri)', title: '3) Canvas of soil', month: 'July 2026', exam: 'UT-2', topics: 'Poem from Kaveri.' },
      { id: 'eng-po4', group: 'Poems (Kaveri)', title: '4) I cannot remember my mother', month: 'August 2026', exam: 'Half-Yearly', weight: '10% (Aug)', topics: 'Poem from Kaveri.' },
      { id: 'eng-po5', group: 'Poems (Kaveri)', title: '5) Nine gold medals', month: 'September 2026', exam: 'Half-Yearly', topics: 'Poem from Kaveri.' },
      { id: 'eng-po6', group: 'Poems (Kaveri)', title: '6) A friend found in music', month: 'Oct – Nov 2026', exam: 'UT-3', topics: 'Poem from Kaveri.' },
      { id: 'eng-po7', group: 'Poems (Kaveri)', title: '7) Words', month: 'December 2026', exam: 'UT-4', weight: '5% (Dec)', topics: 'Poem from Kaveri.' },
      { id: 'eng-po8', group: 'Poems (Kaveri)', title: '8) Believe in yourself', month: 'February 2027', exam: 'Annual', topics: 'Poem from Kaveri.' },

      // SUPPLEMENTARY & ACTIVITIES
      { id: 'eng-s1', group: 'Supplementary & Enrichment Tasks', title: '1) Word web on importance of literacy & audio exercise on digital literacy', month: 'April 2026', exam: 'UT-1', topics: 'Completing a word web on importance of literacy; listen and respond audio exercise on digital literacy.' },
      { id: 'eng-s2', group: 'Supplementary & Enrichment Tasks', title: '2) Indigenous pottery styles of India', month: 'May – June 2026', exam: 'UT-1', topics: 'Find about different styles of indigenous pottery of our country.' },
      { id: 'eng-s3', group: 'Supplementary & Enrichment Tasks', title: '3) Mini project: Multi-faceted world of gardens', month: 'July 2026', exam: 'UT-2', topics: 'Explore designs, cultural significance, artistic inspiration and the art of gardening.' },
      { id: 'eng-s4', group: 'Supplementary & Enrichment Tasks', title: '4) Podcast listening exercise on medication', month: 'August 2026', exam: 'Half-Yearly', topics: 'Complete the sentences with not more than three exact words heard during a podcast on medication.' },
      { id: 'eng-s5', group: 'Supplementary & Enrichment Tasks', title: '5) Short description (Diary entry) of a recently visited place', month: 'September 2026', exam: 'Half-Yearly', topics: 'Write a short description (diary entry) about a place visited recently along with its importance.' },
      { id: 'eng-s6', group: 'Supplementary & Enrichment Tasks', title: '6) Stress and intonation exercises', month: 'Oct – Nov 2026', exam: 'UT-3', topics: 'Speaking & listening drills on stress and intonation.' },
      { id: 'eng-s7', group: 'Supplementary & Enrichment Tasks', title: '7) Condolence message writing', month: 'January 2027', exam: 'UT-4', topics: 'Write a condolence message communicating your feelings to someone whose near or dear one has passed away.' },
      { id: 'eng-s8', group: 'Supplementary & Enrichment Tasks', title: '8) Role play: Vision board & 9) Presentation: Turning challenges into opportunities', month: 'February 2027', exam: 'Annual', topics: 'Role play creating a vision board for yourself; Presentation on turning challenges into opportunities.' },

      // WRITING, GRAMMAR & WAE-I
      { id: 'eng-wg1', group: 'Writing, Grammar & WAE-I', title: 'Grammar: Tense & Sentence Rearrangement | Letter to Editor | WAE-I Unit-1', month: 'April 2026', exam: 'UT-1', topics: 'Tense (forms and uses), Sentence rearrangement, Letter to Editor (120–150 words), WAE-I Unit-1.' },
      { id: 'eng-wg2', group: 'Writing, Grammar & WAE-I', title: 'Grammar: Determiner | Notice & Informal Invitation | WAE-I Units 2 & 3', month: 'May – June 2026', exam: 'UT-1', topics: 'Determiner, Notice writing (50 words), Informal invitation (up to 50 words), WAE-I Units 2 & 3.' },
      { id: 'eng-wg3', group: 'Writing, Grammar & WAE-I', title: 'Grammar: Subject-Verb Concord & Sentence Transformation | WAE-I Units 3 & 4', month: 'July 2026', exam: 'UT-2', topics: 'Subject-verb concord, Sentence transformation, WAE-I Units 3 & 4.' },
      { id: 'eng-wg4', group: 'Writing, Grammar & WAE-I', title: 'Grammar: Modals (Contextual uses & functions)', month: 'August 2026', exam: 'Half-Yearly', topics: 'Modals and their contextual uses and functions.' },
      { id: 'eng-wg5', group: 'Writing, Grammar & WAE-I', title: 'Writing Skill: Notice Writing (50 words)', month: 'September 2026', exam: 'Half-Yearly', topics: 'Notice writing practice (50 words).' },
      { id: 'eng-wg6', group: 'Writing, Grammar & WAE-I', title: 'Grammar: Reported Speech | WAE-I Unit-5', month: 'Oct – Nov 2026', exam: 'UT-3', topics: 'Reported Speech (Statements, Questions, Commands & Requests), WAE-I Unit-5.' },
      { id: 'eng-wg7', group: 'Writing, Grammar & WAE-I', title: 'Grammar: Clauses (Noun & Relative) | Factual Description | WAE-I Unit-6', month: 'December 2026', exam: 'UT-4', topics: 'Factual description (120–150 words), Noun and Relative clauses, WAE-I Unit-6.' },
      { id: 'eng-wg8', group: 'Writing, Grammar & WAE-I', title: 'Grammar: Conditional Clauses | Article & Message Writing | WAE-I Unit-7', month: 'January 2027', exam: 'UT-4', topics: 'Conditional clauses, Article writing (120–150 words), Message writing (50 words), WAE-I Unit-7.' },
      { id: 'eng-wg9', group: 'Writing, Grammar & WAE-I', title: 'Grammar: Editing / Omitting | WAE-I Unit-8', month: 'February 2027', exam: 'Annual', topics: 'Editing and omitting exercises, WAE-I Unit-8.' }
    ]
  },

  /* ========================================================================
     2. ODIA (ଓଡ଼ିଆ)
     ======================================================================== */
  {
    id: 'odia',
    name: 'Odia (ଓଡ଼ିଆ)',
    shortName: 'Odia',
    code: 'Odia',
    textbook: 'SAHITYA DHARA (ସାହିତ୍ୟ ଧାରା)',
    accentHex: '#b45309',
    accentDarkHex: '#fbbf24',
    isOdia: true,
    markingScheme: [
      { label: 'ଜୁନ୍ – ଜୁଲାଇ (ପ୍ରଥମ କାଳିକ ପରୀକ୍ଷା)', marks: '15% Weightage' },
      { label: 'ଜୁଲାଇ – ଅଗଷ୍ଟ (ଦ୍ୱିତୀୟ କାଳିକ ପରୀକ୍ଷା)', marks: '15% Weightage' },
      { label: 'ଅଗଷ୍ଟ – ଅକ୍ଟୋବର (ଅର୍ଦ୍ଧ ବାର୍ଷିକ ପରୀକ୍ଷା)', marks: '30% Weightage' },
      { label: 'ଅକ୍ଟୋବର – ନଭେମ୍ବର (ତୃତୀୟ କାଳିକ ପରୀକ୍ଷା)', marks: '20% Weightage' },
      { label: 'ଡିସେମ୍ବର – ଜାନୁଆରୀ (ଚତୁର୍ଥ କାଳିକ ପରୀକ୍ଷା)', marks: '15% Weightage' },
      { label: 'ଜାନୁଆରୀ – ଫେବୃଆରୀ (ବାର୍ଷିକ ପରୀକ୍ଷା)', marks: '5% + Full Syllabus' }
    ],
    chapters: [
      // ପଦ୍ୟ (POEMS)
      { id: 'od-p1', group: 'ପଦ୍ୟ (Poems)', title: 'ବନ୍ଦେ ଉତ୍କଳ ଜନନୀ', month: 'ଜୁନ୍ ୨୦୨୬ (June)', exam: 'UT-1', topics: 'ପଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-p2', group: 'ପଦ୍ୟ (Poems)', title: 'କାହା ମୁଖ ଅନାଇ ବଞ୍ଚିବି', month: 'ଜୁଲାଇ ୨୦୨୬ (July)', exam: 'UT-1', topics: 'ପଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-p3', group: 'ପଦ୍ୟ (Poems)', title: 'ପଦ୍ମ', month: 'ଅଗଷ୍ଟ ୨୦୨୬ (August)', exam: 'UT-2', topics: 'ପଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-p4', group: 'ପଦ୍ୟ (Poems)', title: 'ହେ ମୋର କଲମ', month: 'ସେପ୍ଟେମ୍ବର ୨୦୨୬ (Sep)', exam: 'Half-Yearly', topics: 'ପଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-p5', group: 'ପଦ୍ୟ (Poems)', title: 'ମଣିଷ ଭାଇ', month: 'ଅକ୍ଟୋବର ୨୦୨୬ (Oct)', exam: 'UT-3', topics: 'ପଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-p6', group: 'ପଦ୍ୟ (Poems)', title: 'ଗୋପ ପ୍ରୟାଣ', month: 'ନଭେମ୍ବର ୨୦୨୬ (Nov)', exam: 'UT-3', topics: 'ପଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-p7', group: 'ପଦ୍ୟ (Poems)', title: 'ପାଇକ ବଧୂର ଉଦବୋଧନ', month: 'ଡିସେମ୍ବର ୨୦୨୬ (Dec)', exam: 'UT-4', topics: 'ପଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },

      // ଗଦ୍ୟ (PROSE)
      { id: 'od-g1', group: 'ଗଦ୍ୟ (Prose)', title: 'ଜାତୀୟ ଜୀବନ', month: 'ଜୁନ୍ ୨୦୨୬ (June)', exam: 'UT-1', topics: 'ଗଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-g2', group: 'ଗଦ୍ୟ (Prose)', title: 'ଭାଷା ଓ ଜାତୀୟତା', month: 'ଜୁଲାଇ ୨୦୨୬ (July)', exam: 'UT-2', topics: 'ଗଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-g3', group: 'ଗଦ୍ୟ (Prose)', title: 'ବାମନର ହାତ ଓ ଆକାଶର ଚନ୍ଦ୍ର', month: 'ଅଗଷ୍ଟ ୨୦୨୬ (August)', exam: 'Half-Yearly', topics: 'ଗଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-g4', group: 'ଗଦ୍ୟ (Prose)', title: 'ପ୍ରକୃତ ବନ୍ଧୁ', month: 'ସେପ୍ଟେମ୍ବର ୨୦୨୬ (Sep)', exam: 'Half-Yearly', topics: 'ଗଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-g5', group: 'ଗଦ୍ୟ (Prose)', title: 'ସମୂହ ଦୃଷ୍ଟି', month: 'ନଭେମ୍ବର ୨୦୨୬ (Nov)', exam: 'UT-3', topics: 'ଗଦ୍ୟ — ସାହିତ୍ୟ ଧାରା' },

      // ଗଳ୍ପ ଓ ଏକାଙ୍କିକା (STORIES & ONE-ACT PLAYS)
      { id: 'od-s1', group: 'ଗଳ୍ପ ଓ ଏକାଙ୍କିକା (Stories & Plays)', title: 'ଗଳ୍ପ - ବୁଢ଼ା ଶଙ୍ଖାରି', month: 'ଜୁଲାଇ ୨୦୨୬ (July)', exam: 'UT-2', topics: 'ଗଳ୍ପ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-s2', group: 'ଗଳ୍ପ ଓ ଏକାଙ୍କିକା (Stories & Plays)', title: 'ଗଳ୍ପ - ପତାକା ଉତ୍ତୋଳନ', month: 'ଅଗଷ୍ଟ ୨୦୨୬ (August)', exam: 'Half-Yearly', topics: 'ଗଳ୍ପ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-s3', group: 'ଗଳ୍ପ ଓ ଏକାଙ୍କିକା (Stories & Plays)', title: 'ଏକାଙ୍କିକା - ଦଳ ବେହେରା', month: 'ନଭେମ୍ବର ୨୦୨୬ (Nov)', exam: 'UT-3', topics: 'ଏକାଙ୍କିକା — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-s4', group: 'ଗଳ୍ପ ଓ ଏକାଙ୍କିକା (Stories & Plays)', title: 'ଗଳ୍ପ - ଲକ୍ଷ୍ମୀର ଅଭିସାର', month: 'ଡିସେମ୍ବର ୨୦୨୬ (Dec)', exam: 'UT-4', topics: 'ଗଳ୍ପ — ସାହିତ୍ୟ ଧାରା' },
      { id: 'od-s5', group: 'ଗଳ୍ପ ଓ ଏକାଙ୍କିକା (Stories & Plays)', title: 'ଏକାଙ୍କିକା - ଦୂର ପାହାଡ଼', month: 'ଜାନୁଆରୀ ୨୦୨୭ (Jan)', exam: 'UT-4', topics: 'ଏକାଙ୍କିକା — ସାହିତ୍ୟ ଧାରା' },

      // ବ୍ୟାକରଣ (GRAMMAR)
      { id: 'od-b1', group: 'ବ୍ୟାକରଣ (Grammar)', title: 'ସନ୍ଧି (ସ୍ୱରସନ୍ଧି)', month: 'ଜୁଲାଇ ୨୦୨୬ (July)', exam: 'UT-2', topics: 'ଓଡ଼ିଆ ବ୍ୟାକରଣ — ସ୍ୱରସନ୍ଧି' },
      { id: 'od-b2', group: 'ବ୍ୟାକରଣ (Grammar)', title: 'ସନ୍ଧି (ବ୍ୟଞ୍ଜନ ଓ ବିସର୍ଗ ସନ୍ଧି)', month: 'ଅଗଷ୍ଟ ୨୦୨୬ (August)', exam: 'Half-Yearly', topics: 'ଓଡ଼ିଆ ବ୍ୟାକରଣ — ବ୍ୟଞ୍ଜନ ଓ ବିସର୍ଗ ସନ୍ଧି' },
      { id: 'od-b3', group: 'ବ୍ୟାକରଣ (Grammar)', title: 'ସମାସ (ତତ୍ ପୁରୁଷ ଓ କର୍ମଧାରୟ)', month: 'ସେପ୍ଟେମ୍ବର ୨୦୨୬ (Sep)', exam: 'Half-Yearly', topics: 'ଓଡ଼ିଆ ବ୍ୟାକରଣ — ତତ୍ ପୁରୁଷ ଓ କର୍ମଧାରୟ ସମାସ' },
      { id: 'od-b4', group: 'ବ୍ୟାକରଣ (Grammar)', title: 'ସମାସ (ଦ୍ୱନ୍ଦ୍ୱ ଓ ଦ୍ୱିଗୁ)', month: 'ଅକ୍ଟୋବର ୨୦୨୬ (Oct)', exam: 'Half-Yearly', topics: 'ଓଡ଼ିଆ ବ୍ୟାକରଣ — ଦ୍ୱନ୍ଦ୍ୱ ଓ ଦ୍ୱିଗୁ ସମାସ' },
      { id: 'od-b5', group: 'ବ୍ୟାକରଣ (Grammar)', title: 'ସମାସ (ବହୁବ୍ରୀହି ଓ ଅବ୍ୟୟୀଭାବ)', month: 'ନଭେମ୍ବର ୨୦୨୬ (Nov)', exam: 'UT-3', topics: 'ଓଡ଼ିଆ ବ୍ୟାକରଣ — ବହୁବ୍ରୀହି ଓ ଅବ୍ୟୟୀଭାବ ସମାସ' },
      { id: 'od-b6', group: 'ବ୍ୟାକରଣ (Grammar)', title: 'କୃଦନ୍ତ', month: 'ଜାନୁଆରୀ ୨୦୨୭ (Jan)', exam: 'UT-4', topics: 'ଓଡ଼ିଆ ବ୍ୟାକରଣ — କୃଦନ୍ତ' },
      { id: 'od-b7', group: 'ବ୍ୟାକରଣ (Grammar)', title: 'ତଦ୍ଧିତ', month: 'ଫେବୃଆରୀ ୨୦୨୭ (Feb)', exam: 'Annual', topics: 'ଓଡ଼ିଆ ବ୍ୟାକରଣ — ତଦ୍ଧିତ' },

      // ରଚନା (ESSAYS)
      { id: 'od-r1', group: 'ରଚନା (Essays)', title: "ଅଂଶୁଘାତ ଓ ତା'ର ପ୍ରତିକାର", month: 'ଜୁନ୍ ୨୦୨୬ (June)', exam: 'UT-1', topics: 'ରଚନା ଲିଖନ' },
      { id: 'od-r2', group: 'ରଚନା (Essays)', title: 'ଇ-ଶିକ୍ଷାର ଗୁରୁତ୍ୱ', month: 'ଜୁଲାଇ ୨୦୨୬ (July)', exam: 'UT-2', topics: 'ରଚନା ଲିଖନ' },
      { id: 'od-r3', group: 'ରଚନା (Essays)', title: 'ଦୁର୍ନୀତି ଓ ଏହାର ନିବାରଣ', month: 'ଅଗଷ୍ଟ ୨୦୨୬ (August)', exam: 'Half-Yearly', topics: 'ରଚନା ଲିଖନ' },
      { id: 'od-r4', group: 'ରଚନା (Essays)', title: 'ପରିବେଶ ସୁରକ୍ଷା', month: 'ସେପ୍ଟେମ୍ବର ୨୦୨୬ (Sep)', exam: 'Half-Yearly', topics: 'ରଚନା ଲିଖନ' },
      { id: 'od-r5', group: 'ରଚନା (Essays)', title: 'ବେରୋଜଗାରି ଦେଶର ସମସ୍ୟା', month: 'ନଭେମ୍ବର ୨୦୨୬ (Nov)', exam: 'UT-3', topics: 'ରଚନା ଲିଖନ' },
      { id: 'od-r6', group: 'ରଚନା (Essays)', title: 'ଗଣତନ୍ତ୍ରର ସୁରକ୍ଷା', month: 'ଡିସେମ୍ବର ୨୦୨୬ (Dec)', exam: 'UT-4', topics: 'ରଚନା ଲିଖନ' },
      { id: 'od-r7', group: 'ରଚନା (Essays)', title: 'ଆଧୁନିକ ବିଶ୍ୱ ଓ କୃତ୍ରିମ ବୁଦ୍ଧିମତା', month: 'ଜାନୁଆରୀ ୨୦୨୭ (Jan)', exam: 'Annual', topics: 'ରଚନା ଲିଖନ' },
      { id: 'od-r8', group: 'ରଚନା (Essays)', title: 'ପ୍ରଯୁକ୍ତି ବିଦ୍ୟା', month: 'ଫେବୃଆରୀ ୨୦୨୭ (Feb)', exam: 'Annual', topics: 'ରଚନା ଲିଖନ' },

      // ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (APPLICATIONS & LETTERS)
      { id: 'od-l1', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ଦରଖାସ୍ତ: ବାରମ୍ବାର ବିଦ୍ୟୁତ୍ କାଟ୍ ପ୍ରତିକାର ନିମନ୍ତେ ବିଭାଗୀୟ କର୍ତ୍ତୃପକ୍ଷଙ୍କୁ ଦରଖାସ୍ତ', month: 'ଜୁନ୍ ୨୦୨୬ (June)', exam: 'UT-1', topics: 'ତୁମ ଅଞ୍ଚଳରେ ବାରମ୍ବାର ବିଦ୍ୟୁତ୍ କାଟ୍ ହେଉଛି । ଏହାର ପ୍ରତିକାର ନିମନ୍ତେ ବିଭାଗୀୟ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ନିକଟକୁ ଦରଖାସ୍ତ ଲେଖ ।' },
      { id: 'od-l2', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ଦରଖାସ୍ତ: ବାରମ୍ବାର ଚୋରି ପ୍ରତିକାର ନିମନ୍ତେ ଜିଲ୍ଲା ଆରକ୍ଷୀ ଅଧୀକ୍ଷକଙ୍କୁ ଦରଖାସ୍ତ', month: 'ଜୁଲାଇ ୨୦୨୬ (July)', exam: 'UT-2', topics: 'ତୁମ ଅଞ୍ଚଳରେ ବାରମ୍ବାର ଚୋରି ହେଉଛି ଏହାର ସ୍ଥାୟୀ ପ୍ରତିକାର ନିମନ୍ତେ ଜିଲ୍ଲା ଆରକ୍ଷୀ ଅଧୀକ୍ଷକଙ୍କ ନିକଟକୁ ଦରଖାସ୍ତ ଲେଖ ।' },
      { id: 'od-l3', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ଦରଖାସ୍ତ: ଗ୍ରାମରେ ପାଠାଗାର ସ୍ଥାପନ ପାଇଁ ବିଭାଗୀୟ କର୍ତ୍ତୃପକ୍ଷଙ୍କୁ ଦରଖାସ୍ତ', month: 'ଅଗଷ୍ଟ ୨୦୨୬ (August)', exam: 'Half-Yearly', topics: 'ତୁମ ଗ୍ରାମରେ ପାଠାଗାର ସ୍ଥାପନ ପାଇଁ ବିଭାଗୀୟ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ନିକଟକୁ ଦରଖାସ୍ତ ଲେଖ ।' },
      { id: 'od-l4', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ଦରଖାସ୍ତ: ସମ୍ବାଦପତ୍ରର ଗ୍ରାହକ ହେବା ପାଇଁ ସମ୍ପାଦକଙ୍କ ନିକଟକୁ ପତ୍ର', month: 'ସେପ୍ଟେମ୍ବର ୨୦୨୬ (Sep)', exam: 'Half-Yearly', topics: 'ତୁମେ କୌଣସି ଏକ ସମ୍ବାଦପତ୍ରର ଗ୍ରାହକ ହେବା ପାଇଁ ସମ୍ବାଦପତ୍ର ଅନୁଷ୍ଠାନର ସମ୍ପାଦକଙ୍କ ନିକଟକୁ ପତ୍ର ପ୍ରେରଣ କର ।' },
      { id: 'od-l5', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ପତ୍ର ଲିଖନ: ଟ୍ରାଫିକ୍ ନିୟମ ମାନି ଯାତାୟାତ ନିମନ୍ତେ ସାନ ଭାଇ ନିକଟକୁ ପତ୍ର', month: 'ଅକ୍ଟୋବର ୨୦୨୬ (Oct)', exam: 'UT-3', topics: 'ଟ୍ରାଫିକ୍ ନିୟମ ମାନି ରାସ୍ତାରେ ଯାତାୟାତ କରିବା ନିମନ୍ତେ ସାନ ଭାଇ ନିକଟକୁ ପତ୍ର ଲେଖ ।' },
      { id: 'od-l6', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ଦରଖାସ୍ତ: ଗ୍ରାମରେ ଡାକଘର ପ୍ରତିଷ୍ଠା ନିମନ୍ତେ ବିଭାଗୀୟ କର୍ତ୍ତୃପକ୍ଷଙ୍କୁ ଦରଖାସ୍ତ', month: 'ନଭେମ୍ବର ୨୦୨୬ (Nov)', exam: 'UT-3', topics: 'ତୁମ ଗ୍ରାମରେ ଡାକଘର ପ୍ରତିଷ୍ଠା ନିମନ୍ତେ ବିଭାଗୀୟ କର୍ତ୍ତୃପକ୍ଷଙ୍କ ନିକଟକୁ ଦରଖାସ୍ତ ଲେଖ ।' },
      { id: 'od-l7', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ସମ୍ପାଦକୀୟ ଲିଖନ: ବିଦ୍ୟାଳୟର ବାର୍ଷିକ ଉତ୍ସବ ବିବରଣୀ ପ୍ରକାଶ ନିମନ୍ତେ ପତ୍ର', month: 'ଡିସେମ୍ବର ୨୦୨୬ (Dec)', exam: 'UT-4', topics: 'ତୁମ ବିଦ୍ୟାଳୟରେ ପାଳିତ ହୋଇଥିବା ବାର୍ଷିକ ଉତ୍ସବର ବିବରଣୀ ପ୍ରକାଶ ନିମନ୍ତେ ସ୍ଥାନୀୟ ସମ୍ବାଦପତ୍ରର ସମ୍ପାଦକଙ୍କ ନିକଟକୁ ପତ୍ର ଲେଖ ।' },
      { id: 'od-l8', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ପତ୍ର ଲିଖନ: ଜୀବନର ଲକ୍ଷ୍ୟ ବର୍ଣ୍ଣନା କରି ବାପାଙ୍କ ନିକଟକୁ ପତ୍ର', month: 'ଡିସେମ୍ବର ୨୦୨୬ (Dec)', exam: 'UT-4', topics: 'ତୁମ ଜୀବନର ଲକ୍ଷ୍ୟ ବର୍ଣ୍ଣନା କରି ବାପାଙ୍କ ନିକଟକୁ ପତ୍ର ଲେଖ ।' },
      { id: 'od-l9', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ଦରଖାସ୍ତ: ଅଞ୍ଚଳରେ ସ୍ୱାସ୍ଥ୍ୟକେନ୍ଦ୍ର ପ୍ରତିଷ୍ଠା ନିମନ୍ତେ ବିଭାଗୀୟ ମନ୍ତ୍ରୀଙ୍କୁ ଦରଖାସ୍ତ', month: 'ଜାନୁଆରୀ ୨୦୨୭ (Jan)', exam: 'Annual', topics: 'ତୁମ ଅଞ୍ଚଳରେ ଏକ ସ୍ୱାସ୍ଥ୍ୟକେନ୍ଦ୍ର ପ୍ରତିଷ୍ଠା ନିମନ୍ତେ ବିଭାଗୀୟ ମନ୍ତ୍ରୀଙ୍କ ନିକଟକୁ ଦରଖାସ୍ତ ଲେଖ ।' },
      { id: 'od-l10', group: 'ଦରଖାସ୍ତ ଓ ପତ୍ର ଲିଖନ (Applications & Letters)', title: 'ପତ୍ର ଲିଖନ: ପରୀକ୍ଷା ପ୍ରସ୍ତୁତି ବର୍ଣ୍ଣନା କରି ସାଙ୍ଗ ନିକଟକୁ ପତ୍ର', month: 'ଫେବୃଆରୀ ୨୦୨୭ (Feb)', exam: 'Annual', topics: 'ତୁମେ ପରୀକ୍ଷା ନିମନ୍ତେ ନିଜକୁ କିପରି ପ୍ରସ୍ତୁତ କରୁଛ ବର୍ଣ୍ଣନା କରି ସାଙ୍ଗ ନିକଟକୁ ପତ୍ର ଲେଖ ।' }
    ]
  },

  /* ========================================================================
     3. MATHEMATICS (Code-041)
     ======================================================================== */
  {
    id: 'maths',
    name: 'Mathematics (Code-041)',
    shortName: 'Mathematics',
    code: 'Code 041',
    textbook: 'GANITA MANJARI',
    accentHex: '#1d4ed8',
    accentDarkHex: '#60a5fa',
    markingScheme: [
      { label: 'Number System', marks: '9%' },
      { label: 'Algebra (Polynomials, AP/GP, Identities, Linear Eq.)', marks: '25%' },
      { label: "Coordinate & Euclid's Geometry", marks: '12%' },
      { label: 'Geometry (Lines, Triangles, 4-gons, Circles)', marks: '25%' },
      { label: 'Mensuration (Area, Perimeter, Surface Area & Vol.)', marks: '17%' },
      { label: 'Statistics & Probability', marks: '12%' }
    ],
    chapters: [
      // Number Systems
      { id: 'm-1', group: 'Number Systems', title: 'Number System', month: '18 Jun – 05 Jul 2026', exam: 'UT-1', weight: '9%', topics: 'Rational numbers, representation on number line, density & proof, finding rationals between two rationals, decimal representation, irrational numbers, proof of irrationality of √2 and √3, square root spiral.' },

      // Algebra
      { id: 'm-2', group: 'Algebra', title: 'Introduction to Polynomials', month: '10 Jul – 24 Jul 2026', exam: 'UT-2', weight: '6%', topics: 'Algebraic expressions, definition & degree of polynomial, linear polynomials & applications, linear patterns, linear growth & decay, linear relationships, slope and y-intercept of y = ax + b.' },
      { id: 'm-3', group: 'Algebra', title: 'Sequences and Progressions (Part 1: AP)', month: '25 Jul – 03 Aug 2026', exam: 'UT-2', weight: '6% (AP+GP)', topics: 'Introduction to sequences, explicit/general rule, recursive rule, Arithmetic Progressions (AP): nth term, visualising AP, practical contexts, sum of first n natural numbers.' },
      { id: 'm-4', group: 'Algebra', title: 'Sequences and Progressions (Part 2: GP)', month: '08 Aug – 15 Aug 2026', exam: 'Half-Yearly', topics: 'Geometric Progressions (GP): nth term, visualising GP, practical contexts, applications of GP in fractals, Tower of Hanoi puzzle.' },
      { id: 'm-5', group: 'Algebra', title: 'Exploring Algebraic Identities', month: '16 Aug – 31 Aug 2026', exam: 'Half-Yearly', weight: '6%', topics: 'Revisiting algebraic identities, visualising with geometrical models, factorisation using identities, quadratic factorisation (with & without algebra tiles), finding new identities, simplifying rational expressions.' },
      { id: 'm-6', group: 'Algebra', title: 'Linear Equations in Two Variables', month: '01 Sep – 17 Sep 2026', exam: 'Half-Yearly', weight: '7%', topics: 'Practical examples, graphical solution, slope-intercept form, restricted graphs, pair of linear equations, graphical method, consistency & inconsistency, substitution and elimination methods.' },

      // Coordinate & Euclid's Geometry
      { id: 'm-7', group: "Coordinate & Euclid's Geometry", title: 'Coordinate Geometry', month: '18 Sep – 26 Sep 2026', exam: 'Half-Yearly', weight: '6%', topics: 'Brief history of coordinate geometry, 2-D Cartesian coordinate system, distance between two points, midpoint of a line-segment in 2-D plane.' },
      { id: 'm-8', group: "Coordinate & Euclid's Geometry", title: "Introduction to Euclid's Geometry: Axioms and Postulates", month: '27 Sep – 04 Oct 2026', exam: 'Half-Yearly', weight: '6%', topics: "History of geometry, constructing a square with a given side (Baudhayana's Sulbasutras), discovering Euclid's definitions, axioms of measurement and rules for geometric objects." },

      // Geometry
      { id: 'm-9', group: 'Geometry', title: 'Lines and Angles', month: '27 Oct – 02 Nov 2026', exam: 'UT-3', weight: '6%', topics: 'Rays and angles, measures of angles, intersecting lines & angles, pairs of angles, theorems and examples on intersecting and parallel lines.' },
      { id: 'm-10', group: 'Geometry', title: 'Triangles: Congruence Theorems', month: '03 Nov – 14 Nov 2026', exam: 'UT-3', weight: '6%', topics: 'Practical applications of triangles, proofs of conditions of congruence of triangles, theorems on triangles, propositions & converse, application problems.' },
      { id: 'm-11', group: 'Geometry', title: '4-gons (Quadrilaterals)', month: '15 Nov – 01 Dec 2026', exam: 'UT-3', weight: '6%', topics: 'Properties of parallelograms, important theorems & proofs, Midpoint theorem and its applications, central symmetry in parallelograms.' },
      { id: 'm-12', group: 'Geometry', title: 'Circles', month: '06 Dec – 16 Dec 2026', exam: 'UT-4', weight: '7%', topics: 'Practical uses, centre/diameter/radius, chords & angles they subtend, midpoints & perpendicular bisectors of chords, distance of chords from centre, subtended angles by an arc, cyclicity of points.' },

      // Mensuration
      { id: 'm-13', group: 'Mensuration', title: 'Mensuration: Area and Perimeter (Part 1: Perimeter & Arc)', month: '17 Dec – 22 Dec 2026', exam: 'UT-4', weight: '9% (Area+Perim)', topics: 'Perimeter of shapes, perimeter of a circle (Introduction to Pi and its irrationality), length of an arc.' },
      { id: 'm-14', group: 'Mensuration', title: 'Mensuration: Area and Perimeter (Part 2: Areas & Formulae)', month: '01 Jan – 07 Jan 2027', exam: 'UT-4', topics: "Area of rectangles, parallelograms, triangles; Heron's formula; Squaring a rectangle (Baudhayana's Sulbasutras); Area of circle derivation & sector; Brahmagupta's formula for cyclic 4-gon; Heron's formula as special case." },
      { id: 'm-15', group: 'Mensuration', title: 'Mensuration: Surface Area and Volume', month: '08 Jan – 19 Jan 2027', exam: 'UT-4', weight: '8%', topics: 'Surface areas and volumes of spheres (including hemispheres) and right circular cones.' },

      // Statistics & Probability
      { id: 'm-16', group: 'Statistics & Probability', title: 'Statistics', month: '26 Jan – 04 Feb 2027', exam: 'Annual', weight: '6%', topics: 'Graphical representation of data, measures of central tendency.' },
      { id: 'm-17', group: 'Statistics & Probability', title: 'Introduction to Probability', month: '05 Feb – 13 Feb 2027', exam: 'Annual', weight: '6%', topics: 'Concept of probability and randomness, probability scale, empirical probability, theoretical probability (sample space & events), tree diagrams and tables.' }
    ],
    bonusActivities: [
      '1. Construct a square-root spiral.',
      '2. Represent some irrational numbers on the number line.',
      '3. Verify algebraic identity: (a + b)² = a² + 2ab + b².',
      '4. Verify algebraic identity: (a - b)² = a² - 2ab + b².',
      '5. Verify algebraic identity: a² - b² = (a + b)(a - b).',
      '6. Verify algebraic identity: (a + b + c)² = a² + b² + c² + 2ab + 2bc + 2ca.',
      '7. Verify algebraic identity: (a + b)³ = a³ + b³ + 3ab(a + b).',
      '8. Verify algebraic identity: (a - b)³ = a³ - b³ - 3ab(a - b).',
      '9. Verify algebraic identity: a³ + b³ = (a + b)(a² - ab + b²).',
      '10. Verify algebraic identity: a³ - b³ = (a - b)(a² + ab + b²).',
      '11. Find abscissae and ordinates of points in a Cartesian plane.',
      '12. Find a hidden picture by plotting and joining points with given coordinates.',
      '13. Verify intersecting line angle properties (vertically opposite, linear pair, 360°).',
      '14. Verify criteria for congruency of triangles using triangle cut-outs.',
      '15. Verify that the sum of angles of a triangle is 180°.',
      '16. Verify exterior angle property of a triangle.',
      '17. Verify experimentally that the sum of angles of a quadrilateral is 360°.',
      '18. Verify that in a triangle, the longer side has the greater angle opposite to it.',
      '19. Verify parallelograms on the same base and between same parallels are equal in area.',
      '20. Verify triangles on the same base and between same parallels are equal in area.',
      '21. Verify ratio of areas of parallelogram & triangle on same base/parallels is 2:1.',
      '22. Verify angle subtended by an arc at centre is double angle at remaining circle.',
      '23. Verify angles in the same segment of a circle are equal.',
      '24. Verify opposite angles of a cyclic quadrilateral are supplementary.',
      '25. Find the formula for the area of a trapezium experimentally.',
      '26. Form a cube and find the formula for its surface area experimentally.',
      '27. Form a cuboid and find the formula for its surface area experimentally.',
      '28. Form a cone from a sector of a circle and find its curved surface area.',
      '29. Find relationship among volumes of cone, hemisphere & cylinder (equal r, h).',
      '30. Repeat/verify volume relationship of cone, hemisphere & cylinder.',
      '31. Obtain the formula for the surface area of a sphere.',
      '32. Draw histograms for classes of equal widths and varying widths.',
      "33. Experimental probability of unit's digits of telephone numbers on a random page.",
      '34. Experimental probability of each outcome of a die thrown a large number of times.'
    ],
    bonusProjects: [
      '1. ARYABHAT – The Mathematician and Astronomer',
      '2. Surface Area and Volume of Cuboids',
      '3. Golden rectangle and Golden ratio',
      "4. π – World's most mysterious number",
      "5. Develop Heron's formulae for area of a triangle",
      '6. Story of π',
      '7. Development of Number Systems with their needs',
      '8. Chronology of Indian Mathematicians with their contributions',
      '9. Chronological development of solution of quadratic equations',
      '10. Development of Formula for the area of a cyclic quadrilateral',
      '11. Pythagoras Theorem – Proofs other than given in textbook',
      '12. Extensions of Pythagoras Theorem',
      '13. Rectangle of given perimeter (max area) & given area (least perimeter)',
      '14. Knowledge and classification of solid figures (surface areas & volumes)',
      '15. Sum of the exterior angles of a polygon taken in an order',
      '16. Generation of Pythagorean triplets',
      '17. Magic squares',
      '18. Cuboids of given surface area (max volume) & given volume (least surface area)',
      '19. Mathematical designs and patterns',
      '20. Indian Mathematicians and their contributions',
      '21. Prepare a list of quotations on mathematics',
      '22. Ramanujan number (1729)',
      '23. Mathematical Crosswords',
      '24. Application of Geometry in day-to-day life',
      '25. Application of Algebra in day-to-day life',
      '26. Application of Mensuration in day-to-day life'
    ]
  },

  /* ========================================================================
     4. SCIENCE
     ======================================================================== */
  {
    id: 'science',
    name: 'Science',
    shortName: 'Science',
    code: 'Science',
    textbook: 'EXPLORATION',
    accentHex: '#047857',
    accentDarkHex: '#34d399',
    markingScheme: [
      { label: 'Unit I: World of Living (Ch 2, 3, 11, 12)', marks: '27 Marks' },
      { label: 'Unit II: Matter – Its Nature & Behaviour (Ch 5, 8, 9)', marks: '25 Marks' },
      { label: 'Unit III: Motion, Force, Work & Sound (Ch 4, 6, 7, 10)', marks: '23 Marks' },
      { label: 'Unit IV: Earth as a System (Ch 13)', marks: '5 Marks' },
      { label: 'Internal Assessment', marks: '20 Marks' }
    ],
    chapters: [
      // Intro
      { id: 'sci-1', group: 'Introduction', title: 'Chapter 01: Exploration', month: '18 Jun – 30 Jun 2026', exam: 'UT-1', topics: 'Entering the world of Secondary science, introduction to scientific thinking and learning methods.' },

      // Unit I: World of Living
      { id: 'sci-2a', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 02: CELL (Part 1 – Basics & Key Organelles)', month: '18 Jun – 02 Jul 2026', exam: 'UT-1', topics: 'Discovery of cell, plant & animal cells, prokaryotic & eukaryotic cells, structural & functional unit of life; Structure and function of nucleus and mitochondria.' },
      { id: 'sci-2b', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 02: CELL (Part 2 – Organelles, Division & Cancer)', month: '10 Jul – 31 Jul 2026', exam: 'UT-2', topics: 'Chloroplast, endoplasmic reticulum, vacuoles, plasma membrane, cell wall, permeability of cell membranes, cellular division and cancer, recent advancements in cell biology.' },
      { id: 'sci-3a', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 03: Tissues in Action (Part 1 – Plant Meristematic Tissues)', month: '08 Aug – 31 Aug 2026', exam: 'Half-Yearly', topics: 'Introduction & importance, level of organization in living organisms, types of plant tissues, meristematic tissues (types and function).' },
      { id: 'sci-3b', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 03: Tissues in Action (Part 2 – Permanent & Animal Tissues)', month: '01 Sep – 29 Sep 2026', exam: 'Half-Yearly', topics: 'Permanent tissues (types, structure & function), Animal tissues overview: epithelial, connective, muscular and nervous tissues.' },
      { id: 'sci-3c', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 03: Tissues in Action (Part 3 – Musculoskeletal System)', month: '27 Oct – 31 Oct 2026', exam: 'UT-3', topics: 'Elementary idea of musculoskeletal system, care of musculoskeletal system, injuries, postural care, nutrition and exercise.' },
      { id: 'sci-11a', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 11: Reproduction (Part 1 – Asexual Reproduction)', month: '02 Nov – 27 Nov 2026', exam: 'UT-3', topics: 'Introduction to different forms of reproduction (sexual & asexual), types of asexual reproduction with examples.' },
      { id: 'sci-11b', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 11: Reproduction (Part 2 – Sexual Reproduction & Health)', month: '07 Dec – 16 Jan 2027', exam: 'UT-4', topics: 'Sexual reproduction in flowering plants (flower parts, pollination, fertilization, seed dispersal); Sexual reproduction in humans (reproductive systems, gametes, fertilization, pregnancy, embryo, menstrual cycle, reproductive health, hygiene, birth control).' },
      { id: 'sci-12a', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 12: Diversity (Part 1 – Five Kingdoms)', month: '27 Jan – 30 Jan 2027', exam: 'Annual', topics: 'Importance of classification, five kingdoms and their key features with examples.' },
      { id: 'sci-12b', group: 'Unit I: World of Living (27 Marks)', title: 'Chapter 12: Diversity (Part 2 – Divisions, Nomenclature & Viruses)', month: '01 Feb – 09 Feb 2027', exam: 'Annual', topics: 'Major division of animals and plants, binomial nomenclature, acellular entities: viruses.' },

      // Unit II: Matter - Its Nature and Behaviour
      { id: 'sci-5a', group: 'Unit II: Matter – Its Nature & Behaviour (25 Marks)', title: 'Chapter 05: Exploring Mixtures and Their Separation (Part 1 – Mixtures & Concentration)', month: '18 Jun – 02 Jul 2026', exam: 'UT-1', topics: 'Homogeneous & heterogeneous mixtures, solutions, suspensions, colloids & properties; Concentration of solutions (mass by mass %, mass by volume %, volume by volume %).' },
      { id: 'sci-5b', group: 'Unit II: Matter – Its Nature & Behaviour (25 Marks)', title: 'Chapter 05: Exploring Mixtures and Their Separation (Part 2 – Separation Techniques)', month: '10 Jul – 31 Jul 2026', exam: 'UT-2', topics: 'Separation techniques based on physical properties: crystallisation, distillation, paper chromatography, centrifugation and coagulation.' },
      { id: 'sci-8a', group: 'Unit II: Matter – Its Nature & Behaviour (25 Marks)', title: 'Chapter 08: Journey Inside the Atom (Part 1 – Atomic Models)', month: '08 Aug – 31 Aug 2026', exam: 'Half-Yearly', topics: "Atoms as basic units of elements, sub-atomic particles, Atomic models: Thomson's, Rutherford's and Bohr's models." },
      { id: 'sci-8b', group: 'Unit II: Matter – Its Nature & Behaviour (25 Marks)', title: 'Chapter 08: Journey Inside the Atom (Part 2 – Electronic Config & Isotopes)', month: '01 Sep – 29 Sep 2026', exam: 'Half-Yearly', topics: 'Distribution of electrons (up to 18 elements), symbols, valency as combining capacity, atomic number, mass number, isotopes, isobars.' },
      { id: 'sci-9a', group: 'Unit II: Matter – Its Nature & Behaviour (25 Marks)', title: "Chapter 09: Atomic Foundation of Matter (Part 1 – Laws & Dalton's Theory)", month: '27 Oct – 31 Oct 2026', exam: 'UT-3', topics: "Law of conservation of mass, Law of constant proportion, Dalton's Atomic theory." },
      { id: 'sci-9b', group: 'Unit II: Matter – Its Nature & Behaviour (25 Marks)', title: 'Chapter 09: Atomic Foundation of Matter (Part 2 – Molecules & Ions)', month: '02 Nov – 27 Nov 2026', exam: 'UT-3', topics: 'Molecules of elements, molecules of covalent compounds & properties, Ions, Ionic compounds & their properties.' },
      { id: 'sci-9c', group: 'Unit II: Matter – Its Nature & Behaviour (25 Marks)', title: 'Chapter 09: Atomic Foundation of Matter (Part 3 – Formulae & Mass)', month: '07 Dec – 16 Jan 2027', exam: 'UT-4', topics: 'Writing chemical formulae, Molecular mass, Formula unit mass.' },

      // Unit III: Motion, Force, Work and Sound
      { id: 'sci-4a', group: 'Unit III: Motion, Force, Work & Sound (23 Marks)', title: 'Chapter 04: Motion (Part 1 – Velocity, Acceleration & Graphs)', month: '18 Jun – 30 Jun 2026', exam: 'UT-1', topics: 'Displacement, velocity, acceleration, graphical representation of straight-line motion (constant velocity & constant acceleration).' },
      { id: 'sci-4b', group: 'Unit III: Motion, Force, Work & Sound (23 Marks)', title: 'Chapter 04: Motion (Part 2 – Kinematic Equations & Circular Motion)', month: '10 Jul – 31 Jul 2026', exam: 'UT-2', topics: 'Kinematic equations for straight-line motion with constant acceleration (graphical method), elementary idea of uniform circular motion.' },
      { id: 'sci-6', group: 'Unit III: Motion, Force, Work & Sound (23 Marks)', title: 'Chapter 06: Force and Laws of Motion', month: '08 Aug – 31 Aug 2026', exam: 'Half-Yearly', topics: "Force, balanced and unbalanced forces, Newton's laws of motion (1st law, 2nd law & 3rd law)." },
      { id: 'sci-7a', group: 'Unit III: Motion, Force, Work & Sound (23 Marks)', title: 'Chapter 07: Work, Energy and Simple Machines (Part 1 – Work & Energy)', month: '01 Sep – 29 Sep 2026', exam: 'Half-Yearly', topics: 'Concept of work, work done by a constant force, Work-Energy Theorem, mechanical energy (kinetic & potential), conversion & conservation of energy.' },
      { id: 'sci-7b', group: 'Unit III: Motion, Force, Work & Sound (23 Marks)', title: 'Chapter 07: Work, Energy and Simple Machines (Part 2 – Power & Simple Machines)', month: '02 Nov – 27 Nov 2026', exam: 'UT-3', topics: 'Power, simple machines and their mechanical advantages (pulley, inclined plane, lever).' },
      { id: 'sci-10a', group: 'Unit III: Motion, Force, Work & Sound (23 Marks)', title: 'Chapter 10: Sound (Part 1 – Sound Waves & Characteristics)', month: '07 Dec – 16 Jan 2027', exam: 'UT-4', topics: 'Production & propagation of sound (longitudinal wave), graphical representation, wavelength, frequency, time period, amplitude, intensity, speed, pitch, loudness.' },
      { id: 'sci-10b', group: 'Unit III: Motion, Force, Work & Sound (23 Marks)', title: 'Chapter 10: Sound (Part 2 – Media & Reflection of Sound)', month: '27 Jan – 30 Jan 2027', exam: 'Annual', topics: 'Propagation of sound in different media (solid, liquid), reflection of sound (echo, reverberation, echolocation).' },

      // Unit IV: Earth as a System
      { id: 'sci-13', group: 'Unit IV: Earth as a System (5 Marks)', title: 'Chapter 13: Earth as a System – Energy, Matter, and Life', month: '01 Feb – 09 Feb 2027', exam: 'Annual', topics: "Biogeochemical cycles (water, carbon, nitrogen, oxygen), human impact on Earth's system, solar energy interaction & differential heating of Earth, differential warming causing winds." },

      // Practicals
      { id: 'sci-pr1', group: 'Science Practicals', title: 'Practical 1: Study the parts of a compound microscope and their function', month: 'June 2026', exam: 'UT-1', topics: 'Laboratory practical.' },
      { id: 'sci-pr2', group: 'Science Practicals', title: 'Practical 2: Preparation of saturated solution', month: 'June 2026', exam: 'UT-1', topics: 'Laboratory practical.' },
      { id: 'sci-pr3', group: 'Science Practicals', title: 'Practical 3: Separate the components of a mixture containing the elements', month: 'July 2026', exam: 'UT-2', topics: 'Laboratory practical.' },
      { id: 'sci-pr4', group: 'Science Practicals', title: 'Practical 4: Identify the different types of plant tissues', month: 'August 2026', exam: 'Half-Yearly', topics: 'Laboratory practical.' },
      { id: 'sci-pr5', group: 'Science Practicals', title: 'Practical 5: Identify the different types of animal tissues', month: 'September 2026', exam: 'Half-Yearly', topics: 'Laboratory practical.' },
      { id: 'sci-pr6', group: 'Science Practicals', title: 'Practical 6: Verification of law of conservation of mass in a chemical reaction', month: 'October 2026', exam: 'UT-3', topics: 'Laboratory practical.' },
      { id: 'sci-pr7', group: 'Science Practicals', title: 'Practical 7: Identify parenchyma, collenchyma and sclerenchyma tissues in plants', month: 'November 2026', exam: 'UT-3', topics: 'Laboratory practical.' }
    ]
  },

  /* ========================================================================
     5. SOCIAL SCIENCE
     ======================================================================== */
  {
    id: 'social',
    name: 'Social Science',
    shortName: 'Social Science',
    code: 'Social Sci',
    textbook: 'UNDERSTANDING SOCIETY INDIA AND BEYOND (Part-1 & Part-2)',
    accentHex: '#be123c',
    accentDarkHex: '#fb7185',
    markingScheme: [
      { label: 'Unit I: History', marks: '20 Marks' },
      { label: 'Unit II: Geography', marks: '20 Marks' },
      { label: 'Unit III: Political Science', marks: '20 Marks' },
      { label: 'Unit IV: Economics', marks: '20 Marks' },
      { label: 'Internal Assessment (PT 5 + MA 5 + SEA 5 + Portfolio 5)', marks: '20 Marks' }
    ],
    chapters: [
      // Pedagogy
      { id: 'ss-ped1', group: 'Pedagogy / Foundation', title: 'Chapter 1 (Part-1): Understanding Social Science', month: 'July 2026', exam: 'UT-2', topics: 'Included in Periodic Test-2, Half-Yearly & Annual Examination.' },

      // Unit I: History
      { id: 'ss-h1', group: 'Unit I: History (20 Marks)', title: 'Chapter 4 (Part-1): Early Humans and Beginning of Civilization', month: 'July – August 2026', exam: 'UT-2', topics: 'Included in Periodic Test-2, Half-Yearly & Annual Examination.' },
      { id: 'ss-h2', group: 'Unit I: History (20 Marks)', title: 'Chapter 5 (Part-1): State and Society up to 1000 CE', month: 'December 2026', exam: 'UT-4', topics: 'Included in Periodic Test-4 & Annual Examination.' },
      { id: 'ss-h3', group: 'Unit I: History (20 Marks)', title: 'Chapter 3 (Part-2): Resistance and Resilience (1000–1700 CE)', month: 'January 2027', exam: 'Annual', topics: 'Included in Annual Examination.' },

      // Unit II: Geography
      { id: 'ss-g1', group: 'Unit II: Geography (20 Marks)', title: "Chapter 2 (Part-1): Shaping of the Earth's Surface", month: 'August 2026', exam: 'Half-Yearly', topics: 'Included in Half-Yearly & Annual Examination.' },
      { id: 'ss-g2', group: 'Unit II: Geography (20 Marks)', title: 'Chapter 3 (Part-1): Atmosphere and Climate', month: 'October – November 2026', exam: 'UT-3', topics: 'Included in Periodic Test-3 & Annual Examination.' },
      { id: 'ss-g3', group: 'Unit II: Geography (20 Marks)', title: 'Chapter 1 (Part-2): Oceans and Life', month: 'December 2026', exam: 'UT-4', topics: 'Included in Periodic Test-4 & Annual Examination.' },
      { id: 'ss-g4', group: 'Unit II: Geography (20 Marks)', title: 'Chapter 2 (Part-2): Life on Earth', month: 'February 2027', exam: 'Annual', topics: 'Included in Annual Examination.' },

      // Unit III: Political Science
      { id: 'ss-p1', group: 'Unit III: Political Science (20 Marks)', title: 'Chapter 6 (Part-1): Democracy', month: 'August 2026', exam: 'Half-Yearly', topics: 'Included in Half-Yearly & Annual Examination.' },
      { id: 'ss-p2a', group: 'Unit III: Political Science (20 Marks)', title: 'Chapter 7 (Part-1): Elections — Part 1 (Page 161–166 till Delimitation Commission)', month: 'November 2026', exam: 'UT-3', topics: 'Included in Periodic Test-3 & Annual Examination.' },
      { id: 'ss-p2b', group: 'Unit III: Political Science (20 Marks)', title: 'Chapter 7 (Part-1): Elections — Part 2 (Page 166 to last page)', month: 'Nov – Dec 2026', exam: 'UT-4', topics: 'Included in Periodic Test-4 & Annual Examination.' },
      { id: 'ss-p3', group: 'Unit III: Political Science (20 Marks)', title: 'Chapter 4 (Part-2): Governance and Public Policy', month: 'January 2027', exam: 'Annual', topics: 'Included in Annual Examination.' },

      // Unit IV: Economics
      { id: 'ss-e1', group: 'Unit IV: Economics (20 Marks)', title: 'Chapter 8 (Part-1): Building Blocks in Economics: The Problem of Choice', month: 'September 2026', exam: 'Half-Yearly', topics: 'Included in Half-Yearly & Annual Examination.' },
      { id: 'ss-e2', group: 'Unit IV: Economics (20 Marks)', title: 'Chapter 9 (Part-1): The Price Puzzle: What drives the market', month: 'November 2026', exam: 'UT-4', topics: 'Included in Periodic Test-4 & Annual Examination.' },
      { id: 'ss-e3', group: 'Unit IV: Economics (20 Marks)', title: 'Chapter 5 (Part-2): Managing your Personal Finances', month: 'February 2027', exam: 'Annual', topics: 'Included in Annual Examination.' },
      { id: 'ss-e4', group: 'Unit IV: Economics (20 Marks)', title: 'Chapter 6 (Part-2): From ideas to Startups', month: 'February 2027', exam: 'Annual', topics: 'Included in Annual Examination.' }
    ]
  },

  /* ========================================================================
     6. INFORMATION TECHNOLOGY
     ======================================================================== */
  {
    id: 'it',
    name: 'Information Technology',
    shortName: 'Info. Tech (IT)',
    code: 'IT 402',
    textbook: 'DOMESTIC DATA ENTRY OPERATOR',
    accentHex: '#6d28d9',
    accentDarkHex: '#a78bfa',
    markingScheme: [
      { label: 'Part-A: Employability Skills (Theory)', marks: '10 Marks' },
      { label: 'Part-B: Subject Specific Skills (Theory)', marks: '40 Marks' },
      { label: 'Part-C: Practical Work (Exam 15 + Written 10 + Viva 10)', marks: '35 Marks' },
      { label: 'Part-D: Project Work / Field Visit (File 10 + Viva 5)', marks: '15 Marks' }
    ],
    chapters: [
      // Part-A: Employability Skills
      { id: 'it-a1a', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 1: Communication Skills-I (Sessions 1 to 5)', month: 'April 2026', exam: 'UT-1', weight: '2 Marks (Unit 1)', topics: 'Employability Skills — Communication Skills Sessions 1–5.' },
      { id: 'it-a1b', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 1: Communication Skills-I (Sessions 5 to 10)', month: 'June 2026', exam: 'UT-1', topics: 'Employability Skills — Communication Skills Sessions 5–10.' },
      { id: 'it-a2', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 2: Self-Management Skills-I (Sessions 1 to 6)', month: 'July 2026', exam: 'UT-1', weight: '3 Marks', topics: 'Employability Skills — Self-Management Skills Sessions 1–6.' },
      { id: 'it-a3a', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 3: ICT Skills-I (Sessions 1 to 6)', month: 'August 2026', exam: 'UT-2', weight: '1 Mark (Unit 3)', topics: 'Employability Skills — ICT Skills Sessions 1–6.' },
      { id: 'it-a3b', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 3: ICT Skills-I (Sessions 7 to 12)', month: 'September 2026', exam: 'Half-Yearly', topics: 'Employability Skills — ICT Skills Sessions 7–12.' },
      { id: 'it-a4a', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 4: Entrepreneurial Skills-I (Sessions 1 to 3)', month: 'October 2026', exam: 'Half-Yearly', weight: '3 Marks (Unit 4)', topics: 'Employability Skills — Entrepreneurial Skills Sessions 1–3.' },
      { id: 'it-a4b', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 4: Entrepreneurial Skills-I (Sessions 4 to 7)', month: 'November 2026', exam: 'UT-3', topics: 'Employability Skills — Entrepreneurial Skills Sessions 4–7.' },
      { id: 'it-a5a', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 5: Green Skills-I (Sessions 1 & 2)', month: 'December 2026', exam: 'UT-3', weight: '1 Mark (Unit 5)', topics: 'Employability Skills — Green Skills Sessions 1 & 2.' },
      { id: 'it-a5b', group: 'Part-A: Employability Skills (10 Marks)', title: 'Unit 5: Green Skills-I (Session 3)', month: 'January 2027', exam: 'UT-4', topics: 'Employability Skills — Green Skills Session 3.' },

      // Part-B: Subject Specific Skills
      { id: 'it-b1', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 1: Introduction to IT–ITeS Industry', month: 'April 2026', exam: 'UT-1', weight: '4 Marks', topics: 'Theory (5 periods) + Practical/Project (6 periods).' },
      { id: 'it-b2a', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 2: Data Entry and Keyboarding Skills (Part 1)', month: 'June 2026', exam: 'UT-1', weight: '6 Marks (Unit 2)', topics: 'Initial sessions & keyboarding practice (June).' },
      { id: 'it-b2b', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 2: Data Entry and Keyboarding Skills (Part 2)', month: 'July 2026', exam: 'UT-1', topics: 'Continuation & practical assessment (July).' },
      { id: 'it-b3a', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 3: Digital Documentation (Part 1)', month: 'August 2026', exam: 'UT-2', weight: '10 Marks (Unit 3)', topics: 'Word processing & documentation skills (August).' },
      { id: 'it-b3b', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 3: Digital Documentation (Part 2)', month: 'September 2026', exam: 'Half-Yearly', topics: 'Advanced formatting & practicals (September).' },
      { id: 'it-b4a', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 4: Electronic Spreadsheet (Part 1)', month: 'October 2026', exam: 'Half-Yearly', weight: '10 Marks (Unit 4)', topics: 'Spreadsheet basics & operations (October).' },
      { id: 'it-b4b', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 4: Electronic Spreadsheet (Part 2)', month: 'November 2026', exam: 'UT-3', topics: 'Formulas, charts & practicals (November).' },
      { id: 'it-b4c', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 4: Electronic Spreadsheet (Part 3)', month: 'December 2026', exam: 'UT-3', topics: 'Completion & practical evaluation (December).' },
      { id: 'it-b5', group: 'Part-B: Subject Specific Skills (40 Marks)', title: 'Unit 5: Digital Presentation', month: 'January 2027', exam: 'UT-4', weight: '10 Marks', topics: 'Creating and formatting digital presentations (January).' },

      // Part-C & Part-D: Practical & Project
      { id: 'it-c1', group: 'Part-C: Practical Work (35 Marks)', title: 'Practical Examination (15 Marks)', month: 'Feb – Mar 2027', exam: 'Annual', weight: '15 Marks', topics: 'Hands-on computer practical assessment.' },
      { id: 'it-c2', group: 'Part-C: Practical Work (35 Marks)', title: 'Practical Written Test (10 Marks)', month: 'Feb – Mar 2027', exam: 'Annual', weight: '10 Marks', topics: 'Written practical test.' },
      { id: 'it-c3', group: 'Part-C: Practical Work (35 Marks)', title: 'Practical Viva Voce (10 Marks)', month: 'Feb – Mar 2027', exam: 'Annual', weight: '10 Marks', topics: 'Oral viva voce on practical work.' },
      { id: 'it-d1', group: 'Part-D: Project Work / Field Visit (15 Marks)', title: 'Practical File / Student Portfolio (10 Marks)', month: 'Feb – Mar 2027', exam: 'Annual', weight: '10 Marks', topics: 'Completed practical file / student portfolio.' },
      { id: 'it-d2', group: 'Part-D: Project Work / Field Visit (15 Marks)', title: 'Project Viva Voce (5 Marks)', month: 'Feb – Mar 2027', exam: 'Annual', weight: '5 Marks', topics: 'Oral viva voce on project work / field visit.' }
    ]
  }
];
