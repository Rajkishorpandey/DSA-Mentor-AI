import { 
  DatabaseTable, 
  FolderNode, 
  ApiGroup, 
  ArchitecturalComponent, 
  ModuleDetail, 
  FlowStep 
} from './types';

export const SYSTEM_ARCH_COMPONENTS: ArchitecturalComponent[] = [
  {
    id: 'client',
    name: 'React SPA Client',
    category: 'client',
    technologies: ['React JS', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
    description: 'Provides a highly interactive, responsive Web UI featuring real-time IDE, syntax highlighting, active canvas roadmaps, live chat, and student dashboard analytics.',
    responsibilities: [
      'Render dynamic interactive DSA roadmaps and real-time state.',
      'Provide an interactive code editor supporting multiple languages.',
      'Manage authentication state via client-side Context/Secure HTTPOnly Cookies.',
      'Establish WebSocket connections to receive live chat updates and AI progression events.'
    ],
    connections: [
      { targets: ['gateway'], description: 'Sends AJAX/WebSocket requests secured by HTTPOnly state or JWT bearers.' }
    ]
  },
  {
    id: 'gateway',
    name: 'Nginx API Gateway & Reverse Proxy',
    category: 'gateway',
    technologies: ['Nginx', 'Docker Compose'],
    description: 'Sits at the edge of the private secure virtual network. Directs client traffic strictly to React static build paths or routes API requests to the unified Spring Boot service.',
    responsibilities: [
      'Configure single entry point for Port 80 (HTTP) to HTTPS redirect rules.',
      'Provide SSL Termination with Let\'s Encrypt certificates.',
      'Proxy /api/v1/* calls to Spring Boot app container.',
      'Handle client-side router rewrites for standard static HTML assets.'
    ],
    connections: [
      { targets: ['security'], description: 'Routes secure HTTP requests to security filter chain.' }
    ]
  },
  {
    id: 'security',
    name: 'Spring Security Filter Chain & JWT Validator',
    category: 'security',
    technologies: ['Spring Security 6', 'JWT', 'Bcrypt'],
    description: 'Intercepts incoming stateless requests to authorize endpoints. Decodes JWT signatures, manages role clearances (ROLE_STUDENT, ROLE_ADMIN), and populates SecurityContext.',
    responsibilities: [
      'Enforce Password encryption using BcryptPasswordEncoder.',
      'Extract, decode, and validate Authorization header JWT components.',
      'Manage CORS and Cross-Site Request Forgery (CSRF) protection states.',
      'Pre-authorize method execution levels across controllers via specialized Spring expressions.'
    ],
    connections: [
      { targets: ['app'], description: 'Forwards authorized execution contexts' }
    ]
  },
  {
    id: 'app',
    name: 'Spring Boot 3 Core Backend (Spring Web & Service Framework)',
    category: 'app',
    technologies: ['Spring Boot 3.x', 'Java 21 (Virtual Threads Enabled)', 'Spring Event Bus', 'HikariCP'],
    description: 'Drives core application rules, schedules compilation workers, executes sandbox assessments, coordinates active chats, and integrates advanced generative features.',
    responsibilities: [
      'Implement multi-tier architecture using Enterprise REST controllers, Transactional services, and JPA repositories.',
      'Spur background code compilation safely in decoupled docker containers using Java 21 native Virtual Threads (Loom).',
      'Manage test execution pipelines against custom user submissions.',
      'Dispatch message events via WebSockets to concurrent active sockets.'
    ],
    connections: [
      { targets: ['storage', 'ai'], description: 'Queries state/logs and delegates evaluation requests' }
    ]
  },
  {
    id: 'ai',
    name: 'Gemini Generative API Integration Engine',
    category: 'ai',
    technologies: ['@google/genai SDK (Java/TypeScript SDK Integration)', 'Gemini 2.5 Flash'],
    description: 'Our core AI tutor service. In charge of real-time deep code evaluation, intelligent complexity verification (time/space Big-O), personal roadmap generators, and reactive chatbot messaging.',
    responsibilities: [
      'Generate personalized dynamic DSA curricula based on a student\'s performance gap.',
      'Assess code syntax, logic loopholes, and trace back edge-case errors using structured JSON outputs.',
      'Synthesize human-like, non-spoiling mentorship prompts designed to guide without revealing correct raw answers immediately.'
    ],
    connections: [
      { targets: ['app'], description: 'Yields structured analysis, hints, and roadmap structures.' }
    ]
  },
  {
    id: 'storage',
    name: 'MySQL Database Cluster (Primary Storage)',
    category: 'storage',
    technologies: ['MySQL 8.0', 'HikariCP', 'Spring Data JPA / Hibernate'],
    description: 'Provides durable cloud persistence for users, DSA problems, granular code submissions, personalized roadmaps, message logs, and performance metrics.',
    responsibilities: [
      'Store application tables with absolute integrity using foreign keys and strict constraints.',
      'Index heavy-query columns such as user emails, problem categories, and submission status to optimize paging.',
      'Coordinate atomicity and transaction isolations via declarative Spring @Transactional hooks.'
    ],
    connections: []
  }
];

export const DATABASE_DESIGN: DatabaseTable[] = [
  {
    name: 'users',
    description: 'Stores core authentication credentials and roles for students and instructors/administrators.',
    columns: [
      { name: 'id', type: 'BIGINT (PK)', constraint: 'AUTO_INCREMENT, NOT NULL', description: 'Primary identifier.' },
      { name: 'username', type: 'VARCHAR(50)', constraint: 'UNIQUE, NOT NULL', description: 'User chosen nickname.' },
      { name: 'email', type: 'VARCHAR(100)', constraint: 'UNIQUE, NOT NULL', description: 'Email address (used for secure login credential).' },
      { name: 'password_hash', type: 'VARCHAR(255)', constraint: 'NOT NULL', description: 'Bcrypt encrypted password hash.' },
      { name: 'role', type: 'ENUM(\'STUDENT\', \'ADMIN\', \'MENTOR\')', constraint: 'NOT NULL, DEFAULT \'STUDENT\'', description: 'System privilege level.' },
      { name: 'created_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP', description: 'Creation DateTime.' },
      { name: 'updated_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP ON UPDATE', description: 'Last revision DateTime.' }
    ],
    indexes: [
      { name: 'idx_users_email', columns: ['email'], type: 'UNIQUE BTREE' }
    ],
    relations: [
      { fromColumn: 'id', toTable: 'user_profiles', toColumn: 'user_id', relationshipType: '1-to-1' },
      { fromColumn: 'id', toTable: 'code_submissions', toColumn: 'user_id', relationshipType: '1-to-N' },
      { fromColumn: 'id', toTable: 'dynamic_roadmaps', toColumn: 'user_id', relationshipType: '1-to-N' }
    ]
  },
  {
    name: 'user_profiles',
    description: 'Captures descriptive biographical and DSA status metrics detailing student targets and skill rating.',
    columns: [
      { name: 'id', type: 'BIGINT (PK)', constraint: 'AUTO_INCREMENT, NOT NULL', description: 'Primary identifier.' },
      { name: 'user_id', type: 'BIGINT (FK)', constraint: 'UNIQUE, NOT NULL', description: 'Links profile directly to User root record.' },
      { name: 'target_company', type: 'VARCHAR(100)', constraint: 'NULL', description: 'Student targeted corporate destination (e.g. Google, Meta).' },
      { name: 'skill_level', type: 'ENUM(\'BEGINNER\', \'INTERMEDIATE\', \'ADVANCED\')', constraint: 'DEFAULT \'BEGINNER\'', description: 'Currently assessed skill bucket.' },
      { name: 'streak_count', type: 'INT', constraint: 'DEFAULT 0', description: 'Consecutive daily coding streaks active.' },
      { name: 'max_streak', type: 'INT', constraint: 'DEFAULT 0', description: 'Longest tracked code streak.' },
      { name: 'experience_points', type: 'INT', constraint: 'DEFAULT 0', description: 'Gamified points awarded for solved concepts.' }
    ],
    indexes: [
      { name: 'idx_profiles_user', columns: ['user_id'], type: 'UNIQUE BTREE' }
    ],
    relations: [
      { fromColumn: 'user_id', toTable: 'users', toColumn: 'id', relationshipType: '1-to-1' }
    ]
  },
  {
    name: 'problems',
    description: 'Curated pool of classic and modern DSA exercises complete with descriptions, expected constraints, and testing criteria.',
    columns: [
      { name: 'id', type: 'BIGINT (PK)', constraint: 'AUTO_INCREMENT, NOT NULL', description: 'Primary identifier.' },
      { name: 'title', type: 'VARCHAR(150)', constraint: 'NOT NULL', description: 'Clean display title (e.g., "Merge K Sorted Lists").' },
      { name: 'slug', type: 'VARCHAR(150)', constraint: 'UNIQUE, NOT NULL', description: 'URL-friendly tokenized identifier.' },
      { name: 'description', type: 'TEXT', constraint: 'NOT NULL', description: 'Markdown problem specification, constraints, and examples.' },
      { name: 'difficulty', type: 'ENUM(\'EASY\', \'MEDIUM\', \'HARD\')', constraint: 'NOT NULL', description: 'Difficulty tier.' },
      { name: 'category', type: 'VARCHAR(50)', constraint: 'NOT NULL', description: 'Algorithmic tag (e.g., Arrays, Dynamic-Programming, Graphs).' },
      { name: 'time_limit_ms', type: 'INT', constraint: 'DEFAULT 1000', description: 'Allowed execution duration ceiling.' },
      { name: 'memory_limit_mb', type: 'INT', constraint: 'DEFAULT 256', description: 'Allowed RAM memory ceiling.' },
      { name: 'boilerplate_templates', type: 'TEXT', constraint: 'NOT NULL', description: 'JSON structure mapping code starters for JS, Java, C++.' },
      { name: 'test_cases_json', type: 'TEXT', constraint: 'NOT NULL', description: 'JSON holding visible and hidden automated tests with inputs/expected responses.' }
    ],
    indexes: [
      { name: 'idx_problems_category', columns: ['category'], type: 'BTREE' },
      { name: 'idx_problems_difficulty', columns: ['difficulty'], type: 'BTREE' }
    ],
    relations: [
      { fromColumn: 'id', toTable: 'code_submissions', toColumn: 'problem_id', relationshipType: '1-to-N' },
      { fromColumn: 'id', toTable: 'roadmap_nodes', toColumn: 'problem_id', relationshipType: '1-to-N' }
    ]
  },
  {
    name: 'code_submissions',
    description: 'Tracks user compilation responses, sandbox evaluation outcomes, and subsequent AI mentor feedbacks.',
    columns: [
      { name: 'id', type: 'BIGINT (PK)', constraint: 'AUTO_INCREMENT, NOT NULL', description: 'Primary identifier.' },
      { name: 'user_id', type: 'BIGINT (FK)', constraint: 'NOT NULL', description: 'Solver identifier.' },
      { name: 'problem_id', type: 'BIGINT (FK)', constraint: 'NOT NULL', description: 'Problem evaluated.' },
      { name: 'code_snippet', type: 'TEXT', constraint: 'NOT NULL', description: 'Submitted program string.' },
      { name: 'language', type: 'VARCHAR(20)', constraint: 'NOT NULL', description: 'Programming language chosen (e.g., javascript, java, cpp).' },
      { name: 'status', type: 'ENUM(\'ACCEPTED\', \'WRONG_ANSWER\', \'TIME_LIMIT_EXCEEDED\', \'COMPILE_ERROR\', \'RUNTIME_ERROR\')', constraint: 'NOT NULL', description: 'Sandbox judge resolution.' },
      { name: 'execution_time_ms', type: 'INT', constraint: 'DEFAULT 0', description: 'Observed sandboxed execution runtime.' },
      { name: 'passed_cases', type: 'INT', constraint: 'NOT NULL', description: 'Total automated unit tests passed.' },
      { name: 'total_cases', type: 'INT', constraint: 'NOT NULL', description: 'Total automated unit tests requested.' },
      { name: 'ai_feedback_json', type: 'TEXT', constraint: 'NULL', description: 'Semantic response (complexity metrics, hint patterns, logical flaws) produced by the Gemini backend.' },
      { name: 'created_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP', description: 'Submission timestamp.' }
    ],
    indexes: [
      { name: 'idx_submissions_user_prob', columns: ['user_id', 'problem_id'], type: 'BTREE' },
      { name: 'idx_submissions_status', columns: ['status'], type: 'BTREE' }
    ],
    relations: [
      { fromColumn: 'user_id', toTable: 'users', toColumn: 'id', relationshipType: '1-to-N' },
      { fromColumn: 'problem_id', toTable: 'problems', toColumn: 'id', relationshipType: '1-to-N' }
    ]
  },
  {
    name: 'dynamic_roadmaps',
    description: 'Orchestrates the customized progress paths initiated by AI according to personalized career timeline settings.',
    columns: [
      { name: 'id', type: 'BIGINT (PK)', constraint: 'AUTO_INCREMENT, NOT NULL', description: 'Primary identifier.' },
      { name: 'user_id', type: 'BIGINT (FK)', constraint: 'NOT NULL', description: 'Roadmap owner reference.' },
      { name: 'title', type: 'VARCHAR(150)', constraint: 'NOT NULL', description: 'Human name describing intent (e.g. "FAANG Graph Domination").' },
      { name: 'focus_category', type: 'VARCHAR(50)', constraint: 'NOT NULL', description: 'Core algorithmic focal point.' },
      { name: 'total_milestones', type: 'INT', constraint: 'DEFAULT 0', description: 'Total nodes configured on curriculum chain.' },
      { name: 'is_active', type: 'BOOLEAN', constraint: 'DEFAULT TRUE', description: 'Toggles active display.' },
      { name: 'created_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP', description: 'Instantiated timestamp.' }
    ],
    indexes: [
      { name: 'idx_roadmap_user', columns: ['user_id'], type: 'BTREE' }
    ],
    relations: [
      { fromColumn: 'user_id', toTable: 'users', toColumn: 'id', relationshipType: '1-to-N' },
      { fromColumn: 'id', toTable: 'roadmap_nodes', toColumn: 'roadmap_id', relationshipType: '1-to-N' }
    ]
  },
  {
    name: 'roadmap_nodes',
    description: 'Granular step milestones mapped within dynamic roadmaps linking users to sequence exercises.',
    columns: [
      { name: 'id', type: 'BIGINT (PK)', constraint: 'AUTO_INCREMENT, NOT NULL', description: 'Primary identifier.' },
      { name: 'roadmap_id', type: 'BIGINT (FK)', constraint: 'NOT NULL', description: 'Mapping roadmap identifier.' },
      { name: 'problem_id', type: 'BIGINT (FK)', constraint: 'NOT NULL', description: 'Specific DSA exercise mapping.' },
      { name: 'step_order', type: 'INT', constraint: 'NOT NULL', description: 'Sequential level index (ascending).' },
      { name: 'status', type: 'ENUM(\'LOCKED\', \'AVAILABLE\', \'COMPLETED\')', constraint: 'DEFAULT \'LOCKED\'', description: 'Current user checkpoint access.' },
      { name: 'ai_justification', type: 'VARCHAR(255)', constraint: 'NULL', description: 'Short semantic prompt from AI explaining why this next problem is chosen.' }
    ],
    indexes: [
      { name: 'idx_nodes_roadmap_order', columns: ['roadmap_id', 'step_order'], type: 'BTREE' }
    ],
    relations: [
      { fromColumn: 'roadmap_id', toTable: 'dynamic_roadmaps', toColumn: 'id', relationshipType: '1-to-N' },
      { fromColumn: 'problem_id', toTable: 'problems', toColumn: 'id', relationshipType: '1-to-N' }
    ]
  },
  {
    name: 'live_chats',
    description: 'Retains thread archives and websocket histories binding active students to AI counselors or certified physical mentors.',
    columns: [
      { name: 'id', type: 'BIGINT (PK)', constraint: 'AUTO_INCREMENT, NOT NULL', description: 'Primary identifier.' },
      { name: 'user_id', type: 'BIGINT (FK)', constraint: 'NOT NULL', description: 'Reference to student sender/recipient.' },
      { name: 'sender', type: 'ENUM(\'STUDENT\', \'AI_MENTOR\', \'HUMAN_MENTOR\')', constraint: 'NOT NULL', description: 'Specifies sender origin.' },
      { name: 'message', type: 'TEXT', constraint: 'NOT NULL', description: 'The text block or markdown message payload.' },
      { name: 'created_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP', description: 'Transmission timestamp.' }
    ],
    indexes: [
      { name: 'idx_chat_user', columns: ['user_id', 'created_at'], type: 'BTREE' }
    ],
    relations: [
      { fromColumn: 'user_id', toTable: 'users', toColumn: 'id', relationshipType: '1-to-N' }
    ]
  },
  {
    name: 'performance_metrics',
    description: 'Holds granular categorical skill evaluation maps dynamically maintained via recursive student scoring analysis.',
    columns: [
      { name: 'id', type: 'BIGINT (PK)', constraint: 'AUTO_INCREMENT, NOT NULL', description: 'Primary identifier.' },
      { name: 'user_id', type: 'BIGINT (FK)', constraint: 'UNIQUE, NOT NULL', description: 'Owner identifier.' },
      { name: 'category_confidence_json', type: 'TEXT', constraint: 'NOT NULL', description: 'Key-value maps scoring performance across algorithmic subareas (e.g. DP: 0.45, Graphs: 0.82).' },
      { name: 'frequent_logical_errors', type: 'VARCHAR(255)', constraint: 'NULL', description: 'Identified chronic issues (e.g., "IndexOutOfBounds", "Infinite Loops").' },
      { name: 'recommended_action_point', type: 'VARCHAR(255)', constraint: 'NULL', description: 'Next concrete study directive.' },
      { name: 'last_updated_at', type: 'TIMESTAMP', constraint: 'DEFAULT CURRENT_TIMESTAMP ON UPDATE', description: 'DateTime of last scoring revision.' }
    ],
    indexes: [
      { name: 'idx_metrics_user', columns: ['user_id'], type: 'UNIQUE BTREE' }
    ],
    relations: [
      { fromColumn: 'user_id', toTable: 'users', toColumn: 'id', relationshipType: '1-to-1' }
    ]
  }
];

export const PROJECT_FOLDER_STRUCTURE: FolderNode = {
  name: "dsa-mentor-ai-monorepo",
  type: "dir",
  description: "Unified source control managing both backend, frontend, local pipeline descriptors, and environment variables.",
  children: [
    {
      name: "docker-compose.yml",
      type: "file",
      description: "Orchestrates database dependencies, application workers, caching setups, and local sandbox instances."
    },
    {
      name: ".env.example",
      type: "file",
      description: "Lists non-comitted environment bindings like Database credentials, JWT secrets, and AI API keys."
    },
    {
      name: "README.md",
      type: "file",
      description: "Build directives, quickstart documentation, architectural specifications, and endpoint validation scripts."
    },
    {
      name: "backend-api",
      type: "dir",
      description: "Spring Boot 3 + Java 21 core application.",
      children: [
        { name: "Dockerfile", type: "file", description: "Multi-stage builder producing optimal, lightweight runtime executable jar on JDK 21 Alpine." },
        { name: "pom.xml", type: "file", description: "Maven dependency configuration managing Spring dependencies, JPA components, MySQL drivers, and JWT utilities." },
        {
          name: "src",
          type: "dir",
          children: [
            {
              name: "main",
              type: "dir",
              children: [
                {
                  name: "java",
                  type: "dir",
                  children: [
                    {
                      name: "com",
                      type: "dir",
                      children: [
                        {
                          name: "dsamentor",
                          type: "dir",
                          children: [
                            {
                              name: "config",
                              type: "dir",
                              description: "Application configuration beans.",
                              children: [
                                { name: "WebMvcConfig.java", type: "file", description: "Configures CORS filters, REST headers maps, and client asset routes." },
                                { name: "WebSocketConfig.java", type: "file", description: "Configures STOMP socket message brokers." },
                                { name: "AppConfig.java", type: "file", description: "General beans such as Bcrypt encryptors and Gemini Client properties." }
                              ]
                            },
                            {
                              name: "security",
                              type: "dir",
                              children: [
                                { name: "JwtAuthenticationFilter.java", type: "file", description: "Stateless request parsing, header validation, and security context initialization." },
                                { name: "JwtTokenProvider.java", type: "file", description: "Deploys key validation patterns, parses claims, and sets absolute token expiry schemas." },
                                { name: "SecurityConfig.java", type: "file", description: "Configures Spring Security filter chains, restricts endpoints, and sets session policy." },
                                { name: "CustomUserDetailsService.java", type: "file", description: "Retrieves DB authentication records to populate Spring principal models." }
                              ]
                            },
                            {
                              name: "controller",
                              type: "dir",
                              description: "REST controllers mapping external query calls.",
                              children: [
                                { name: "AuthController.java", type: "file", description: "Maps user registration, token exchanges, credentials check, and roles validation." },
                                { name: "ProblemController.java", type: "file", description: "CRUD endpoints for DSA exercises, categorized filters, and boilerplates fetch." },
                                { name: "SubmissionController.java", type: "file", description: "Accepts code payloads, triggers execution, and triggers asynchronously AI analysis." },
                                { name: "RoadmapController.java", type: "file", description: "Generates step milestones and serves dynamic user curriculum trackers." },
                                { name: "ChatController.java", type: "file", description: "Controls live messages and WebSocket STOMP routing." },
                                { name: "AnalyticsController.java", type: "file", description: "Fetches user progress and radar charts confidence grids." }
                              ]
                            },
                            {
                              name: "service",
                              type: "dir",
                              description: "Decoupled transaction execution layers.",
                              children: [
                                { name: "AuthService.java", type: "file", description: "User management logic, role verification, and profile instantiation." },
                                { name: "ProblemService.java", type: "file", description: "Problem retrieval and validation logic." },
                                { name: "SubmissionService.java", type: "file", description: "Coordinates secure container compilation, checks answers, and commits status entries." },
                                { name: "GeminiApiService.java", type: "file", description: "Encapsulates calls to Gemini 2.5 flash to parse dynamic roadmaps and optimization codes." },
                                { name: "RoadmapService.java", type: "file", description: "Sequences problem nodes based on user progress and goals." },
                                { name: "ChatService.java", type: "file", description: "Handles state, message saves, and historical threads fetching." }
                              ]
                            },
                            {
                              name: "entity",
                              type: "dir",
                              description: "JPA mapped database entities.",
                              children: [
                                { name: "User.java", type: "file" },
                                { name: "UserProfile.java", type: "file" },
                                { name: "Problem.java", type: "file" },
                                { name: "CodeSubmission.java", type: "file" },
                                { name: "DynamicRoadmap.java", type: "file" },
                                { name: "RoadmapNode.java", type: "file" },
                                { name: "LiveChat.java", type: "file" },
                                { name: "PerformanceMetric.java", type: "file" }
                              ]
                            },
                            {
                              name: "repository",
                              type: "dir",
                              description: "JPA database query repositories.",
                              children: [
                                { name: "UserRepository.java", type: "file" },
                                { name: "ProblemRepository.java", type: "file" },
                                { name: "SubmissionRepository.java", type: "file" },
                                { name: "RoadmapRepository.java", type: "file" },
                                { name: "ChatRepository.java", type: "file" },
                                { name: "PerformanceMetricRepository.java", type: "file" }
                              ]
                            },
                            {
                              name: "dto",
                              type: "dir",
                              description: "Stateless request/reponse transfer objects.",
                              children: [
                                { name: "UserRegisterDto.java", type: "file" },
                                { name: "UserLoginDto.java", type: "file" },
                                { name: "AuthResponseDto.java", type: "file" },
                                { name: "SubmissionRequestDto.java", type: "file" },
                                { name: "SubmissionResultDto.java", type: "file" },
                                { name: "RoadmapResponseDto.java", type: "file" },
                                { name: "AiFeedbackDto.java", type: "file" }
                              ]
                            },
                            {
                              name: "exception",
                              type: "dir",
                              description: "Enterprise dynamic exceptions middleware.",
                              children: [
                                { name: "GlobalExceptionHandler.java", type: "file", description: "Applets standard restful error models mapping exceptions (e.g. 401, 403, 404, 500) cleanly." },
                                { name: "ResourceNotFoundException.java", type: "file" },
                                { name: "UnauthorizedException.java", type: "file" }
                              ]
                            }
                          ]
                        }
                      ]
                    }
                  ]
                },
                {
                  name: "resources",
                  type: "dir",
                  children: [
                    { name: "application.yml", type: "file", description: "Database connections properties, pool allocations, secure JWT constants, and service levels settings." }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      name: "frontend-react",
      type: "dir",
      description: "React JS modern UI module styled by Tailwind CSS",
      children: [
        { name: "package.json", type: "file", description: "Specifies client app libraries." },
        { name: "vite.config.js", type: "file", description: "Vite server settings and custom port mapping." },
        { name: "index.html", type: "file", description: "Html root frame injection container." },
        {
          name: "src",
          type: "dir",
          children: [
            {
              name: "context",
              type: "dir",
              children: [
                { name: "AuthContext.jsx", type: "file", description: "Context managing active student tokens, profiles, and state mappings." },
                { name: "ThemeContext.jsx", type: "file", description: "Responsive display themes wrapper." }
              ]
            },
            {
              name: "hooks",
              type: "dir",
              children: [
                { name: "useWebSocket.js", type: "file", description: "Maintains active stomp connection and publishes events." }
              ]
            },
            {
              name: "components",
              type: "dir",
              description: "Extracted visual elements.",
              children: [
                { name: "CodeEditor.jsx", type: "file", description: "Sandbox web code editor complete with line gutters and syntax highlights." },
                { name: "RoadmapCanvas.jsx", type: "file", description: "Renders graphical progress paths using SVG vectors." },
                { name: "ChatGutter.jsx", type: "file", description: "Active mentorship dialogue tray supporting markdown message tags." },
                { name: "MetricsRadar.jsx", type: "file", description: "Interactive spider/radar chart displaying granular skill ratios." },
                { name: "FolderView.jsx", type: "file", description: "Beautiful dynamic nested filesystem viewer." }
              ]
            },
            {
              name: "pages",
              type: "dir",
              children: [
                { name: "Login.jsx", type: "file" },
                { name: "Dashboard.jsx", type: "file", description: "Overall view matching performance metrics, recommended roadmaps, and global stats." },
                { name: "Leaderboard.jsx", type: "file" },
                { name: "ProblemViewer.jsx", type: "file", description: "Twin views split between specifications description and interactive coder tray." }
              ]
            },
            { name: "App.jsx", type: "file", description: "Primary router orchestrating user route permissions." },
            { name: "index.css", type: "file", description: "Global stylesheet mapping Tailwind rules." },
            { name: "main.jsx", type: "file", description: "Client mounting pipeline." }
          ]
        }
      ]
    }
  ]
};

export const API_SPECIFICATION: ApiGroup[] = [
  {
    name: 'Authentication Module',
    description: 'Handles registration, secure stateless token exchanges, credentials validations, and profile metadata access.',
    endpoints: [
      {
        method: 'POST',
        path: '/api/v1/auth/register',
        summary: 'Register Student Account',
        description: 'Creates a credentials log, establishes an empty profile record, and publishes a registration event.',
        headers: [
          { key: 'Content-Type', value: 'application/json', required: true, desc: 'Payload MIME type.' }
        ],
        requestBody: JSON.stringify({
          username: "alice_coder",
          email: "alice@example.com",
          password: "SecurePassword123"
        }, null, 2),
        responseBody: JSON.stringify({
          success: true,
          message: "User registered successfully.",
          userId: 1042
        }, null, 2)
      },
      {
        method: 'POST',
        path: '/api/v1/auth/login',
        summary: 'Establish Session & Fetch Token',
        description: 'Authenticates plaintext credentials against Database Bcrypt hashes. Yields standard claims inside signed JWT tokens.',
        headers: [
          { key: 'Content-Type', value: 'application/json', required: true, desc: 'Payload MIME type.' }
        ],
        requestBody: JSON.stringify({
          email: "alice@example.com",
          password: "SecurePassword123"
        }, null, 2),
        responseBody: JSON.stringify({
          token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMDQyIiwibmFtZSI6ImFsaWNlX2NvZGVyIiwicm9sZSI6IlNUVURFTlQiLCJleHAiOjE3NzA5NTAwMDB9...",
          tokenType: "Bearer",
          expiresIn: 86400,
          userId: 1042,
          role: "STUDENT",
          username: "alice_coder"
        }, null, 2)
      },
      {
        method: 'GET',
        path: '/api/v1/auth/profile',
        summary: 'Retrieve Authorized User Bio',
        description: 'Pulls profile properties, targeted company objectives, gamified points, and current coding streak counts.',
        headers: [
          { key: 'Authorization', value: 'Bearer <token>', required: true, desc: 'Stateless secure access token.' }
        ],
        responseBody: JSON.stringify({
          profileId: 98,
          userId: 1042,
          username: "alice_coder",
          targetCompany: "Google",
          skillLevel: "INTERMEDIATE",
          streakCount: 5,
          maxStreak: 12,
          experiencePoints: 1450
        }, null, 2)
      }
    ]
  },
  {
    name: 'Problems & Execution Module',
    description: 'Retrieves question specifications and operates local dockerized sandbox execution queues.',
    endpoints: [
      {
        method: 'GET',
        path: '/api/v1/problems',
        summary: 'Query Curated Exercises',
        description: 'Pours paginated lists of problems, filterable by specific difficulty levels or algorithm tags.',
        headers: [
          { key: 'Authorization', value: 'Bearer <token>', required: true, desc: 'Security authorization check.' }
        ],
        queryParams: [
          { name: 'category', type: 'String', required: false, desc: 'Algorithmic bucket filtering (e.g. dp, trees).' },
          { name: 'difficulty', type: 'String', required: false, desc: 'Difficulty tiers (EASY, MEDIUM, HARD).' },
          { name: 'page', type: 'Integer', required: false, desc: 'Zero-based target indices.' }
        ],
        responseBody: JSON.stringify({
          content: [
            {
              id: 42,
              title: "Reverse a Linked List",
              slug: "reverse-linked-list",
              difficulty: "EASY",
              category: "LinkedLists",
              successRate: 78.4
            },
            {
              id: 43,
              title: "Number of Islands",
              slug: "number-of-islands",
              difficulty: "MEDIUM",
              category: "Graphs",
              successRate: 52.1
            }
          ],
          totalPages: 10,
          totalElements: 20,
          size: 2
        }, null, 2)
      },
      {
        method: 'POST',
        path: '/api/v1/problems/{id}/submit',
        summary: 'Submit Program to Sandbox Judge',
        description: 'Accepts student solution, runs it in container sandbox against unit tests, returns execution outputs, and queues AI code review.',
        headers: [
          { key: 'Authorization', value: 'Bearer <token>', required: true, desc: 'Access token.' },
          { key: 'Content-Type', value: 'application/json', required: true, desc: 'Payload MIME type.' }
        ],
        requestBody: JSON.stringify({
          language: "javascript",
          code: "function reverseList(head) {\n  let prev = null;\n  let curr = head;\n  while(curr) {\n    let nextTemp = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = nextTemp;\n  }\n  return prev;\n}"
        }, null, 2),
        responseBody: JSON.stringify({
          submissionId: 50821,
          status: "ACCEPTED",
          executionTimeMs: 14,
          passedCasesCount: 15,
          totalCasesCount: 15,
          logs: "All tests executed successfully.",
          assessmentQueueStatus: "AI_REVIEW_PENDING"
        }, null, 2)
      }
    ]
  },
  {
    name: 'AI Mentor & Roadmaps Module',
    description: 'Bridges user submissions to Gemini to evaluate codebase semantics and deliver path updates.',
    endpoints: [
      {
        method: 'GET',
        path: '/api/v1/submissions/{id}/ai-review',
        summary: 'Fetch Gemini Code Optimization Audit',
        description: 'Returns descriptive, non-spoiling review of complexity optimizations, dry-run code pitfalls, and interactive micro-hints.',
        headers: [
          { key: 'Authorization', value: 'Bearer <token>', required: true, desc: 'Access token.' }
        ],
        responseBody: JSON.stringify({
          submissionId: 50821,
          evaluationStatus: "COMPLETED",
          timeComplexity: {
            current: "O(N)",
            limit: "O(N)",
            comment: "Optimal runtime - single linear pass traversal."
          },
          spaceComplexity: {
            current: "O(1)",
            limit: "O(N)",
            comment: "Outstanding iterative approach using constant memory stack!"
          },
          detectedIssues: [],
          analyticalHints: [
            "Your node tracking references are optimal. As an extra challenge, try formulating a recursive solution and observe its stack frame memory behavior."
          ],
          overallScorePercentage: 100
        }, null, 2)
      },
      {
        method: 'POST',
        path: '/api/v1/roadmaps/generate',
        summary: 'Formulate Personalized Interactive Roadmap',
        description: 'Prompts Gemini with user targets, current confidence stats, and timeline parameters to output consecutive target problem IDs.',
        headers: [
          { key: 'Authorization', value: 'Bearer <token>', required: true, desc: 'Access token.' },
          { key: 'Content-Type', value: 'application/json', required: true, desc: 'Payload context.' }
        ],
        requestBody: JSON.stringify({
          title: "FAANG Prep Sprint",
          focusCategory: "Dynamic Programming",
          targetMilestonesCount: 5
        }, null, 2),
        responseBody: JSON.stringify({
          roadmapId: 105,
          userId: 1042,
          title: "FAANG Prep Sprint",
          focusCategory: "Dynamic Programming",
          totalMilestones: 5,
          isActive: true,
          nodes: [
            { id: 301, problemId: 10, stepOrder: 1, title: "Climbing Stairs", difficulty: "EASY", status: "AVAILABLE", aiJustification: "Establishes recursion to DP translation concepts." },
            { id: 302, problemId: 18, stepOrder: 2, title: "Coin Change", difficulty: "MEDIUM", status: "LOCKED", aiJustification: "Extends concepts to 1D array dynamic memoizations." },
            { id: 303, problemId: 25, stepOrder: 3, title: "Longest Common Subsequence", difficulty: "MEDIUM", status: "LOCKED", aiJustification: "Introduces 2D grid matrix algorithms." }
          ]
        }, null, 2)
      }
    ]
  },
  {
    name: 'Analytics & Direct Mentorship Module',
    description: 'Tracks diagnostic skills, radar grids, and routes STOMP WebSocket messages.',
    endpoints: [
      {
        method: 'GET',
        path: '/api/v1/analytics/performance',
        summary: 'Retrieve User Skill Radar Configuration',
        description: 'Analyzes user historical database entries to determine normalized proficiency rating across core categories.',
        headers: [
          { key: 'Authorization', value: 'Bearer <token>', required: true, desc: 'Access token.' }
        ],
        responseBody: JSON.stringify({
          userId: 1042,
          categoryConfidence: {
            Arrays: 85,
            LinkedLists: 90,
            Trees: 65,
            Graphs: 40,
            DynamicProgramming: 30,
            Backtracking: 50
          },
          chronicIssuesDetected: ["IndexOutOfBoundsException on graph borders", "Incomplete base cases handling in DP memoizations"],
          recommendedActionPoint: "Begin the curated BFS and DFS Tree level traversals, focusing strictly on queue states."
        }, null, 2)
      }
    ]
  }
];

export const MODULE_BREAKDOWNS: ModuleDetail[] = [
  {
    id: 'auth_module',
    title: 'Stateless JWT Security & RBAC',
    iconName: 'ShieldAlert',
    summary: 'Guards backend endpoints from unauthorized actions. Utilizes stateless JSON Web Tokens (JWT) validating authority roles at the server gate.',
    keyFeatures: [
      'Bcrypt password encryption at user generation and matching.',
      'Signed JWTs generated using secure HS256 algorithms.',
      'Role-based authorization mapping controls: ROLE_STUDENT and ROLE_ADMIN.',
      'Anti-tamper safeguards: Invalidated session logging and custom token parsing filters.'
    ],
    securityControls: [
      'Token duration strict boundaries (ceiling of 24 hours expiry).',
      'Configurable CORS policies restricting endpoints strictly to designated domains.',
      'Disabled standard session states guaranteeing stateless architecture.'
    ],
    javaImplementationDetails: [
      'Custom Token Filter extending OncePerRequestFilter to process Authorization bearer keys on every route.',
      'Injected EntryPoints returning precise 401 Unauthorized status payloads instead of automated redirection pages.',
      'Configuring security filters dynamically using Spring Security SecurityFilterChain Bean.'
    ],
    reactImplementationDetails: [
      'Maintains active token strictly inside application variables, feeding Authorization credentials asynchronously.',
      'Intercepts axios triggers automatically on error 401 statuses to clear state and redirect to logon.'
    ]
  },
  {
    id: 'problem_solving',
    title: 'Interactive Code Sandbox & Execution Pipeline',
    iconName: 'Terminal',
    summary: 'A secure pipeline that evaluates student code submissions inside lightweight Docker containers to protect backend host memory from infinite hooks or system intrusion attacks.',
    keyFeatures: [
      'Direct, non-blocking asynchronous compilation workflows driven by Java 21 Loom Virtual Threads.',
      'Strict execution limits: 1000ms timeout bounds and 256MB RAM allocations.',
      'Invisible testing assertions: Code evaluations execute user programs against secret validations.'
    ],
    securityControls: [
      'Restricts standard write calls inside Sandbox container.',
      'Docker absolute isolation - limits access to outer environment network assets.',
      'Thread pool thresholds preventing resource starvation on incoming request waves.'
    ],
    javaImplementationDetails: [
      'Utilizes Java ProcessBuilder hooks to deploy code scripts inside transient docker environments.',
      'Executes thread monitoring patterns to safely interrupt processes overflowing time limits.',
      'Parses terminal stdin/stdout output streams to assemble visible and hidden test result structures.'
    ],
    reactImplementationDetails: [
      'A beautiful web coding interface configured with responsive line markers and language theme selectors.',
      'Provides a visual tabbed console splitting results between Test Suite summaries, console stdout streams, and error tracebacks.'
    ]
  },
  {
    id: 'ai_mentor',
    title: 'Gemini AI Code Evaluator',
    iconName: 'BrainCircuit',
    summary: 'An on-demand AI tutor powered by Gemini. Analyzes algorithmic logic flaws, provides non-spoiling suggestions, and formats optimization hints.',
    keyFeatures: [
      'Granular code complexity (Time/Space Big-O) validation and explanations.',
      'Constructs custom micro-hints pointing out edge-case failures without revealing direct solution scripts.',
      'Re-evaluates student category scoring values to dynamically revise performance ratings.'
    ],
    securityControls: [
      'Strict instruction prompts preventing Gemini from printing raw source code.',
      'Structured schema specifications (JSON mode) ensuring predictable parser mapping.'
    ],
    javaImplementationDetails: [
      'Constructs semantic prompts including the problem specs, submission codebase, and unit test logs.',
      'Deserializes Gemini JSON responses into custom Java records using Jackson parsers.',
      'Executes calls asynchronously under @Async execution states to maintain instant controller returns.'
    ],
    reactImplementationDetails: [
      'A cozy sliding mentor tray utilizing sleek, readable animations and rich markdown outputs.',
      'Visual comparative charts highlighting student time/space complexity alongside target Big-O curves.'
    ]
  },
  {
    id: 'dynamic_roadmaps',
    title: 'Dynamic Skill Trees & Curriculums',
    iconName: 'GitBranch',
    summary: 'Uses generative analytics to design interactive step-by-step paths customized around target goals.',
    keyFeatures: [
      'Tailored milestone sequencing according to specified targeted timeline speeds.',
      'Adapts automatically: solving an milestone unlocked secondary stages, and failing points triggers recommendations.',
      'Beautiful user dashboard displaying active sequences.'
    ],
    securityControls: [
      'Verifies node ownership paths to prevent cross-account modifications.',
      'Validates target problem IDs exist in problem archives to block orphan links.'
    ],
    javaImplementationDetails: [
      'A Service layer that fetches student historic confidence rates and feeds them to Gemini to formulate custom nodes sequence.',
      'Updates roadmap checklists atomicity inside database tables using Hibernate batch persistence.'
    ],
    reactImplementationDetails: [
      'Renders high-contrast animated SVG graphics displaying sequence steps.',
      'Includes active micro-triggers enabling users to peek, unlock new tiers, or jump straight into the coding environment.'
    ]
  },
  {
    id: 'chat_socket',
    title: 'STOMP WebSocket Mentorship Chat',
    iconName: 'MessageSquare',
    summary: 'Direct live communication channels mapping students securely to active human instructors or reactive automated AI assistants.',
    keyFeatures: [
      'Dual-mode chat supports live peer channels and dedicated private AI channels.',
      'Persistent storage records every session history to server database files.',
      'Real-time messages distribution using websocket connections.'
    ],
    securityControls: [
      'Verifies auth tokens at initial WebSocket connection handshake (STOMP interceptors).',
      'Limits text block payloads preventing buffer overflow vulnerabilities.'
    ],
    javaImplementationDetails: [
      'Registers WebSockets using Spring WebFlux or simple STOMP MessageBroker rules.',
      'Configures inbound channel interceptors to validate user authentication details.'
    ],
    reactImplementationDetails: [
      'A sliding chat gutter with real-time autoscroll-to-bottom capabilities.',
      'Displays indicators when peer users are actively typing.'
    ]
  }
];

export const USER_FLOW_STEPS: FlowStep[] = [
  {
    stepNumber: 1,
    actor: 'Student',
    title: 'Secure Account Onboarding',
    description: 'User enters screen details, secure hash logic is executed by Bcrypt on the server, and registration triggers database setup.',
    apiTriggered: 'POST /api/v1/auth/register',
    backendAction: 'Verify email availability, run BcryptPasswordEncoder, insert record into `users` and build profile database values tier.',
    uiStateTransition: 'Redirects from Register page to Login screen with success validation banner.'
  },
  {
    stepNumber: 2,
    actor: 'Student',
    title: 'Target Objective Configuration',
    description: 'Student configures goals (Targeting Google, interest in Graphs, focus difficulty: Medium).',
    apiTriggered: 'PUT /api/v1/auth/profile/goals',
    backendAction: 'Commit targets to profiles table. Trigger initial Performance Metric score generation.',
    uiStateTransition: 'Dashboard updates, rendering custom visual layouts reflecting target objectives.'
  },
  {
    stepNumber: 3,
    actor: 'Gemini',
    title: 'Formulate Dynamic DSA Roadmap',
    description: 'System queries Gemini requesting a customized series of 5 problem milestones tailored to the user profile.',
    apiTriggered: 'POST /api/v1/roadmaps/generate',
    backendAction: 'Synthesizes goals and historical confidence maps, queries Gemini for structured problem sequences, and populates `dynamic_roadmaps` and `roadmap_nodes` tables.',
    uiStateTransition: 'Renders dynamic SVG progress flow displaying the unlocked sequence nodes.'
  },
  {
    stepNumber: 4,
    actor: 'Student',
    title: 'Initiate Targeted Coding Exercise',
    description: 'Student selects the first node block on the curriculum pipeline.',
    apiTriggered: 'GET /api/v1/problems/{id}',
    backendAction: 'Fetches question details, input configurations, expected constraints, and syntax-specific boilerplates.',
    uiStateTransition: 'Transits user into the dual Split problem interface (specifications sidebar left / online code playground right).'
  },
  {
    stepNumber: 5,
    actor: 'Student',
    title: 'Submit Solution Script to Sandbox',
    description: 'Student tests logical code correctness in javascript against expected assertions.',
    apiTriggered: 'POST /api/v1/problems/{id}/submit',
    backendAction: 'Launches a virtual thread runner, mounts code inside transient sandbox process, asserts expectations, and logs success execution parameters.',
    uiStateTransition: 'Outputs terminal style reports displaying passed test count, stdout messages, and execution metrics.'
  },
  {
    stepNumber: 6,
    actor: 'Gemini',
    title: 'Initiate AI Review & Complexity Check',
    description: 'Once code completes execution, backend sends the submission history to Gemini 2.5 Flash for review.',
    apiTriggered: 'GET /api/v1/submissions/{id}/ai-review',
    backendAction: 'Sends semantic codebase details to Gemini, receives structured JSON metrics detailing time/space Big-O and micro-hints.',
    uiStateTransition: 'Mentoring tray slides in, dynamically populating recommendations, interactive debug guides, and optimization pointers.'
  }
];

export const ADMIN_FLOW_STEPS: FlowStep[] = [
  {
    stepNumber: 1,
    actor: 'Administrator',
    title: 'Publish Curated Challenge specifications',
    description: 'Create standardized problems, specifying constraints, sample inputs, and code boilerplates.',
    apiTriggered: 'POST /api/v1/problems',
    backendAction: 'Asserts credentials verify ROLE_ADMIN, validates parameters, and inserts data into `problems` storage layers.',
    uiStateTransition: 'Renders problem item in global problems catalog directories.'
  },
  {
    stepNumber: 2,
    actor: 'Administrator',
    title: 'Tuning Prompt Templates & Prompt Rules',
    description: 'Admins customize AI Mentor context guidelines (e.g. adjust strictness level, define custom formatting bounds).',
    apiTriggered: 'PUT /api/v1/admin/ai/prompts',
    backendAction: 'Updates active system-instructions context parameters saved in cache/property configurations.',
    uiStateTransition: 'Renders system status confirming active AI system-instructions revision updated successfully.'
  },
  {
    stepNumber: 3,
    actor: 'Administrator',
    title: 'Review System Diagnostics & Platform Metrics',
    description: 'Monitor aggregate statistics tracking compilation queues, average execution delay, and chatbot count levels.',
    apiTriggered: 'GET /api/v1/admin/diagnostics',
    backendAction: 'Executes diagnostics query fetching count levels of active sandbox runtimes, total active WebSocket users, and error statuses percentage.',
    uiStateTransition: 'Populates visual platform operational panel charts with real-time status tickers.'
  }
];
