export const JOURNAL_META = {
  title: 'Research Journal of Homoeopathy (RJH)',
  subtitle: 'A Monthly Peer-Reviewed e-Journal of Classical Homoeopathy & Clinical Research',
  shortTag: 'RJH • Monthly e-Journal',
  coverImage: '/images/journal/rjh-vol1-issue1-cover.jpg',
  url: 'https://drrajeshpathak.com/journal',
  publisher: 'Dr. Rajesh Pathak Publications, Surat, Gujarat, India',
  editorInChief: 'Dr. Rajesh Pathak, M.D. (Homoeopath)',
  editorDesignation: 'Assistant Professor — Research Methodology & Biostatistics (CDPCHM, Surat) • 18+ Yrs Clinical Experience',
  frequency: 'Monthly Digital Publication (12 Issues / Year)',
  currentIssue: {
    volume: 'Volume 1',
    issue: 'Issue 1',
    monthYear: 'December 2026',
    theme: 'Psychosomatic Etiology, Chronic Cellular Inflammation & Organon-Guided Clinical Prescribing',
    publishedDate: '12 December 2026',
  },
}

export const JOURNAL_ARTICLES = [
  {
    id: 'rj-01',
    type: 'Original Clinical Perspective',
    pages: 'pp. 01–06',
    title: 'Obesity as Chronic Low-Grade Cellular Inflammation (TNF-α, IL-6, CRP): Pathways to Blood-Brain Barrier Disruption & Neuro-Degeneration',
    authors: 'Dr. Rajesh Pathak, M.D. (Homoeopath)',
    abstract:
      'Adipose tissue functions as a metabolically active endocrine organ continuously secreting pro-inflammatory cytokines (TNF-α, IL-6, CRP). When paired with insulin resistance, chronic systemic inflammation compromises the blood-brain barrier, triggers microglial hyperactivation, and accelerates silent neuronal loss—clinically manifesting as brain fog, depression, dementia, Parkinsonism, and Alzheimer pathology. This review outlines constitutional homoeopathic & metabolic interventions.',
    keywords: ['Obesity', 'Cellular Inflammation', 'TNF-alpha', 'Microglia', 'Neuro-Degeneration', 'Organon'],
    blogSlug: 'obesity-chronic-inflammation-neurodegeneration-brain-health',
  },
  {
    id: 'rj-02',
    type: 'Biochemical & Miasmatic Study',
    pages: 'pp. 07–12',
    title: 'Hypothyroidism as Cellular ATP Energy Deficiency: Role of Calcarea Phosphorica 6X & Constitutional Homoeopathic Axis Regulation',
    authors: 'Dr. Rajesh Pathak, M.D. (Homoeopath)',
    abstract:
      'Analyzes hypothyroidism beyond isolated TSH elevation—focusing on mitochondrial ATP depletion, falling Basal Metabolic Rate (BMR), sluggish neural cognition, and tissue-salt remineralization alongside classical individualization.',
    keywords: ['Hypothyroidism', 'ATP Deficiency', 'Calcarea Phos 6X', 'BMR', 'Classical Homoeopathy'],
    blogSlug: 'thyroid-metabolic-imbalance-energy-deficiency-homeopathy',
  },
  {
    id: 'rj-03',
    type: 'Organon Methodology Paper (§210–230 & §153)',
    pages: 'pp. 13–19',
    title: 'The Subconscious Simillimum: Isolating Single-Word Deep-Seated Core Feelings in 243 Classical Remedies for Chronic Psychosomatic Illness',
    authors: 'Dr. Rajesh Pathak, M.D. (Homoeopath)',
    abstract:
      'Presents a reproducible bedside protocol bridging Hahnemannian Aphorisms §9–11, §153, and §210–230: tracing life-situation shocks, isolating a patient’s single-word core feeling, confirming proving facial expression, and cross-verifying 3 prominent mind rubrics.',
    keywords: ['Organon §210–230', 'Aphorism §153', 'Core Feeling', 'Epigenetics', 'Case Taking'],
    bookLink: '/book',
  },
  {
    id: 'rj-04',
    type: 'Clinical Physiology Monograph',
    pages: 'pp. 20–24',
    title: 'Essential Hypertension Viewed as a Defensive Physiological Adjustment Rather Than an Isolated Disease Entity',
    authors: 'Dr. Rajesh Pathak, M.D. (Homoeopath)',
    abstract:
      'Evaluates compensatory arterial pressure elevation under stress, vascular stiffness, and renal strain—contrasting superficial chemical suppression against autonomic & vascular relaxation through constitutional homoeopathic remedies.',
    keywords: ['Hypertension', 'Physiological Adjustment', 'Autonomic Tone', 'Constitutional Care'],
    blogSlug: 'high-blood-pressure-physiological-adjustment-homeopathy',
  },
  {
    id: 'rj-05',
    type: 'Evidence-Based Clinical Case Report',
    featured: true,
    pages: 'pp. 25–33',
    title: 'Expanding the Scope of Homoeopathy in Surgical Cases: An Evidence-Based Clinical Case Report on Non-Diabetic, Non-Healing Foot Ulcer',
    authors: 'Dr. Rajesh Pathak, M.D. (Homoeopathic Repertory), Department of Research Methodology & Biostatistics, CDPCHM, Surat',
    abstract:
      'Chronic non-healing ulcers caused by peripheral arterial insufficiency and poor local hygiene carry substantial morbidity, infection risk, and progression toward gangrene. This clinical case report documents a 40-year-old female (OPD Case #13/2526) presenting with a one-year history of painful, bleeding, non-diabetic foot ulcer unresponsive to prior allopathic hospital therapy. Following Hahnemannian individualization (§210–230), constitutional evaluation, and repertorization via William Boericke’s Repertory (9th Edition), Calcarea Carbonica 0/1 in frequent watery repetition achieved progressive drying, cessation of oozing/pain, and complete clinical recovery within four months (May–September 2025).',
    keywords: [
      'Non-Diabetic Foot Ulcer',
      'Surgical Case Scope',
      'Peripheral Arterial Disease',
      'Calcarea Carbonica 0/1',
      'W. Boericke Repertory',
      'Syphilitic Miasm',
    ],
    fullReport: {
      caseMeta: {
        caseId: 'OPD 13/2526 (Anonymized Clinical Record)',
        patientProfile: '40-Year-Old Female • Service Occupation • Surat',
        opdDate: '05 May 2025',
        completionDate: '05 September 2025 (Recovered)',
        repertoryUsed: 'William Boericke’s Pocket Manual of Homoeopathic Materia Medica & Repertory (9th Edition)',
        miasm: 'Syphilitic Miasm',
        provisionalDiagnosis: 'Chronic Ulcer (Non-Diabetic)',
        differentialDiagnosis: ['Non-Healing Chronic Ulcer', 'Peripheral Arterial Disease Ulcer', 'Risk of Gangrene'],
        finalDiagnosis: 'Non-Diabetic, Non-Surgical Foot Ulcer',
      },
      introduction:
        'Chronic non-healing ulcers—often linked to peripheral arterial impairment, microcirculatory insufficiency, and recurrent secondary contamination—remain a frequent surgical challenge carrying high morbidity and risk of gangrene. Timely medical evaluation is essential to rule out malignancy and deep infection while addressing systemic constitutional susceptibility.',
      presentingComplaints: [
        'Non-healing, chronic foot ulcer persisting for 1 year with periodic pain, burning, and bleeding especially during motion.',
        'Non-diabetic etiology (RBS 110 mg/dl); prior conventional treatment at Civil Hospital yielded no sustained healing.',
        'History of generalized weakness and lethargy dating back ~10 years since childhood (previously took nutritional & iron supplements without complete recovery).',
      ],
      lsmc: {
        location: 'Locomotor system (Foot ulcer)',
        sensation: 'Burning & ulcerative pain',
        modality: 'Aggravation from motion (< motion) & pressure (< pressure)',
        concomitant: 'Constipation; Marked fear of fatal illness / death',
      },
      physicalAndVitals: {
        generalAppearance: 'Well-built; timid, shy, sensitive disposition',
        thermalState: 'Chilly (intolerance to cold); prefers hot-water bath; fan in all seasons',
        desiresAndThirst: 'Desires: Sweet (+++) • Diet: Vegetarian • Thirst: 1–1.5 L/day • Appetite: Regular',
        vitals: 'BP: 120/80 mmHg • Pulse: 72/min • Resp Rate: 22/min • Temp: 98.4°F • SpO2: 99% • RBS: 110 mg/dl',
        systemic: 'CVS: S1 & S2 normal (NAD) • Respiratory: B/L symmetrical chest, air entry clear • GIT: Bowel sounds present • CNS: Conscious, normal reflexes',
      },
      repertoryTable: [
        { symptom: 'Mind — Fear, dread, death, fatal disease, impending evil', chapter: 'Mind', page: '629' },
        { symptom: 'Locomotor system — Feet, ulcer', chapter: 'Locomotor system', page: '928' },
        { symptom: 'Locomotor system — Feet, pain, ulcerative', chapter: 'Locomotor system', page: '924' },
        { symptom: 'Locomotor system — Feet, burning', chapter: 'Locomotor system', page: '925' },
        { symptom: 'Modality — Aggravation from motion on beginning', chapter: 'Modality', page: '1029' },
        { symptom: 'Modality — Aggravation from pressure', chapter: 'Modality', page: '1030' },
      ],
      remediesConsidered: [
        'Calcarea carbonica 2/4 — Selected Simillimum (matches chilly thermal state, timid/shy constitution, fear of fatal disease, sweet+++ desire, ulcerative tendency)',
        'Pulsatilla 4/8',
        'Baryta carbonica 2/4',
        'Kali carbonicum 3/6',
        'Phosphorus 2/6',
      ],
      prescription:
        'Calcarea carbonica 0/1 in watery frequent repetition for 15 days + SL 4 pills for 30 days (avoiding suppression and monitoring via Monarch score).',
      followUps: [
        {
          date: '05 June 2025',
          progress: '1. Ulcer oozing stopped • 2. Pain decreased • 3. Burning reduced • 4. Appetite good • 5. Sleep good • 6. Thirst increased',
          rx: 'Sac Lac 4 pills OD for 30 days',
        },
        {
          date: '05 July 2025',
          progress: 'Symptoms stable as normal; mild residual fear only; appetite, thirst, and sleep good',
          rx: 'Calcarea carb 10M (1 dose) + Sac Lac 4 pills TDS for 30 days',
        },
        {
          date: '05 August 2025',
          progress: 'No physical complaint remaining • No fear • Bowel soft • Appetite, thirst & sleep normal',
          rx: 'Sac Lac 4 pills OD for 30 days; infrequent Calcarea carb 0/1 on observation, followed by SL watch',
        },
        {
          date: '05 September 2025',
          progress: 'All complaints resolved; parameters normal under Monarch score. Outcome: Recovered — conservative observation advised.',
          rx: 'Conservative follow-up & precautionary care',
        },
      ],
      references: [
        'Mehta PJ. Clinical Endocrinology.',
        'Davidson’s Principles and Practice of Medicine.',
        'Boericke W. Pocket Manual of Homoeopathic Materia Medica & Repertory (9th Ed.).',
        'Allen HC. Keynotes and Characteristics with Comparisons.',
        'Kent JT. Lectures on Homoeopathic Materia Medica.',
        'Hahnemann S. Organon of Medicine (6th Edition).',
        'Hering C. Guiding Symptoms / Characteristic Cards.',
        'Nash EB. Expanded Work of Nash.',
        'Tiwari S. Essentials of Repertorization (5th Ed.). Delhi: B. Jain Publishers; 2013.',
        'Siju PV. Reference to Repertories for Homoeopathic Students (1st Ed.). 2007.',
        'Khanaj VR. Repertory Simplified (5th Ed.). Delhi: Indian Books & Periodicals; 2011.',
        'Pal Y. API Textbook of Medicine (9th Ed.).',
        'Golwalla AF. Medicine for Students (22nd Ed.). Mumbai: National Book Depot; 2008.',
        'World Health Organization (WHO) Clinical Documentation Guidelines (May 2023).',
      ],
    },
  },
]

export const SUBMISSION_GUIDELINES = [
  {
    step: '1',
    title: 'Manuscript Categories',
    desc: 'Original clinical case studies (243/classical proving insights), Organon §1–291 philosophical analyses, Materia Medica differentials, and community health / biostatistics surveys.',
  },
  {
    step: '2',
    title: 'Formatting & Citation Standard',
    desc: 'Clean structured abstract (150–250 words), 4–6 keywords, repertory rubric citations (Kent / Boericke / Hering / Synthesis), and clear follow-up timelines (minimum 3 months for chronic cases).',
  },
  {
    step: '3',
    title: 'Peer Review & Monthly Cycle',
    desc: 'Submitted articles undergo editorial & biostatistical methodology verification by Dr. Rajesh Pathak and the academic board prior to monthly e-Journal release.',
  },
  {
    step: '4',
    title: 'Direct Submission Channels',
    desc: 'Email manuscripts in Word (.docx) or PDF format to drrajesh81pathak@gmail.com or coordinate directly via Official Editorial WhatsApp (+91 91069 47508).',
  },
]
