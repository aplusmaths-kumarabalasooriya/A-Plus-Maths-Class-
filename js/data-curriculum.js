/**
 * A PLUS MATHS CLASS - Structured Curriculum Data (All Grades & 4 Tracks),
 * Concept Lessons, Formula Vault & Verified YouTube Channel Lesson Catalog
 */

window.APlusCurriculum = {
  TRACKS: {
    'sinhala-local': {
      id: 'sinhala-local',
      name: 'Local Syllabus — සිංහල මාධ්‍ය',
      shortName: 'සිංහල මාධ්‍ය (Local)',
      badge: 'NIE Sri Lanka • Sinhala Medium',
      description: 'ශ්‍රී ලංකා ජාතික අධ්‍යාපන ආයතන (NIE) විෂය නිර්දේශයට අනුකූලව 1 සිට 13 ශ්‍රේණි දක්වා (විශේෂයෙන් 6–11 හා 2027 6 වසර නව මොඩියුල) ක්‍රමවත්ව වෙන් කරන ලද පාඩම් මාලාව.',
      grades: {
        '1-5': {
          title: '1–5 ශ්‍රේණි (මූලික ගණිත පදනම / Primary Foundation)',
          highlight: 'ශිෂ්‍යත්ව හා 6 වසර පිවිසුම් පදනම',
          terms: [
            { name: 'Term 1: සංඛ්‍යා හා මූලික ක්‍රියා', units: ['සංඛ්‍යා රටා හා ස්ථානීය අගය (Place Value)', 'එකතු කිරීම හා අඩු කිරීම (4-digit operations)', 'ගුණ කිරීමේ වගු හා කෙටි බෙදීම', 'වේලාව, දිග, බර හා පරිමාව මැනීම'] },
            { name: 'Term 2: භාග හා ජ්‍යාමිතික හැඩතල', units: ['සරල භාග (1/2, 1/4, 3/4) හඳුනාගැනීම', 'දශම සංඛ්‍යා මූලික හැඳින්වීම', 'තල රූප හා ඝන වස්තු (Planes & Solids)', 'මුදල් ගනුදෙනු හා ලාභ-අලාභ මූලධර්ම'] },
            { name: 'Term 3: තාර්කික ගැටලු හා වගු', units: ['ශිෂ්‍යත්ව රටා ගැටලු (Logical Reasoning)', 'සංඛ්‍යා පිළිවෙළ හා සමමිතිය', 'සරල ප්‍රස්ථාර හා දත්ත කියවීම', '6 වසර පිවිසුම් පෙරහුරු ප්‍රශ්න පත්‍ර'] }
          ]
        },
        '6': {
          title: '6 ශ්‍රේණිය — ගණිතය (2027 නව මොඩියුල ඇතුළුව)',
          highlight: '2027 New Module Intake • A Plus Thalawathugoda / Rotary / Bandaragama',
          terms: [
            { name: 'Term 1: වෘත්ත, කෝණ හා සංඛ්‍යා', units: ['වෘත්තය හා කවකටු භාවිතය', 'ස්ථානීය අගය හා සංඛ්‍යා රේඛාව', 'සෘණ සංඛ්‍යා (Directed Numbers) හඳුනාගැනීම', 'කෝණ වර්ග හා කෝණ මැනීම (Degrees)'] },
            { name: 'Term 2: සාධක, ගුණාකාර හා භාග', units: ['සාධක හා ගුණාකාර (HCF / LCM මූලධර්ම)', 'භාග සංඛ්‍යා සංසන්දනය හා එකතු කිරීම', 'දශම සංඛ්‍යා ගණනය කිරීම්', 'වීජ ගණිත සංකේත හඳුන්වාදීම (Algebraic Symbols)'] },
            { name: 'Term 3: කාලය, පරිමිතිය හා දත්ත', units: ['දිග, ස්කන්ධය හා කාලය පරිවර්තනය', 'සෘජුකෝණාස්‍ර හා සමචතුරස්‍ර පරිමිතිය හා වර්ගඵලය', 'දත්ත රැස් කිරීම හා තීරු ප්‍රස්ථාර', 'නව මොඩියුල ප්‍රායෝගික ක්‍රියාකාරකම්'] }
          ]
        },
        '7': {
          title: '7 ශ්‍රේණිය — ගණිතය (Grade 7 Sinhala Medium)',
          highlight: 'වීජ ගණිතය හා ජ්‍යාමිතිය ශක්තිමත් කිරීම',
          terms: [
            { name: 'Term 1: සමමිතිය හා කුලක', units: ['ද්විපාර්ශ්වික සමමිතිය හා භ්‍රමණ සමමිතිය', 'කුලක (Sets) මූලික අවබෝධය', 'දර්ශක (Indices) හා සංඛ්‍යා රටා', 'සමාන්තර රේඛා හා කෝණ සම්බන්ධතා'] },
            { name: 'Term 2: සෘණ සංඛ්‍යා හා වීජීය ප්‍රකාශන', units: ['සෘණ සංඛ්‍යා එකතු කිරීම හා අඩු කිරීම', 'වීජීය ප්‍රකාශන සුළු කිරීම (Simplification)', 'භාග හා දශම ගුණ කිරීම සහ බෙදීම', 'අනුපාත (Ratios) හා සමානුපාත'] },
            { name: 'Term 3: ත්‍රිකෝණ, වර්ගඵලය හා පරිමාව', units: ['ත්‍රිකෝණ හා බහුඅස්‍ර කෝණ ඓක්‍යය', 'සරල සමීකරණ (Simple Linear Equations)', 'ඝනක හා ඝනකාභ පරිමාව', 'පරිමාණ රූප (Scale Diagrams) හා සංඛ්‍යානය'] }
          ]
        },
        '8': {
          title: '8 ශ්‍රේණිය — ගණිතය (Grade 8 Sinhala Medium)',
          highlight: 'ප්‍රතිශත, ප්‍රස්ථාර හා සාධක පදනම',
          terms: [
            { name: 'Term 1: සංඛ්‍යා රටා, පරිමිතිය හා කෝණ', units: ['සමාන්තර ශ්‍රේණි හඳුන්වාදීම හා සංඛ්‍යා රටා', 'පරිමිතිය (Perimeter) ගැටලු', 'වීජීය ප්‍රකාශන ගුණ කිරීම හා සාධක සෙවීම', 'සෘණ සංඛ්‍යා ගුණ කිරීම හා බෙදීම'] },
            { name: 'Term 2: සමාන්තර රේඛා, ප්‍රතිශත හා සමීකරණ', units: ['සමාන්තර රේඛා හා ඡේදක කෝණ', 'ප්‍රතිශත (Percentages), වට්ටම් හා කොමිස්', 'වරහන් සහිත සරල සමීකරණ විසඳීම', 'ත්‍රිකෝණයේ අභ්‍යන්තර හා බාහිර කෝණ'] },
            { name: 'Term 3: කාටිසීය තලය, සමමිතිය හා සම්භාවිතාව', units: ['කාටිසීය තලයේ ලක්ෂ්‍ය ලකුණු කිරීම (x, y)', 'අසමානතා (Inequalities) සංඛ්‍යා රේඛාවේ දැක්වීම', 'වෘත්ත පරිධිය හා කවකටු නිර්මාණ (60°, 90°, 45°)', 'සම්භාවිතාව (Probability) මූලික ගැටලු'] }
          ]
        },
        '9': {
          title: '9 ශ්‍රේණිය — ගණිතය (Grade 9 Sinhala Medium)',
          highlight: 'O/L පිවිසුම් වසර — පයිතගරස් හා ප්‍රස්ථාර',
          terms: [
            { name: 'Term 1: ද්විමය සංඛ්‍යා, සාධක හා ලාභ-අලාභ', units: ['ද්විමය සංඛ්‍යා පද්ධති (Binary Numbers)', 'ප්‍රතිශත හා බදු ගණනය කිරීම්', 'වීජීය ප්‍රකාශන ප්‍රසාරණය — (a + b)²', 'සරල අනුපාත හා ප්‍රතිලෝම අනුපාත'] },
            { name: 'Term 2: පයිතගරස් ප්‍රමේයය හා සරල රේඛීය ප්‍රස්ථාර', units: ['පයිතගරස් සම්බන්ධය (a² + b² = c²)', 'y = mx + c ප්‍රස්ථාර හා අනුක්‍රමණය', 'සමගාමී සමීකරණ (Simultaneous Equations)', 'ත්‍රිකෝණමිතික අනුපාත මූලික හැඳින්වීම'] },
            { name: 'Term 3: කුලක, වෘත්ත වර්ගඵලය හා කේත ඛණ්ඩ', units: ['වෙන් රූප සටහන් (Venn Diagrams)', 'වෘත්ත වර්ගඵලය හා කේන්ද්‍රික ඛණ්ඩ', 'ජ්‍යාමිතික නිර්මාණ (45°, 60°, 75° කෝණ)', 'සමූහිත නොවන දත්ත මධ්‍යන්‍යය හා මධ්‍යස්ථය'] }
          ]
        },
        '10': {
          title: '10 ශ්‍රේණිය — සා/පෙළ පළමු වසර (Grade 10 O/L Year 1)',
          highlight: 'ප්‍රධාන O/L ප්‍රමේය හා වීජ ගණිතය',
          terms: [
            { name: 'Term 1: වර්ගමූලය, භාග හා ද්විපද ප්‍රසාරණය', units: ['වර්ගමූලය ආසන්න අගයන් සෙවීම', 'වීජීය භාග සුළු කිරීම', 'ත්‍රිකෝණ අංගසාම්‍යය (Congruency: SAS, ASA, SSS, RHS)', 'සමාන්තරාස්‍ර ප්‍රමේයයන් (Parallelogram Theorems)'] },
            { name: 'Term 2: සුළු පොලී, ඝන ප්‍රසාරණ හා ලඝුගණක', units: ['සුළු පොලී, වට්ටම් හා කොටස් මූලධර්ම', 'ඝන ප්‍රකාශන (x + y)³ හා ත්‍රිපද වර්ගජ සාධක', 'ලඝුගණක (Logarithms) හා විද්‍යාත්මක අංකනය', 'සමගාමී හා වර්ගජ සමීකරණ'] },
            { name: 'Term 3: සිලින්ඩර, මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය හා කුලක', units: ['සිලින්ඩර හා ප්‍රිස්ම පෘෂ්ඨ වර්ගඵලය / පරිමාව', 'මධ්‍ය ලක්ෂ්‍ය ප්‍රමේයය (Midpoint Theorem)', 'කුලක ගැටලු (2-Set & 3-Set Venn Diagrams)', 'වෘත්තයක ජ්‍යා හා කෝණ ප්‍රමේය'] }
          ]
        },
        '11': {
          title: '11 ශ්‍රේණිය — අ.පො.ස. (සා/පෙළ) O/L විභාග සූදානම',
          highlight: '100% Pass & 95%+ A Goal • Past Papers & Seminars',
          terms: [
            { name: 'Term 1: තාත්වික සංඛ්‍යා, ප්‍රස්ථාර හා පොලී', units: ['වැල් පොලී (Compound Interest) හා කොටස් වෙළඳපොළ (Shares & Dividends)', 'වර්ගජ ප්‍රස්ථාර (y = ax² + bx + c) ඇඳීම හා විශ්ලේෂණය', 'ත්‍රිකෝණමිතිය (sin, cos, tan) හා උන්නතාංශ/අවනත කෝණ', 'වර්ගපූර්ණය මගින් වර්ගජ සමීකරණ විසඳීම'] },
            { name: 'Term 2: වෘත්ත ප්‍රමේය, ස්පර්ශක හා න්‍යාස', units: ['වෘත්ත ප්‍රමේය (Circle Theorems) හා වෘත්ත චතුරස්‍ර', 'ස්පර්ශක ප්‍රමේයයන් (Tangents & Alternate Segment)', 'න්‍යාස (Matrices) — එකතු කිරීම, ගුණ කිරීම', 'පිරමීඩ, කේතු හා ගෝල පරිමාව හා ක්ෂේත්‍රඵලය'] },
            { name: 'Term 3: ප්‍රායෝගික නිර්මාණ හා සම්පූර්ණ විභාග පුහුණුව', units: ['පථ (Loci) හා ත්‍රිකෝණ/වෘත්ත ජ්‍යාමිතික නිර්මාණ', 'සමූහිත දත්ත (Grouped Data) — මධ්‍යන්‍යය, සමුච්චිත සංඛ්‍යාත', 'සම්භාවිතාව (Probability Trees & Grids)', 'O/L පසුගිය විභාග ප්‍රශ්න පත්‍ර (Paper I & II) සාකච්ඡාව'] }
          ]
        },
        '12-13': {
          title: '12–13 ශ්‍රේණි — උසස් පෙළ සංයුක්ත ගණිත පදනම (A/L Bridge)',
          highlight: 'Combined Mathematics Readiness & Business Maths',
          terms: [
            { name: 'Pure Maths Bridge', units: ['බහුපද ශ්‍රිත හා ශේෂ ප්‍රමේයය (Polynomials & Remainder Theorem)', 'ත්‍රිකෝණමිතික සර්වසාම්‍ය (sin²θ + cos²θ = 1)', 'ශ්‍රේණි හා ගණිත අභ්‍යුහනය (Series & Induction)', 'සීමා හා අවකලනය මූලික හැඳින්වීම (Limits & Differentiation)'] },
            { name: 'Applied Maths & Statistics Bridge', units: ['දෛශික (Vectors) හා බල සමාන්තරාස්‍ර නියමය', 'සරල රේඛීය චලිත ප්‍රස්ථාර (Kinematics v-t Graphs)', 'උසස් සම්භාවිතාව හා සංඛ්‍යාන විසිරුම (Variance & SD)', 'ව්‍යාපාර ගණිතය — ගිණුම්කරණ හා වාණිජ අවශ්‍යතා'] }
          ]
        }
      }
    },

    'english-local': {
      id: 'english-local',
      name: 'Local Syllabus — English Medium',
      shortName: 'English Medium (Local)',
      badge: 'NIE Sri Lanka • English Medium',
      description: 'Complete Sri Lankan National Curriculum taught in crisp English medium with terminology mastery, structured workbooks, and O/L Past Paper clinics.',
      grades: {
        '1-5': {
          title: 'Grades 1–5 — Primary Mathematics Foundation',
          highlight: 'Strong Arithmetic & Problem-Solving Base',
          terms: [
            { name: 'Term 1: Numbers & Core Operations', units: ['Place value up to 100,000 & Number patterns', 'Addition, Subtraction, Long Multiplication & Short Division', 'Time, Length, Mass, and Capacity conversions', 'Mental arithmetic speed fluency'] },
            { name: 'Term 2: Fractions, Decimals & Shapes', units: ['Proper, improper, and mixed fractions', 'Decimal addition and place value tenths/hundredths', '2D plane figures, symmetry & 3D solids', 'Money, profit/loss word problems'] },
            { name: 'Term 3: Logic & Grade 6 Readiness', units: ['Logical sequencing & spatial puzzles', 'Reading pictograms and bar charts', 'Perimeter of compound rectangles', 'Grade 6 entrance transition assessments'] }
          ]
        },
        '6': {
          title: 'Grade 6 — Mathematics (Including 2027 New Module)',
          highlight: '2027 Grade 6 Intake Open • Physical & Online',
          terms: [
            { name: 'Term 1: Circles, Angles & Integers', units: ['Circle parts & compass drawing', 'Place value & large numbers', 'Directed numbers on the number line', 'Types of angles & protractor measurement'] },
            { name: 'Term 2: Factors, Fractions & Algebra Intro', units: ['Factors, multiples, prime numbers, HCF & LCM', 'Comparing and adding fractions', 'Decimals operations', 'Introduction to algebraic expressions'] },
            { name: 'Term 3: Measurement, Area & Statistics', units: ['Metric unit conversions (mm, cm, m, km)', 'Perimeter & area of squares and rectangles', 'Data collection & bar graphs', 'New Module inquiry activities'] }
          ]
        },
        '7': {
          title: 'Grade 7 — Mathematics (English Medium)',
          highlight: 'Bridging Arithmetic to Formal Algebra',
          terms: [
            { name: 'Term 1: Symmetry, Sets & Indices', units: ['Bilateral & rotational symmetry', 'Introduction to Sets & Set notation', 'Indices (powers) & square numbers', 'Parallel lines & transversal angles'] },
            { name: 'Term 2: Directed Numbers & Algebra', units: ['Operations with positive & negative integers', 'Simplifying like terms in algebraic expressions', 'Multiplication & division of fractions and decimals', 'Ratios and direct proportion'] },
            { name: 'Term 3: Polygons, Equations & Solids', units: ['Interior angle sum of triangles & quadrilaterals', 'Solving simple linear equations', 'Volume of cubes & cuboids', 'Scale drawings & simple data tables'] }
          ]
        },
        '8': {
          title: 'Grade 8 — Mathematics (English Medium)',
          highlight: 'Percentages, Straight Lines & Constructions',
          terms: [
            { name: 'Term 1: Sequences, Perimeter & Algebraic Factors', units: ['Arithmetic number sequences & nth term', 'Perimeter of sectors & compound shapes', 'Expanding brackets & factorizing common terms', 'Operations with negative integers'] },
            { name: 'Term 2: Parallel Lines, Percentages & Equations', units: ['Alternate, corresponding & allied angles', 'Percentages, discounts, commission & profit', 'Solving linear equations with brackets & fractions', 'Exterior angle theorem of triangles'] },
            { name: 'Term 3: Cartesian Plane & Constructions', units: ['Plotting coordinates & linear graphs', 'Linear inequalities on number lines', 'Circumference of circles & compass constructions (45°, 60°, 90°)', 'Basic probability experiments'] }
          ]
        },
        '9': {
          title: 'Grade 9 — Mathematics (Pre-O/L Foundation)',
          highlight: 'Pythagoras, Linear Graphs & Mensuration',
          terms: [
            { name: 'Term 1: Binary Numbers, Taxes & Expansion', units: ['Binary number system conversions', 'Percentages, rates & VAT/tax problems', 'Binomial expansions (a + b)² & difference of squares', 'Direct and inverse proportion'] },
            { name: 'Term 2: Pythagoras & Simultaneous Equations', units: ['Pythagoras’ Theorem & applications', 'Gradient & Intercept (y = mx + c)', 'Solving simultaneous linear equations', 'Introduction to right-angled trigonometry'] },
            { name: 'Term 3: Sets, Sectors & Statistics', units: ['Venn diagrams & set operations', 'Area of circles & circular sectors', 'Triangle constructions & angle bisectors', 'Mean, median & mode for ungrouped data'] }
          ]
        },
        '10': {
          title: 'Grade 10 — GCE O/L Year 1 (English Medium)',
          highlight: 'Core Theorems, Logarithms & Quadratics',
          terms: [
            { name: 'Term 1: Square Roots, Congruency & Parallelograms', units: ['Approximating square roots', 'Algebraic fractions & LCM', 'Triangle congruency proofs (SAS, ASA, SSS, RHS)', 'Properties & theorems of parallelograms'] },
            { name: 'Term 2: Simple Interest, Cubics & Logarithms', units: ['Simple interest, hire purchase & commercial arithmetic', 'Cubic expansions & quadratic factorization', 'Laws of logarithms & scientific notation', 'Solving quadratic equations by factorization'] },
            { name: 'Term 3: Cylinders, Midpoint Theorem & Chords', units: ['Surface area & volume of prisms and cylinders', 'Midpoint theorem & intercept theorem', 'Three-set Venn diagram problems', 'Chord & central angle circle theorems'] }
          ]
        },
        '11': {
          title: 'Grade 11 — GCE O/L Exam Mastery (English Medium)',
          highlight: 'Paper I & Paper II Strategy • Target: A Pass',
          terms: [
            { name: 'Term 1: Compound Interest, Shares & Trig', units: ['Compound interest, shares & dividends', 'Drawing & analyzing quadratic graphs (y = ax² + bx + c)', 'Trigonometric ratios, elevation & depression angles', 'Completing the square & quadratic formula'] },
            { name: 'Term 2: Circle Theorems, Tangents & Matrices', units: ['Cyclic quadrilaterals & angle at circumference', 'Tangents & alternate segment theorem', 'Matrices: addition, scalar & matrix multiplication', 'Surface area & volume of pyramids, cones & spheres'] },
            { name: 'Term 3: Loci, Statistics & Full Past Papers', units: ['Loci & geometric constructions (circumcircle / incircle)', 'Grouped frequency distributions, histograms & ogives', 'Probability tree diagrams & sample spaces', '10-year GCE O/L English Medium Past Paper clinics'] }
          ]
        },
        '12-13': {
          title: 'Grades 12–13 — A/L Combined Maths Foundation',
          highlight: 'Bridging GCE O/L to A/L Pure & Applied Maths',
          terms: [
            { name: 'Pure Mathematics Bridge', units: ['Quadratic inequalities & nature of roots', 'Polynomial division, factor & remainder theorems', 'Trigonometric identities & compound angles', 'Introductory calculus: limits & first-principles derivatives'] },
            { name: 'Applied Mathematics Bridge', units: ['Vector algebra & resolution of forces', 'Kinematics velocity-time graphs & SUVAT', 'Permutations, combinations & probability distributions'] }
          ]
        }
      }
    },

    cambridge: {
      id: 'cambridge',
      name: 'Cambridge International (Checkpoint & IGCSE)',
      shortName: 'Cambridge (0580)',
      badge: 'Cambridge International • Checkpoint & IGCSE',
      description: 'Dedicated Cambridge Assessment International Education stream covering Primary, Lower Secondary Checkpoint (Grades 6–8), and IGCSE Mathematics 0580 (Core & Extended).',
      grades: {
        '1-5': {
          title: 'Grades 1–5 — Cambridge Primary (Stages 1–6)',
          highlight: 'Thinking & Working Mathematically (TWM)',
          terms: [
            { name: 'Number & Calculation', units: ['Integers, negative numbers & powers of 10', 'Fractions, decimals, percentages equivalence', 'Ratio and proportion word reasoning', 'Mental arithmetic & estimation strategies'] },
            { name: 'Geometry, Measure & Statistics', units: ['2D & 3D shapes, coordinates in all 4 quadrants', 'Time zones, perimeter, area & volume', 'Data representation: line graphs, pie charts & mode/median/mean'] }
          ]
        },
        '6': {
          title: 'Grade 6 — Cambridge Lower Secondary (Stage 7)',
          highlight: 'Transition from Primary to Checkpoint Track',
          terms: [
            { name: 'Term 1: Integers, Expressions & Shapes', units: ['BIDMAS, integers, HCF, LCM & prime factorization', 'Algebraic expressions, collecting like terms & substitution', 'Angles on parallel lines & triangle properties'] },
            { name: 'Term 2: Fractions, Percentages & Graphs', units: ['Mixed numbers & recurring decimals', 'Percentage increase/decrease', 'Linear functions y = mx + c & coordinate plotting'] },
            { name: 'Term 3: Ratio, Symmetry & Probability', units: ['Simplifying ratios & unitary method', 'Transformations: reflection, rotation, translation', 'Theoretical vs experimental probability'] }
          ]
        },
        '7': {
          title: 'Grade 7 — Cambridge Lower Secondary (Stage 8)',
          highlight: 'Core Algebraic & Geometric Reasoning',
          terms: [
            { name: 'Term 1: Indices, Standard Form & Quadratics Intro', units: ['Index laws & standard form', 'Expanding single & double brackets', 'Constructing triangles, perpendicular bisectors'] },
            { name: 'Term 2: Equations, Inequalities & Bearings', units: ['Solving equations with unknowns on both sides', 'Compound percentages & reverse percentages', 'Bearings, scale drawings & circle area/circumference'] },
            { name: 'Term 3: Pythagoras, Midpoints & Stem-and-Leaf', units: ['Pythagoras’ Theorem in 2D', 'Midpoint of a line segment', 'Back-to-back stem-and-leaf & scatter graphs'] }
          ]
        },
        '8': {
          title: 'Grade 8 — Cambridge Checkpoint Exam Prep (Stage 9)',
          highlight: 'Cambridge Lower Secondary Checkpoint Readiness',
          terms: [
            { name: 'Term 1: Rational/Irrational Numbers & Simultaneous Eq', units: ['Surds & estimation of roots', 'Factorizing quadratics x² + bx + c', 'Simultaneous equations (elimination & substitution)'] },
            { name: 'Term 2: Enlargement, Trigonometry & Prisms', units: ['Enlargement with fractional/negative scale factors', 'Right-angled trigonometry (SOHCAHTOA)', 'Volume & surface area of cylinders & triangular prisms'] },
            { name: 'Term 3: Checkpoint Mock Papers', units: ['Paper 1 (Non-Calculator) speed & accuracy', 'Paper 2 (Calculator) multi-step problem solving', 'Full Checkpoint past paper diagnostics'] }
          ]
        },
        '9': {
          title: 'Grade 9 — Cambridge IGCSE (0580) Year 1',
          highlight: 'Extended Tier Foundation • Core + Extended Topics',
          terms: [
            { name: 'Number & Algebra', units: ['Upper & lower bounds, standard form & compound interest', 'Algebraic fractions & changing the subject of a formula', 'Direct and inverse variation (y ∝ x², y ∝ 1/x)'] },
            { name: 'Geometry & Mensuration', units: ['Similarity, area & volume scale factors (k² and k³)', 'Arc length, sector area & compound 3D solids', 'Angle properties of polygons & circle theorems intro'] }
          ]
        },
        '10': {
          title: 'Grade 10 — Cambridge IGCSE (0580) Extended Year 2',
          highlight: 'Functions, Vectors, Differentiation & Trigonometry',
          terms: [
            { name: 'Functions & Coordinate Geometry', units: ['Composite functions fg(x) & inverse functions f⁻¹(x)', 'Perpendicular lines & equation of a line from 2 points', 'Quadratic formula & graphical solutions'] },
            { name: 'Trigonometry, Vectors & Calculus Intro', units: ['Sine rule, Cosine rule & area ½ab sin C', '3D trigonometry & bearings', '2D Vectors & vector geometry proofs', 'Differentiation of polynomials & turning points (0580 Ext)'] }
          ]
        },
        '11': {
          title: 'Grade 11 — Cambridge IGCSE (0580) Final Revision',
          highlight: 'Non-Calculator & Calculator Mastery (A* Target)',
          terms: [
            { name: 'Statistics & Probability', units: ['Histograms with unequal class widths (frequency density)', 'Cumulative frequency curves, median & IQR', 'Conditional probability & tree diagrams'] },
            { name: 'Exam Technique & Past Papers', units: ['Paper 2 (Non-Calculator) precision drills', 'Paper 4 (Extended Structured) full 2h 30m mocks', 'Common examiner pitfalls & significant figures rules'] }
          ]
        },
        '12-13': {
          title: 'Grades 12–13 — Cambridge AS / A Level (9709) Bridge',
          highlight: 'Pure Maths 1, Mechanics & Probability/Statistics',
          terms: [
            { name: 'Pure Maths 1 Readiness', units: ['Quadratics, discriminant b² − 4ac & inequalities', 'Coordinate geometry of circles', 'Binomial expansion (a + bx)ⁿ & radians', 'Differentiation & integration of power functions'] }
          ]
        }
      }
    },

    edexcel: {
      id: 'edexcel',
      name: 'Edexcel / London Syllabus (4MA1)',
      shortName: 'Edexcel / London',
      badge: 'Pearson Edexcel • International GCSE',
      description: 'Targeted Pearson Edexcel iLowerSecondary and International GCSE Mathematics A (4MA1 Higher & Foundation) preparation built for Grade 9 / A* excellence.',
      grades: {
        '1-5': {
          title: 'Grades 1–5 — Pearson iPrimary Mathematics',
          highlight: 'Fluency, Reasoning & Problem Solving',
          terms: [
            { name: 'Core Arithmetic & Fractions', units: ['Multi-digit column arithmetic & divisibility', 'Equivalent fractions, decimals & percentages', 'Factors, multiples & prime numbers'] },
            { name: 'Geometry & Measurement', units: ['Perimeter, area, volume of cuboids', 'Angles on straight lines & around a point', 'Coordinate grids & bar/line charts'] }
          ]
        },
        '6': {
          title: 'Grade 6 — Edexcel iLowerSecondary Year 7',
          highlight: 'Structured London Secondary Start',
          terms: [
            { name: 'Term 1: Number & Sequences', units: ['Negative numbers, BIDMAS & rounding', 'Term-to-term and position-to-term rules', 'Collecting like terms & solving 1-step/2-step equations'] },
            { name: 'Term 2: Ratio, Fractions & Angles', units: ['Dividing quantities in a given ratio', 'Fractions of amounts & percentage change', 'Vertically opposite, alternate & corresponding angles'] }
          ]
        },
        '7': {
          title: 'Grade 7 — Edexcel iLowerSecondary Year 8',
          highlight: 'Algebraic Manipulation & Graphs',
          terms: [
            { name: 'Term 1: Powers, Standard Form & Linear Graphs', units: ['Laws of indices & standard index form', 'Plotting y = mx + c & interpreting gradient', 'Expanding & factorizing linear expressions'] },
            { name: 'Term 2: Circles, Pythagoras & Probability', units: ['Circumference and area of circles', 'Pythagoras’ Theorem & real-world triangles', 'Sample spaces & mutually exclusive probabilities'] }
          ]
        },
        '8': {
          title: 'Grade 8 — Edexcel iLowerSecondary Year 9',
          highlight: 'Pre-IGCSE Higher Tier Bridge',
          terms: [
            { name: 'Term 1: Quadratics, Simultaneous & Bounds', units: ['Factorizing x² + bx + c & difference of two squares', 'Simultaneous linear equations', 'Upper and lower bounds calculations'] },
            { name: 'Term 2: Trigonometry, Similarity & Statistics', units: ['Right-angled triangle trigonometry', 'Similar triangles & scale factors', 'Estimated mean from grouped tables'] }
          ]
        },
        '9': {
          title: 'Grade 9 — Pearson Edexcel Int. GCSE (4MA1) Year 1',
          highlight: 'Higher Tier (4MA1H) Foundation',
          terms: [
            { name: 'Number, Surds & Sets', units: ['Surds & rationalizing the denominator', 'Recurring decimals to fractions proof', 'Set notation (A ∪ B, A ∩ B, A′) & 3-set Venn diagrams'] },
            { name: 'Algebra & Functions', units: ['Algebraic fractions & completing the square', 'Quadratic inequalities & region shading', 'Arithmetic sequences (nth term & sum Sₙ)'] }
          ]
        },
        '10': {
          title: 'Grade 10 — Pearson Edexcel Int. GCSE (4MA1H) Year 2',
          highlight: 'Calculus, Vectors & Circle Theorems',
          terms: [
            { name: 'Higher Geometry & Vectors', units: ['All 8 Circle Theorems & proof problems', '3D trigonometry, Sine & Cosine rules', 'Vector geometry proofs (collinear points & ratios)'] },
            { name: 'Calculus & Functions', units: ['Differentiation dy/dx of polynomials', 'Gradients, tangents, stationary points & kinematics rates', 'Composite & inverse functions'] }
          ]
        },
        '11': {
          title: 'Grade 11 — Edexcel Int. GCSE (4MA1H) Exam Mastery',
          highlight: '1H & 2H Past Paper Drills (Grade 8–9 Target)',
          terms: [
            { name: 'Probability & Statistics Mastery', units: ['Histograms, frequency density & cumulative frequency', 'Quadratic simultaneous equations & algebraic proof', 'Conditional probability & algebraic probability problems'] },
            { name: 'London Paper 1H & 2H Clinics', units: ['Full timed 2-hour 100-mark papers', 'Formula sheet mastery & calculator precision', 'Exam-board mark scheme analysis'] }
          ]
        },
        '12-13': {
          title: 'Grades 12–13 — London IAL Mathematics Bridge',
          highlight: 'Edexcel IAL P1, P2, M1 & S1 Readiness',
          terms: [
            { name: 'IAL P1 & Mechanics Start', units: ['Indices, surds, discriminant & simultaneous quadratics', 'Radian measure, trigonometric graphs & differentiation', 'Kinematics, forces & Newton’s laws foundation'] }
          ]
        }
      }
    }
  },

  LESSONS: [
    {
      id: 'l1',
      track: 'sinhala-local',
      gradeTag: 'Grade 6–11 • මූලික දැනුම',
      title: 'සෘණ සංඛ්‍යා හා BODMAS නිවැරදිව සුළු කිරීම (Basic Maths)',
      summary: 'ගණිතයට අඩිතාලම දමන සෘණ සංඛ්‍යා එකතු කිරීම, ගුණ කිරීම සහ BODMAS පිළිවෙළ අනුව වරහන් ඉවත් කරන සරල ක්‍රමය.',
      formula: 'BODMAS: වරහන් → "ගේ" (Of) → බෙදීම → ගුණ කිරීම → එකතු කිරීම → අඩු කිරීම',
      exampleQ: 'සුළු කරන්න: 18 − 3 × (4 − 7) + (−5)',
      steps: [
        'පියවර 1 (වරහන්): (4 − 7) = −3',
        'පියවර 2 (ගුණ කිරීම): −3 × (−3) = +9',
        'පියවර 3 (එකතු/අඩු කිරීම): 18 + 9 − 5 = 22'
      ]
    },
    {
      id: 'l2',
      track: 'sinhala-local',
      gradeTag: 'Grade 9–11 • ප්‍රස්ථාර',
      title: 'අනුක්‍රමණය (m) සහ අන්තඃඛණ්ඩය (c) — y = mx + c',
      summary: 'සරල රේඛීය ප්‍රස්ථාරයක බෑවුම හෙවත් අනුක්‍රමණය (m) හා y-අන්තඃඛණ්ඩය (c) විනාඩි කිහිපයකින් සොයා ගැනීමේ කෙටි ක්‍රමය.',
      formula: 'm = (y₂ − y₁) / (x₂ − x₁)   |   සරල රේඛාව: y = mx + c',
      exampleQ: '2y = 6x − 8 සරල රේඛාවේ අනුක්‍රමණය හා y-අන්තඃඛණ්ඩය සොයන්න.',
      steps: [
        'පියවර 1: y උක්ත කිරීමට දෙපසම 2 න් බෙදන්න.',
        'පියවර 2: y = 3x − 4 ලැබේ.',
        'පියවර 3: y = mx + c සමඟ සැසඳීමෙන් අනුක්‍රමණය m = 3 හා අන්තඃඛණ්ඩය c = −4 වේ.'
      ]
    },
    {
      id: 'l3',
      track: 'sinhala-local',
      gradeTag: 'Grade 10–11 • වාණිජ ගණිතය',
      title: 'කොටස් වෙළඳපොළ, ලාභාංශ හා සුළු පොලී ගණනය',
      summary: 'O/L ප්‍රශ්න පත්‍රයේ අනිවාර්යයෙන් එන කොටස්, ලාභාංශ ආදායම සහ වාර්ෂික සුළු පොලී ගැටලු වරදින්නේ නැතිව විසඳමු.',
      formula: 'සුළු පොලිය I = (P × R × T) / 100  |  කොටස් ගණන = ආයෝජනය ÷ කොටසක මිල',
      exampleQ: 'රු. 50 කොටසක් බැගින් රු. 20,000 ක් ආයෝජනය කර 10% ලාභාංශ ලබයි නම් වාර්ෂික ආදායම කීයද?',
      steps: [
        'පියවර 1: කොටස් ගණන = 20,000 ÷ 50 = 400 කි.',
        'පියවර 2: එක් කොටසක ලාභාංශය = 50 × (10/100) = රු. 5 කි.',
        'පියවර 3: මුළු වාර්ෂික ආදායම = 400 × 5 = රු. 2,000 කි.'
      ]
    },
    {
      id: 'l4',
      track: 'english-local',
      gradeTag: 'Grade 9–11 • Geometry & Angle Constructions',
      title: 'Compass Constructions: 60°, 90°, 45° & 75° Angles',
      summary: 'Learn the exact compass logic behind constructing standard angles cleanly for O/L Paper II Part B construction questions.',
      formula: '60° (Equilateral arc) → Bisect 60° = 30° → Bisect 90° = 45° → 60° + 15° = 75°',
      exampleQ: 'How do you construct a 75° angle using only a ruler and a pair of compasses?',
      steps: [
        'Step 1: Construct a 60° arc and a 90° perpendicular at the vertex.',
        'Step 2: The gap between the 60° ray and 90° ray equals 30°.',
        'Step 3: Bisect that 30° gap into two 15° angles; 60° + 15° = 75°.'
      ]
    },
    {
      id: 'l5',
      track: 'cambridge',
      gradeTag: 'Cambridge IGCSE (0580) • Extended Algebra',
      title: 'Composite & Inverse Functions: fg(x) and f⁻¹(x)',
      summary: 'Master IGCSE Extended functions by working from the inside out for composite functions and swapping x and y for inverse functions.',
      formula: 'fg(x) = f(g(x))   |   To find f⁻¹(x): Let y = f(x), make x the subject, swap y → x.',
      exampleQ: 'Given f(x) = 3x − 4 and g(x) = x² + 1, find fg(2) and f⁻¹(x).',
      steps: [
        'Step 1 (fg(2)): First find g(2) = 2² + 1 = 5.',
        'Step 2: Substitute 5 into f: f(5) = 3(5) − 4 = 11.',
        'Step 3 (f⁻¹(x)): Let y = 3x − 4 → y + 4 = 3x → x = (y + 4)/3 → f⁻¹(x) = (x + 4)/3.'
      ]
    },
    {
      id: 'l6',
      track: 'edexcel',
      gradeTag: 'Edexcel / London 4MA1H • Higher Calculus',
      title: 'Differentiation & Stationary Points (dy/dx)',
      summary: 'A signature Pearson Edexcel 4MA1 Higher topic: differentiate polynomial terms to find gradients, tangents, and turning points.',
      formula: 'If y = axⁿ then dy/dx = anxⁿ⁻¹   |   At stationary points: dy/dx = 0',
      exampleQ: 'Find the coordinates of the turning point on the curve y = x² − 6x + 11.',
      steps: [
        'Step 1: Differentiate term-by-term: dy/dx = 2x − 6.',
        'Step 2: Set dy/dx = 0 → 2x − 6 = 0 → x = 3.',
        'Step 3: Substitute x = 3 into y: y = 3² − 6(3) + 11 = 9 − 18 + 11 = 2. Turning point is (3, 2).'
      ]
    }
  ],

  FORMULAS: [
    { cat: 'Algebra', title: 'Difference of Two Squares (වර්ග දෙකක අන්තරය)', formula: 'a² − b² = (a − b)(a + b)', note: 'Essential for Grade 9–11 & IGCSE factorization' },
    { cat: 'Algebra', title: 'Quadratic Formula (වර්ගජ සමීකරණ සූත්‍රය)', formula: 'x = [−b ± √(b² − 4ac)] / (2a)', note: 'For ax² + bx + c = 0 (a ≠ 0)' },
    { cat: 'Coordinate', title: 'Gradient & Midpoint (අනුක්‍රමණය හා මධ්‍ය ලක්ෂ්‍යය)', formula: 'm = (y₂ − y₁)/(x₂ − x₁)  |  M = ((x₁+x₂)/2, (y₁+y₂)/2)', note: 'Straight line equation: y = mx + c' },
    { cat: 'Geometry', title: 'Pythagoras’ Theorem (පයිතගරස් ප්‍රමේයය)', formula: 'c² = a² + b²', note: 'Right-angled triangles where c is the hypotenuse' },
    { cat: 'Mensuration', title: 'Circle & Sector (වෘත්තය හා කේන්ද්‍රික ඛණ්ඩය)', formula: 'C = 2πr  |  A = πr²  |  Sector Area = (θ/360)πr²', note: 'Arc length = (θ/360) × 2πr' },
    { cat: 'Mensuration', title: 'Cylinder, Cone & Sphere (සිලින්ඩර, කේතු, ගෝල)', formula: 'V(cyl) = πr²h  |  V(cone) = ⅓πr²h  |  V(sphere) = ⁴⁄₃πr³', note: 'Curved surface area of cone = πrl' },
    { cat: 'Trigonometry', title: 'Right-Angled & Non-Right Trig (ත්‍රිකෝණමිතිය)', formula: 'sin θ = O/H, cos θ = A/H, tan θ = O/A  |  a/sin A = b/sin B', note: 'Cosine rule: a² = b² + c² − 2bc cos A' },
    { cat: 'Commercial', title: 'Simple & Compound Interest (සුළු හා වැල් පොලී)', formula: 'SI = PRT/100   |   CI Total A = P(1 + R/100)ⁿ', note: 'Grade 10–11 Local, Cambridge & Edexcel' }
  ],

  YOUTUBE_VIDEOS: [
    {
      cat: 'basics',
      catLabel: 'Basic Maths • මූලික ගණිතය',
      title: 'ගණිතයේ මූලික දැනුම 01 | Mathematics | Kumara Balasooriya',
      desc: '6 සිට 11 ශ්‍රේණි දක්වා සෑම දරුවෙකුම අනිවාර්යයෙන් දැනගත යුතු මූලික ගණිත නීති හා සංඛ්‍යා ක්‍රියා.',
      query: 'ගණිතයේ මූලික දැනුම 01 Kumara Balasooriya aplusmaths9176'
    },
    {
      cat: 'constructions',
      catLabel: 'Constructions • නිර්මාණ',
      title: 'අංශක 60 කෝණය නිවැරදිව අඳින්නෙ මෙහෙමයි | Kumara Balasooriya',
      desc: 'කවකටුව හා අඩිරූල පමණක් භාවිතයෙන් 60° කෝණය නිවැරදිව හා පිරිසිදුව නිර්මාණය කිරීම.',
      query: 'අංශක 60 කෝණය Kumara Balasooriya'
    },
    {
      cat: 'constructions',
      catLabel: 'Constructions • නිර්මාණ',
      title: 'සරලව අංශක 45 ගහමු | Kumara Balasooriya',
      desc: '90° ලම්භකය සමච්ඡේදනය කරමින් 45° කෝණය පහසුවෙන් නිර්මාණය කරන පියවර.',
      query: 'සරලව අංශක 45 ගහමු Kumara Balasooriya'
    },
    {
      cat: 'constructions',
      catLabel: 'Constructions • නිර්මාණ',
      title: 'අංශක 75 කෝණය කවකටුවෙන් | Kumara Balasooriya',
      desc: 'විභාග ප්‍රශ්න පත්‍රවල නිතර අසන 75° කෝණය කවකටුවෙන් නිවැරදිව ඇඳීම.',
      query: 'අංශක 75 කෝණය කවකටුවෙන් Kumara Balasooriya'
    },
    {
      cat: 'graphs',
      catLabel: 'Graphs • ප්‍රස්ථාර',
      title: 'වරදින්නෙ නැතුව ප්‍රස්ථාර පහසුවෙන් ඉගෙන ගනිමු | prasthara | Kumara Balasooriya',
      desc: 'O/L ප්‍රශ්න පත්‍රයේ ලකුණු 10 ක් හිමිවන ප්‍රස්ථාර පාඩම සම්පූර්ණයෙන්ම සරලව.',
      query: 'වරදින්නෙ නැතුව ප්‍රස්ථාර Kumara Balasooriya'
    },
    {
      cat: 'graphs',
      catLabel: 'Graphs • අනුක්‍රමණය',
      title: 'අමාරුයි කියන අනුක්‍රමණය අන්තඃඛණ්ඩය විනාඩි 10 න් | Kumara Balasooriya',
      desc: 'y = mx + c ප්‍රස්ථාර සමීකරණයේ අනුක්‍රමණය හා අන්තඃඛණ්ඩය විනාඩි 10 න් අවබෝධ කරගන්න.',
      query: 'අනුක්‍රමණය අන්තඃඛණ්ඩය විනාඩි 10 න් Kumara Balasooriya'
    },
    {
      cat: 'commercial',
      catLabel: 'Commercial • වාණිජ ගණිතය',
      title: 'kotas weladapola | කොටස්, ලාභාංශ, සුළු පොලී සරලව හරියටම | Kumara Balasooriya',
      desc: 'කොටස් වෙළඳපොළ, ලාභාංශ හා සුළු පොලී ගැටලු පියවරෙන් පියවර සාකච්ඡාව.',
      query: 'kotas weladapola කොටස් ලාභාංශ Kumara Balasooriya'
    },
    {
      cat: 'revision',
      catLabel: 'O/L & Term Revision',
      title: 'O/L දරුවන්ට 03 වන වාර විභාගයට සහ සා/පෙළ ට අත්වැලක් | Grade 11 | Kumara Balasooriya Sir',
      desc: '11 ශ්‍රේණියේ 3 වන වාර විභාගය හා සා/පෙළ විභාගය ඉලක්ක කරගත් විශේෂ පුණරීක්ෂණ වැඩසටහන.',
      query: 'O/L දරුවන්ට 03 වන වාර විභාගයට Kumara Balasooriya'
    }
  ]
};
