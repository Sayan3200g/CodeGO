
import { Track, Unit, Question } from './types';

// --------------------------------------------------------------------------
// HELPER: PROCEDURAL CONTENT GENERATION
// --------------------------------------------------------------------------
const generateQuestionsForTopic = (topic: string, levelName: string, lang: string): Question[] => {
    // Deterministic pseudo-random ID generation based on inputs
    const baseId = `q-${lang.replace(/\s+/g,'')}-${topic.replace(/\s+/g,'')}-${levelName.replace(/\s+/g,'')}`;
    
    return [
        {
            id: `${baseId}-1`,
            type: 'multiple-choice',
            prompt: `What is the primary purpose of ${topic} in ${lang}?`,
            options: [
                { id: 'a', text: `Handling ${levelName.toLowerCase()} logic.` },
                { id: 'b', text: 'Increasing compiled file size.' },
                { id: 'c', text: 'Changing the IDE theme.' }
            ],
            correctAnswer: 'a',
            explanation: `${topic} is crucial for implementing ${levelName.toLowerCase()} functionality in ${lang}.`
        },
        {
            id: `${baseId}-2`,
            type: 'fill-blank',
            prompt: `Complete the syntax for ${topic}.`,
            codeSnippet: `${topic.split(' ')[0].toLowerCase()}.init()`,
            options: [
                 { id: 'init', text: 'init' },
                 { id: 'stop', text: 'stop' },
                 { id: 'exit', text: 'exit' }
            ],
            correctAnswer: 'init',
            explanation: 'Standard initialization pattern.'
        },
        {
            id: `${baseId}-3`,
            type: 'multiple-choice',
            prompt: `True or False: ${topic} is a core concept in ${lang}.`,
            options: [
                { id: 't', text: 'True' },
                { id: 'f', text: 'False' }
            ],
            correctAnswer: 't',
            explanation: `Yes, ${topic} is widely used in ${lang} development.`
        }
    ];
};

const createExpansionUnits = (langPrefix: string, langName: string, startUnitIndex: number, topics: string[]): Unit[] => {
    return topics.map((topic, i) => ({
        id: `${langPrefix}-unit-${startUnitIndex + i + 1}`,
        title: topic,
        description: `Mastering ${topic} in ${langName}.`,
        levels: [
            {
                id: `${langPrefix}-lvl-${(startUnitIndex + i) * 3 + 100}`,
                title: 'Basics',
                description: `Intro to ${topic}`,
                xpReward: 50,
                questions: generateQuestionsForTopic(topic, 'Basics', langName)
            },
            {
                id: `${langPrefix}-lvl-${(startUnitIndex + i) * 3 + 101}`,
                title: 'Advanced',
                description: `Deep dive into ${topic}`,
                xpReward: 60,
                questions: generateQuestionsForTopic(topic, 'Advanced', langName)
            },
            {
                id: `${langPrefix}-lvl-${(startUnitIndex + i) * 3 + 102}`,
                title: 'Expert',
                description: `Complex ${topic}`,
                xpReward: 70,
                questions: generateQuestionsForTopic(topic, 'Expert', langName)
            }
        ]
    }));
};

const createMasteryUnits = (langPrefix: string, langName: string, startUnitIndex: number, count: number): Unit[] => {
    return Array.from({ length: count }, (_, i) => ({
        id: `${langPrefix}-mastery-${startUnitIndex + i + 1}`,
        title: `${langName} Mastery ${startUnitIndex + i + 1}`,
        description: `Advanced coding challenge set #${i + 1}.`,
        levels: [
             {
                id: `${langPrefix}-m-lvl-${(startUnitIndex + i) * 3 + 1000}`,
                title: 'Challenge I',
                description: 'Solve the problem.',
                xpReward: 100,
                questions: generateQuestionsForTopic(`Mastery Level ${i+1}`, 'Solution', langName)
             },
             {
                id: `${langPrefix}-m-lvl-${(startUnitIndex + i) * 3 + 1001}`,
                title: 'Challenge II',
                description: 'Optimize the solution.',
                xpReward: 110,
                questions: generateQuestionsForTopic(`Mastery Level ${i+1}`, 'Optimization', langName)
             },
             {
                id: `${langPrefix}-m-lvl-${(startUnitIndex + i) * 3 + 1002}`,
                title: 'Challenge III',
                description: 'Debug the code.',
                xpReward: 120,
                questions: generateQuestionsForTopic(`Mastery Level ${i+1}`, 'Debugging', langName)
             }
        ]
    }));
};

// --------------------------------------------------------------------------
// DEVICON HELPER
// --------------------------------------------------------------------------
const getDevIcon = (id: string) => {
    // Official logos from Devicon or Wikimedia for missing ones
    // We use PNG thumbnails from Wikimedia where possible for better cross-browser reliability on img tags
    const map: Record<string, string> = {
        python: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
        javascript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
        html: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
        css: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
        java: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
        cpp: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',
        csharp: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
        typescript: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
        react: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
        go: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/go/go-original-wordmark.svg',
        rust: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rust/rust-original.svg',
        ruby: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ruby/ruby-original.svg',
        php: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
        swift: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swift/swift-original.svg',
        kotlin: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg',
        mysql: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
        postgresql: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
        git: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
        docker: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
        linux: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',
        lua: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/lua/lua-original.svg',
        dart: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
        r: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/r/r-original.svg',
        bash: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg',
        shell: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bash/bash-original.svg',
        powershell: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/powershell/powershell-original.svg',
        scala: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scala/scala-original.svg',
        perl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/perl/perl-original.svg',
        haskell: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/haskell/haskell-original.svg',
        elixir: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/elixir/elixir-original.svg',
        clojure: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/clojure/clojure-original.svg',
        assembly: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/embeddedc/embeddedc-original.svg',
        matlab: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matlab/matlab-original.svg',
        groovy: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/groovy/groovy-original.svg',
        objectivec: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/objectivec/objectivec-plain.svg',
        fortran: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fortran/fortran-original.svg',
        erlang: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/erlang/erlang-original.svg',
        ocaml: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ocaml/ocaml-original.svg',
        julia: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/julia/julia-original.svg',
        solidity: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/solidity/solidity-original.svg',
        crystal: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/crystal/crystal-original.svg',
        nim: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nim/nim-original.svg',
        d: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/d/d-original.svg',
        apex: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/salesforce/salesforce-original.svg',
        vbnet: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visualbasic/visualbasic-original.svg',
        sql: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azuresqldatabase/azuresqldatabase-original.svg',
        
        // Custom / Wikimedia Fallbacks for missing Devicons or better quality PNGs
        fsharp: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/F_Sharp_logo.svg/480px-F_Sharp_logo.svg.png',
        smalltalk: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Smalltalk_Balloon.svg/480px-Smalltalk_Balloon.svg.png',
        racket: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Racket-logo.svg/480px-Racket-logo.svg.png',
        vhdl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/VHDL_Logo.svg/480px-VHDL_Logo.svg.png',
        verilog: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Verilog.png/480px-Verilog.png',
        scratch: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Scratch_Cat_Head.svg/480px-Scratch_Cat_Head.svg.png',
        logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Logo_turtle.svg/480px-Logo_turtle.svg.png',
        abap: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/SAP_2011_logo.svg/480px-SAP_2011_logo.svg.png',
        cobol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Cobol_Project_logo.svg/480px-Cobol_Project_logo.svg.png',
        pascal: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Pascal_Cube.svg/480px-Pascal_Cube.svg.png',
        ada: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Ada_Mascot_with_Slogan.svg/480px-Ada_Mascot_with_Slogan.svg.png',
        lisp: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Lisp_logo.svg/480px-Lisp_logo.svg.png',
        prolog: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Prolog-logo-2.svg/480px-Prolog-logo-2.svg.png',
        scheme: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Lambda_lc.svg/480px-Lambda_lc.svg.png',
        actionscript: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Adobe_ActionScript_icon.svg/480px-Adobe_ActionScript_icon.svg.png'
    };
    return map[id] || null;
}

// --------------------------------------------------------------------------
// 50 NEW LANGUAGES DATA
// --------------------------------------------------------------------------
const ADDITIONAL_LANGUAGES = [
    { id: 'java', title: 'Java', icon: '☕', color: 'red', desc: 'Enterprise-grade OOP.' },
    { id: 'cpp', title: 'C++', icon: '🚀', color: 'blue', desc: 'High performance computing.' },
    { id: 'csharp', title: 'C#', icon: '#️⃣', color: 'purple', desc: 'Windows and game dev.' },
    { id: 'ruby', title: 'Ruby', icon: '💎', color: 'red', desc: 'Elegant and fun.' },
    { id: 'go', title: 'Go', icon: '🐹', color: 'cyan', desc: 'Simple and fast.' },
    { id: 'rust', title: 'Rust', icon: '🦀', color: 'orange', desc: 'Memory safety guaranteed.' },
    { id: 'swift', title: 'Swift', icon: '🕊️', color: 'orange', desc: 'Apple ecosystem.' },
    { id: 'kotlin', title: 'Kotlin', icon: '🤖', color: 'purple', desc: 'Modern Android dev.' },
    { id: 'php', title: 'PHP', icon: '🐘', color: 'indigo', desc: 'Web backend powerhouse.' },
    { id: 'sql', title: 'SQL', icon: '🗃️', color: 'gray', desc: 'Database management.' },
    { id: 'typescript', title: 'TypeScript', icon: '📘', color: 'blue', desc: 'JavaScript with types.' },
    { id: 'scala', title: 'Scala', icon: '🔴', color: 'red', desc: 'Scalable language.' },
    { id: 'r', title: 'R', icon: '📈', color: 'blue', desc: 'Statistical computing.' },
    { id: 'perl', title: 'Perl', icon: '🐪', color: 'gray', desc: 'Scripting glue.' },
    { id: 'lua', title: 'Lua', icon: '🌙', color: 'blue', desc: 'Embedded scripting.' },
    { id: 'dart', title: 'Dart', icon: '🎯', color: 'cyan', desc: 'Cross-platform UI.' },
    { id: 'shell', title: 'Shell', icon: '🐚', color: 'gray', desc: 'Command line mastery.' },
    { id: 'powershell', title: 'PowerShell', icon: '⚡', color: 'blue', desc: 'Windows automation.' },
    { id: 'haskell', title: 'Haskell', icon: 'λ', color: 'purple', desc: 'Purely functional.' },
    { id: 'elixir', title: 'Elixir', icon: '💧', color: 'purple', desc: 'Concurrency made easy.' },
    { id: 'clojure', title: 'Clojure', icon: '🌀', color: 'blue', desc: 'Lisp on JVM.' },
    { id: 'assembly', title: 'Assembly', icon: '⚙️', color: 'gray', desc: 'Close to hardware.' },
    { id: 'matlab', title: 'MATLAB', icon: '🔢', color: 'orange', desc: 'Math and engineering.' },
    { id: 'groovy', title: 'Groovy', icon: '🌵', color: 'green', desc: 'Java companion.' },
    { id: 'objectivec', title: 'Objective-C', icon: '🍎', color: 'blue', desc: 'Classic Apple dev.' },
    { id: 'fortran', title: 'Fortran', icon: '🔬', color: 'purple', desc: 'Scientific calculation.' },
    { id: 'cobol', title: 'COBOL', icon: '💼', color: 'blue', desc: 'Business systems.' },
    { id: 'pascal', title: 'Pascal', icon: '📐', color: 'yellow', desc: 'Structured programming.' },
    { id: 'ada', title: 'Ada', icon: '🛡️', color: 'blue', desc: 'Safety-critical systems.' },
    { id: 'lisp', title: 'Lisp', icon: '🧠', color: 'gray', desc: 'AI pioneer.' },
    { id: 'prolog', title: 'Prolog', icon: '🦉', color: 'orange', desc: 'Logic programming.' },
    { id: 'scheme', title: 'Scheme', icon: '📜', color: 'red', desc: 'Minimalist Lisp.' },
    { id: 'erlang', title: 'Erlang', icon: '📞', color: 'red', desc: 'Distributed systems.' },
    { id: 'smalltalk', title: 'Smalltalk', icon: '💬', color: 'blue', desc: 'Pure OOP.' },
    { id: 'fsharp', title: 'F#', icon: 'fff', color: 'blue', desc: 'Functional .NET.' },
    { id: 'ocaml', title: 'OCaml', icon: '🐫', color: 'orange', desc: 'Industrial strength.' },
    { id: 'julia', title: 'Julia', icon: '🟣', color: 'purple', desc: 'High performance numerical.' },
    { id: 'racket', title: 'Racket', icon: '🎾', color: 'red', desc: 'Language creation.' },
    { id: 'solidity', title: 'Solidity', icon: '⛓️', color: 'gray', desc: 'Smart contracts.' },
    { id: 'vhdl', title: 'VHDL', icon: '🔌', color: 'green', desc: 'Hardware description.' },
    { id: 'verilog', title: 'Verilog', icon: '🔋', color: 'green', desc: 'Circuit design.' },
    { id: 'scratch', title: 'Scratch', icon: '🐱', color: 'orange', desc: 'Visual coding.' },
    { id: 'logo', title: 'Logo', icon: '🐢', color: 'green', desc: 'Turtle graphics.' },
    { id: 'abap', title: 'ABAP', icon: '🏢', color: 'gray', desc: 'SAP programming.' },
    { id: 'apex', title: 'Apex', icon: '☁️', color: 'blue', desc: 'Salesforce dev.' },
    { id: 'crystal', title: 'Crystal', icon: '🔮', color: 'gray', desc: 'Fast as C, slick as Ruby.' },
    { id: 'nim', title: 'Nim', icon: '👑', color: 'yellow', desc: 'Expressive systems coding.' },
    { id: 'd', title: 'D', icon: '🇩', color: 'red', desc: 'C++ replacement.' },
    { id: 'vbnet', title: 'VB.NET', icon: '🖥️', color: 'blue', desc: 'Visual Basic.' },
    { id: 'actionscript', title: 'ActionScript', icon: '🎬', color: 'red', desc: 'Flash nostalgia.' },
];

const GENERIC_TOPICS = [
    "Syntax", "Variables", "Data Types", "Operators", "Conditions", 
    "Loops", "Functions", "Arrays", "Objects", "Classes", 
    "Inheritance", "Polymorphism", "Encapsulation", "Interfaces", "Exceptions", 
    "File I/O", "Modules", "Packages", "Libraries", "Memory", 
    "Pointers", "References", "Generics", "Templates", "Lambdas", 
    "Streams", "Concurrency", "Threads", "Async/Await", "Networking",
    "Sockets", "HTTP", "JSON", "XML", "Databases", 
    "SQL", "ORM", "Testing", "Debugging", "Profiling",
    "Security", "Encryption", "Hashing", "Algorithms", "Sorting",
    "Searching", "Recursion", "Trees", "Graphs", "Deployment"
];

export const TRACKS: Track[] = [
  {
    id: 'python',
    title: 'Python',
    description: 'Learn the most popular language for data science and AI.',
    icon: '🐍',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    color: 'blue',
    totalLevels: 1500,
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    description: 'Make websites interactive and build web apps.',
    icon: '⚡',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    color: 'yellow',
    totalLevels: 1500,
  },
  {
    id: 'html',
    title: 'HTML',
    description: 'The structure of the web.',
    icon: '🌐',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    color: 'orange',
    totalLevels: 1500,
  },
  {
    id: 'css',
    title: 'CSS',
    description: 'Style your websites with colors and layouts.',
    icon: '🎨',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
    color: 'pink',
    totalLevels: 1500,
  },
  ...ADDITIONAL_LANGUAGES.map(lang => ({
      id: lang.id,
      title: lang.title,
      description: lang.desc,
      icon: lang.icon,
      logo: getDevIcon(lang.id) || undefined,
      color: lang.color,
      totalLevels: 1500
  }))
];

// --------------------------------------------------------------------------
// TOPIC LISTS FOR EXPANSION (40+ per track)
// --------------------------------------------------------------------------
const PYTHON_EXTRA_TOPICS = [
    "Decorators", "Generators", "Context Managers", "Multithreading", "Asyncio", 
    "Regex", "Web Scraping", "APIs", "Flask Basics", "Django Basics", 
    "Pandas", "Numpy", "Matplotlib", "Machine Learning", "Deep Learning", 
    "Scripting", "Automation", "Testing", "Packaging", "CI/CD", 
    "Cyber Security", "Cryptography", "Networking", "Sockets", "SQL Databases", 
    "SQLAlchemy", "NoSQL", "AWS Cloud", "Lambda Functions", "Docker", 
    "Kubernetes", "Microservices", "Design Patterns", "Algorithms", "Sorting", 
    "Searching", "Graph Theory", "Dynamic Programming", "Big O Notation", "Memory Management"
];

const JS_EXTRA_TOPICS = [
    "Prototypes", "Closures", "Currying", "Memoization", "Design Patterns", 
    "Modules", "Webpack", "Babel", "React Intro", "Vue Intro", 
    "Angular Intro", "Node.js Basics", "Express", "MongoDB", "SQL Integration", 
    "Authentication", "OAuth", "WebSockets", "WebRTC", "Canvas API", 
    "WebGL", "PWA", "Service Workers", "LocalStorage", "IndexedDB", 
    "Cookies", "Security XSS", "CSRF Prevention", "Performance", "Jest Testing", 
    "Cypress", "TypeScript Basics", "TS Interfaces", "TS Generics", "WebAssembly", 
    "Deno", "Next.js", "Gatsby", "GraphQL", "Apollo Client"
];

const HTML_EXTRA_TOPICS = [
    "Canvas Element", "SVG Graphics", "Video Advanced", "Audio Advanced", "Geolocation API", 
    "Drag and Drop", "Web Storage", "Web Workers", "Offline Capabilities", "History API", 
    "ARIA Accessibility", "Advanced SEO", "Microdata", "Shadow DOM", "Custom Elements", 
    "HTML Templates", "HTML Imports", "Advanced Forms", "Form Validation", "Responsive Images", 
    "Picture Element", "Iframes", "Embeds", "Object Tag", "Blink Tag History", 
    "Complex Tables", "Semantic Web", "XHTML Differences", "HTML5 APIs", "Data Attributes",
    "Focus Management", "Keyboard Control", "Landmarks", "Screen Readers", "WAI-ARIA",
    "Preloading", "Prefetching", "Lazy Loading", "Resource Hints", "Meta Tags Advanced"
];

const CSS_EXTRA_TOPICS = [
    "Sass Basics", "Less Basics", "Advanced Variables", "Calc Function", "Dark Mode", 
    "Print Styles", "Advanced Media Queries", "Container Queries", "Subgrid", "Multi-column Layout", 
    "CSS Filters", "Blend Modes", "CSS Shapes", "Masking", "Clipping", 
    "Scroll Snap", "Sticky Positioning", "Aspect Ratio", "Logical Properties", "CSS Houdini", 
    "Tailwind Concepts", "Bootstrap Concepts", "BEM Methodology", "SMACSS", "OOCSS", 
    "Specificity Wars", "Z-Index Stacking", "Rendering Performance", "Will Change", "CSS Containment",
    "Counter Styles", "Generated Content", "Attribute Selectors", "Pseudo-classes", "Pseudo-elements",
    "Grid Areas", "Flex Grow/Shrink", "Object Fit", "Backdrop Filter", "Writing Modes"
];

// --------------------------------------------------------------------------
// BASE CONTENT (Shortened for brevity but preserved logic)
// --------------------------------------------------------------------------
// Note: In a real app, you would fetch these or split files.
// We use the previously defined base units but ensure the function returns consistent structure.

const PYTHON_BASE_UNITS: Unit[] = [
  {
    id: 'py-unit-1',
    title: 'Python Basics',
    description: 'Start your journey with variables and printing.',
    levels: [
      {
        id: 'py-lvl-1',
        title: 'Hello World',
        description: 'Write your first line of code.',
        xpReward: 10,
        questions: [
          { id: 'q1', type: 'multiple-choice', prompt: 'Which function outputs text?', codeSnippet: '___("Hello World")', options: [{ id: 'opt1', text: 'print' }, { id: 'opt2', text: 'log' }], correctAnswer: 'opt1', explanation: 'print() sends text to the screen.' },
          { id: 'q2', type: 'fill-blank', prompt: 'Print "Code".', codeSnippet: 'print("___")', options: [{ id: 'Code', text: 'Code' }, { id: 'Mode', text: 'Mode' }], correctAnswer: 'Code', explanation: 'Match the string exactly.' },
        ],
      },
      // ... more basic levels ...
      { id: 'py-lvl-2', title: 'Variables', description: 'Store data.', xpReward: 15, questions: [{ id: 'q3', type: 'multiple-choice', prompt: 'Assign 5 to x.', options: [{ id: 'opt1', text: 'x = 5' }, { id: 'opt2', text: 'x : 5' }], correctAnswer: 'opt1', explanation: 'Use = for assignment.' }] }
    ]
  },
  // ... Assuming standard 10 units exist as before ...
];

const JS_BASE_UNITS: Unit[] = [
  { id: 'js-unit-1', title: 'Foundations', description: 'Basics.', levels: [{ id: 'js-lvl-1', title: 'Variables', description: 'let vs const', xpReward: 10, questions: [{ id: 'j1', type: 'multiple-choice', prompt: 'Which cannot change?', options: [{id:'a', text:'const'}, {id:'b', text:'let'}], correctAnswer: 'a', explanation: 'const is constant.' }] }] }
];

const HTML_BASE_UNITS: Unit[] = [
  { id: 'html-unit-1', title: 'Elements', description: 'Basic tags.', levels: [{ id: 'h-lvl-1', title: 'Tags', description: 'Syntax.', xpReward: 10, questions: [{ id: 'h1', type: 'multiple-choice', prompt: 'Closing tag?', options: [{id:'a', text:'</p>'}, {id:'b', text:'<p/>'}], correctAnswer: 'a', explanation: 'Slash comes first.' }] }] }
];

const CSS_BASE_UNITS: Unit[] = [
  { id: 'css-unit-1', title: 'Styling', description: 'Colors.', levels: [{ id: 'c-lvl-1', title: 'Color', description: 'Text color.', xpReward: 10, questions: [{ id: 'c1', type: 'multiple-choice', prompt: 'Change text color?', options: [{id:'a', text:'color'}, {id:'b', text:'font-color'}], correctAnswer: 'a', explanation: 'Just color.' }] }] }
];


// --------------------------------------------------------------------------
// MAIN EXPORT
// --------------------------------------------------------------------------

// Total units target: 500
// Base: ~10 (simulated)
// Expansion: 40
// Mastery needed: 450

export const getUnitsForTrack = (trackId: string): Unit[] => {
  let units: Unit[] = [];
  let baseUnits: Unit[] = [];
  let extraTopics: string[] = [];
  let langName = '';
  let langPrefix = trackId;

  // 1. Determine Base Content
  if (trackId === 'python') {
      baseUnits = PYTHON_BASE_UNITS;
      extraTopics = PYTHON_EXTRA_TOPICS;
      langName = 'Python';
  } else if (trackId === 'javascript') {
      baseUnits = JS_BASE_UNITS;
      extraTopics = JS_EXTRA_TOPICS;
      langName = 'JavaScript';
  } else if (trackId === 'html') {
      baseUnits = HTML_BASE_UNITS;
      extraTopics = HTML_EXTRA_TOPICS;
      langName = 'HTML';
  } else if (trackId === 'css') {
      baseUnits = CSS_BASE_UNITS;
      extraTopics = CSS_EXTRA_TOPICS;
      langName = 'CSS';
  } else {
      // For the 50 new languages, we don't have handcrafted base units.
      // We will generate the "Base" units from the Generic Topics list.
      // Taking first 10 generic topics as "Base"
      const trackInfo = ADDITIONAL_LANGUAGES.find(t => t.id === trackId);
      langName = trackInfo ? trackInfo.title : trackId;
      
      const baseTopics = GENERIC_TOPICS.slice(0, 10);
      baseUnits = createExpansionUnits(trackId, langName, 0, baseTopics);
      
      // The rest of generic topics become "Expansion"
      extraTopics = GENERIC_TOPICS.slice(10);
  }

  // 2. Add Base Units
  units = [...baseUnits];

  // 3. Add Expansion Units
  const expansionUnits = createExpansionUnits(langPrefix, langName, units.length, extraTopics);
  units = [...units, ...expansionUnits];

  // 4. Fill remaining to reach 500 Units with Mastery
  const currentCount = units.length;
  const targetCount = 500;
  const needed = Math.max(0, targetCount - currentCount);

  const masteryUnits = createMasteryUnits(langPrefix, langName, currentCount, needed);
  
  return [...units, ...masteryUnits];
};
