/**
 * A PLUS MATHS CLASS - Verified Question Bank Across All Syllabi & Grades
 * Tracks: 'sinhala-local', 'english-local', 'cambridge', 'edexcel'
 * Grades: '1-5', '6-7', '8-9', '10-11', '12-13'
 */

window.APlusQuizzes = {
  QUESTIONS: [
    // ================= SINHALA MEDIUM (LOCAL) =================
    {
      track: 'sinhala-local', grade: '1-5',
      q: '4,785 යන සංඛ්‍යාවේ 7 ඉලක්කමෙන් නිරූපණය වන ස්ථානීය අගය කීයද?',
      opts: ['7', '70', '700', '7,000'], ans: 2,
      exp: '7 ඉලක්කම ඇත්තේ සියයේ ස්ථානයේ බැවින් අගය 7 × 100 = 700 කි.'
    },
    {
      track: 'sinhala-local', grade: '1-5',
      q: 'සමචතුරස්‍රයක එක් පැත්තක දිග 9 cm නම්, එහි පරිමිතිය කීයද?',
      opts: ['18 cm', '27 cm', '36 cm', '81 cm'], ans: 2,
      exp: 'සමචතුරස්‍රයේ පැති 4 ම සමාන නිසා පරිමිතිය = 9 cm × 4 = 36 cm.'
    },
    {
      track: 'sinhala-local', grade: '1-5',
      q: 'පැය 2 යි මිනිත්තු 35 ක් මිනිත්තු වලින් කීයද?',
      opts: ['125 මිනිත්තු', '145 මිනිත්තු', '155 මිනිත්තු', '235 මිනිත්තු'], ans: 2,
      exp: 'පැය 2 = 2 × 60 = 120 මිනිත්තු. 120 + 35 = මිනිත්තු 155 කි.'
    },
    {
      track: 'sinhala-local', grade: '6-7',
      q: '12 සහ 18 යන සංඛ්‍යා දෙකේ මහා පොදු සාධකය (HCF) කීයද?',
      opts: ['3', '6', '12', '36'], ans: 1,
      exp: '12 හි සාධක: 1, 2, 3, 4, 6, 12. 18 හි සාධක: 1, 2, 3, 6, 9, 18. විශාලතම පොදු සාධකය = 6.'
    },
    {
      track: 'sinhala-local', grade: '6-7',
      q: 'සුළු කරන්න: (−8) + (+13)',
      opts: ['−21', '−5', '+5', '+21'], ans: 2,
      exp: 'වෙනස් ලකුණු ඇති විට වෙනස සොයා විශාල සංඛ්‍යාවේ ලකුණ (+) දමයි: 13 − 8 = +5.'
    },
    {
      track: 'sinhala-local', grade: '6-7',
      q: '3/5 ක් ප්‍රතිශතයක් (%) ලෙස ලියන්න.',
      opts: ['30%', '50%', '60%', '75%'], ans: 2,
      exp: '(3 / 5) × 100% = 3 × 20% = 60%.'
    },
    {
      track: 'sinhala-local', grade: '6-7',
      q: 'x + 9 = 17 නම්, x හි අගය සොයන්න.',
      opts: ['6', '8', '9', '26'], ans: 1,
      exp: 'x = 17 − 9 = 8.'
    },
    {
      track: 'sinhala-local', grade: '8-9',
      q: 'රු. 800 ක භාණ්ඩයකට 15% ක වට්ටමක් ලබා දේ නම්, වට්ටම් මුදල කීයද?',
      opts: ['රු. 80', 'රු. 100', 'රු. 120', 'රු. 680'], ans: 2,
      exp: 'වට්ටම = 800 × (15 / 100) = 8 × 15 = රු. 120.'
    },
    {
      track: 'sinhala-local', grade: '8-9',
      q: 'සෘජුකෝණී ත්‍රිකෝණයක කෙටි පාද 6 cm හා 8 cm නම්, කර්ණයේ දිග කීයද?',
      opts: ['10 cm', '12 cm', '14 cm', '48 cm'], ans: 0,
      exp: 'පයිතගරස් ප්‍රමේයය: c² = 6² + 8² = 36 + 64 = 100 → c = √100 = 10 cm.'
    },
    {
      track: 'sinhala-local', grade: '8-9',
      q: 'y = 5x − 3 සරල රේඛාවේ අනුක්‍රමණය (m) සහ y-අන්තඃඛණ්ඩය (c) කුමක්ද?',
      opts: ['m = 5, c = −3', 'm = −3, c = 5', 'm = 5, c = 3', 'm = −5, c = 3'], ans: 0,
      exp: 'y = mx + c ආකෘතියට සැසඳීමෙන් x හි සංගුණකය m = 5 සහ නියත පදය c = −3 වේ.'
    },
    {
      track: 'sinhala-local', grade: '10-11',
      q: 'x² − 9x + 20 = 0 වර්ගජ සමීකරණයේ මූල (විසඳුම්) මොනවාද?',
      opts: ['x = 4 හෝ x = 5', 'x = −4 හෝ x = −5', 'x = 2 හෝ x = 10', 'x = −4 හෝ x = 5'], ans: 0,
      exp: 'සාධක කැඩීමෙන් (x − 4)(x − 5) = 0 ලැබේ. එබැවින් x = 4 හෝ x = 5.'
    },
    {
      track: 'sinhala-local', grade: '10-11',
      q: 'වෘත්තයක කේන්ද්‍රයේ ආපාත කෝණය 130° නම්, එම චාපය මගින් පරිධියේ ආපාත කෝණය කීයද?',
      opts: ['50°', '65°', '130°', '260°'], ans: 1,
      exp: 'පරිධියේ කෝණය = කේන්ද්‍රයේ කෝණය ÷ 2 = 130° ÷ 2 = 65°.'
    },
    {
      track: 'sinhala-local', grade: '10-11',
      q: 'රු. 25,000 ක ණයකට වාර්ෂික 8% සුළු පොලී අනුපාතය යටතේ වසර 2 ක පොලිය කීයද?',
      opts: ['රු. 2,000', 'රු. 4,000', 'රු. 5,000', 'රු. 29,000'], ans: 1,
      exp: 'I = (P × R × T) / 100 = (25,000 × 8 × 2) / 100 = 250 × 16 = රු. 4,000.'
    },
    {
      track: 'sinhala-local', grade: '10-11',
      q: 'වෘත්ත චතුරස්‍රයක එක් කෝණයක් 112° නම්, ඊට සම්මුඛ කෝණයේ අගය කීයද?',
      opts: ['58°', '68°', '78°', '112°'], ans: 1,
      exp: 'වෘත්ත චතුරස්‍රයක සම්මුඛ කෝණ පරිපූරක වේ (ඓක්‍යය 180°). 180° − 112° = 68°.'
    },
    {
      track: 'sinhala-local', grade: '12-13',
      q: 'f(x) = x³ − 2x + 5 බහුපදය (x − 2) න් බෙදූ විට ශේෂය කීයද?',
      opts: ['5', '7', '9', '13'], ans: 2,
      exp: 'ශේෂ ප්‍රමේයය අනුව ශේෂය = f(2) = 2³ − 2(2) + 5 = 8 − 4 + 5 = 9.'
    },
    {
      track: 'sinhala-local', grade: '12-13',
      q: 'd/dx (4x³ − 5x + 7) හි ව්‍යුත්පන්නය (Derivative) කුමක්ද?',
      opts: ['12x² − 5', '4x² − 5', '12x² + 7', 'x⁴ − 5x'], ans: 0,
      exp: 'බල නීතිය අනුව d/dx(4x³) = 12x², d/dx(−5x) = −5, d/dx(7) = 0. එබැවින් 12x² − 5.'
    },

    // ================= ENGLISH MEDIUM (LOCAL) =================
    {
      track: 'english-local', grade: '1-5',
      q: 'What is the value of 3/4 + 1/8?',
      opts: ['4/12', '7/8', '5/8', '1'], ans: 1,
      exp: 'Convert 3/4 to 6/8. Then 6/8 + 1/8 = 7/8.'
    },
    {
      track: 'english-local', grade: '1-5',
      q: 'A rectangle has length 12 cm and width 5 cm. Find its area.',
      opts: ['17 cm²', '34 cm²', '60 cm²', '120 cm²'], ans: 2,
      exp: 'Area = length × width = 12 × 5 = 60 cm².'
    },
    {
      track: 'english-local', grade: '6-7',
      q: 'Simplify the algebraic expression: 5a + 3b − 2a + 4b',
      opts: ['3a + 7b', '7a + 7b', '3a − b', '10ab'], ans: 0,
      exp: 'Group like terms: (5a − 2a) + (3b + 4b) = 3a + 7b.'
    },
    {
      track: 'english-local', grade: '6-7',
      q: 'Find the LCM (Least Common Multiple) of 6, 8, and 12.',
      opts: ['12', '24', '48', '72'], ans: 1,
      exp: 'Multiples of 12: 12, 24, 36... 24 is divisible by both 6 and 8, so LCM = 24.'
    },
    {
      track: 'english-local', grade: '8-9',
      q: 'Expand and simplify: (x + 5)(x − 2)',
      opts: ['x² + 3x − 10', 'x² − 3x − 10', 'x² + 7x − 10', 'x² − 10'], ans: 0,
      exp: 'x(x − 2) + 5(x − 2) = x² − 2x + 5x − 10 = x² + 3x − 10.'
    },
    {
      track: 'english-local', grade: '8-9',
      q: 'Find the area of a circle of radius 7 cm (take π = 22/7).',
      opts: ['44 cm²', '154 cm²', '308 cm²', '49 cm²'], ans: 1,
      exp: 'Area = πr² = (22/7) × 7 × 7 = 22 × 7 = 154 cm².'
    },
    {
      track: 'english-local', grade: '10-11',
      q: 'Factorize completely: 2x² − 18',
      opts: ['2(x − 3)²', '2(x − 3)(x + 3)', '(2x − 6)(x + 3)', '2(x − 9)(x + 9)'], ans: 1,
      exp: 'First factor out 2: 2(x² − 9). Apply difference of two squares: 2(x − 3)(x + 3).'
    },
    {
      track: 'english-local', grade: '10-11',
      q: 'If log₁₀(1000) = x, what is the value of x?',
      opts: ['2', '3', '10', '100'], ans: 1,
      exp: 'Since 10³ = 1000, log₁₀(1000) = 3.'
    },
    {
      track: 'english-local', grade: '10-11',
      q: 'In a right triangle, sin θ = 3/5. Find the value of cos θ.',
      opts: ['4/5', '3/4', '5/4', '2/5'], ans: 0,
      exp: 'By Pythagoras, adjacent side = √(5² − 3²) = √16 = 4. Therefore cos θ = Adjacent / Hypotenuse = 4/5.'
    },
    {
      track: 'english-local', grade: '12-13',
      q: 'For what values of k does x² + kx + 9 = 0 have equal real roots?',
      opts: ['k = ±3', 'k = ±6', 'k = ±9', 'k = 0'], ans: 1,
      exp: 'Equal roots occur when discriminant b² − 4ac = 0 → k² − 4(1)(9) = 0 → k² = 36 → k = ±6.'
    },

    // ================= CAMBRIDGE (CHECKPOINT & IGCSE 0580) =================
    {
      track: 'cambridge', grade: '1-5',
      q: 'What is 0.45 expressed as a fraction in its simplest form?',
      opts: ['45/100', '9/20', '4/5', '9/10'], ans: 1,
      exp: '0.45 = 45/100. Divide numerator and denominator by 5 → 9/20.'
    },
    {
      track: 'cambridge', grade: '6-7',
      q: 'Work out: 3 + 4 × (2² − 1)',
      opts: ['15', '21', '11', '9'], ans: 0,
      exp: 'Using BIDMAS: Brackets first (4 − 1 = 3), then multiply 4 × 3 = 12, then add 3 + 12 = 15.'
    },
    {
      track: 'cambridge', grade: '6-7',
      q: 'Share $120 in the ratio 3 : 5. What is the larger share?',
      opts: ['$45', '$60', '$75', '$80'], ans: 2,
      exp: 'Total parts = 3 + 5 = 8. 1 part = 120 ÷ 8 = $15. Larger share = 5 × $15 = $75.'
    },
    {
      track: 'cambridge', grade: '8-9',
      q: 'After a 20% increase, the price of a calculator is $72. Find the original price.',
      opts: ['$57.60', '$60.00', '$52.00', '$64.00'], ans: 1,
      exp: 'Reverse percentage: 120% = $72 → 100% = (72 / 1.2) = $60.00.'
    },
    {
      track: 'cambridge', grade: '8-9',
      q: 'Write 0.00047 in standard form.',
      opts: ['4.7 × 10⁻⁴', '4.7 × 10⁻³', '47 × 10⁻⁵', '4.7 × 10⁴'], ans: 0,
      exp: 'Move the decimal point 4 places to the right to obtain 4.7, so power is −4: 4.7 × 10⁻⁴.'
    },
    {
      track: 'cambridge', grade: '10-11',
      q: 'Two mathematically similar cones have heights 4 cm and 12 cm. If the smaller cone has volume 15 cm³, find the volume of the larger cone.',
      opts: ['45 cm³', '135 cm³', '405 cm³', '180 cm³'], ans: 2,
      exp: 'Length scale factor k = 12/4 = 3. Volume scale factor = k³ = 3³ = 27. Volume = 15 × 27 = 405 cm³.'
    },
    {
      track: 'cambridge', grade: '10-11',
      q: 'Given f(x) = 2x − 5, find the inverse function f⁻¹(x).',
      opts: ['(x + 5) / 2', '(x − 5) / 2', '2x + 5', '5 − 2x'], ans: 0,
      exp: 'Let y = 2x − 5 → y + 5 = 2x → x = (y + 5)/2. Thus f⁻¹(x) = (x + 5)/2.'
    },
    {
      track: 'cambridge', grade: '12-13',
      q: 'Convert 2π/3 radians to degrees.',
      opts: ['90°', '120°', '135°', '150°'], ans: 1,
      exp: 'Multiply radians by 180°/π: (2π/3) × (180°/π) = 2 × 60° = 120°.'
    },

    // ================= EDEXCEL / LONDON (4MA1) =================
    {
      track: 'edexcel', grade: '1-5',
      q: 'Find the perimeter of an equilateral triangle with side length 14 cm.',
      opts: ['28 cm', '42 cm', '56 cm', '98 cm'], ans: 1,
      exp: 'All 3 sides are equal: 14 × 3 = 42 cm.'
    },
    {
      track: 'edexcel', grade: '6-7',
      q: 'Find the nth term of the arithmetic sequence: 7, 11, 15, 19, ...',
      opts: ['4n + 3', '4n + 7', '3n + 4', '7n + 4'], ans: 0,
      exp: 'Common difference d = 4 → starts with 4n. When n = 1, 4(1) = 4; add 3 to get 7 → 4n + 3.'
    },
    {
      track: 'edexcel', grade: '8-9',
      q: 'Solve the simultaneous equations: 2x + y = 11 and x − y = 4.',
      opts: ['x = 5, y = 1', 'x = 4, y = 3', 'x = 6, y = −1', 'x = 3, y = 5'], ans: 0,
      exp: 'Add both equations: 3x = 15 → x = 5. Substitute into x − y = 4 → 5 − y = 4 → y = 1.'
    },
    {
      track: 'edexcel', grade: '8-9',
      q: 'A length is measured as 14 cm correct to the nearest cm. Write its upper and lower bounds.',
      opts: ['13.5 cm and 14.5 cm', '13.9 cm and 14.1 cm', '13 cm and 15 cm', '14.0 cm and 14.5 cm'], ans: 0,
      exp: 'Half of 1 cm is 0.5 cm. Lower bound = 14 − 0.5 = 13.5 cm, Upper bound = 14 + 0.5 = 14.5 cm.'
    },
    {
      track: 'edexcel', grade: '10-11',
      q: 'Rationalize and simplify: 12 / √3',
      opts: ['4√3', '6√3', '12√3', '4'], ans: 0,
      exp: 'Multiply top and bottom by √3: (12√3) / 3 = 4√3.'
    },
    {
      track: 'edexcel', grade: '10-11',
      q: 'A curve has equation y = x² − 8x + 19. Find the x-coordinate of its stationary (turning) point.',
      opts: ['x = 2', 'x = 4', 'x = 8', 'x = −4'], ans: 1,
      exp: 'Differentiate: dy/dx = 2x − 8. At the turning point dy/dx = 0 → 2x − 8 = 0 → x = 4.'
    },
    {
      track: 'edexcel', grade: '12-13',
      q: 'Integrate: ∫ (6x² + 4x) dx',
      opts: ['12x + 4 + c', '2x³ + 2x² + c', '3x³ + 2x² + c', '6x³ + 4x² + c'], ans: 1,
      exp: 'Increase each power by 1 and divide by new power: (6x³/3) + (4x²/2) + c = 2x³ + 2x² + c.'
    }
  ],

  MATCH_ROUNDS: [
    {
      title: 'Round 1: Essential Algebra & Geometry Formulas',
      pairs: [
        { id: 'p1', left: 'Pythagoras’ Theorem', right: 'a² + b² = c²' },
        { id: 'p2', left: 'Straight Line Equation', right: 'y = mx + c' },
        { id: 'p3', left: 'Difference of Squares', right: 'a² − b² = (a−b)(a+b)' },
        { id: 'p4', left: 'Simple Interest', right: 'I = (P × R × T) / 100' },
        { id: 'p5', left: 'Area of Circle', right: 'A = πr²' }
      ]
    },
    {
      title: 'Round 2: Fractions ↔ Percentages & Angles',
      pairs: [
        { id: 'q1', left: '3 / 4', right: '75%' },
        { id: 'q2', left: '1 / 8', right: '12.5%' },
        { id: 'q3', left: 'Sum of Triangle Angles', right: '180°' },
        { id: 'q4', left: 'Exterior Angle Sum (Polygon)', right: '360°' },
        { id: 'q5', left: 'sin θ (Right Triangle)', right: 'Opposite / Hypotenuse' }
      ]
    }
  ]
};
