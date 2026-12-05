const projects = [
 ['Krishi Intelligence','Agriculture','Advanced','⌁','An intelligent agricultural decision-support platform combining weather, crop information, local market data and multilingual AI assistance.','Gemini|Weather APIs|Maps|Firebase','Agriculture · AI','Pilot one crop in one district. Combine a dated local weather feed with verified extension bulletins in a bilingual dashboard.','Ask farmers to find the source and timestamp of an advisory and explain when it applies.','farm'],
 ['Health Records Intelligence','Health','Advanced','⌘','A privacy-conscious document assistant that organizes medical records, extracts timelines and explains medical terminology without replacing clinicians.','Gemini|Document AI|RAG|Firebase','Health · Document AI','Use synthetic records to extract dated events and display the source page for each item. Add a glossary with references.','Compare the extracted timeline with human annotations and show unresolved dates as unknown.','mint'],
 ['Personalized Learning OS','Education','Advanced','⌬','A learning environment that identifies knowledge gaps, adapts learning paths and tracks student progress across subjects and languages.','Gemini|RAG|Analytics|Firebase','Education · Personalization','Pick one subject and map a small diagnostic quiz to specific learning outcomes. Recommend one reviewed resource for each gap.','Have a teacher review the mapping and ask students to explain why each resource was recommended.','dev'],
 ['JanSetu — Civic Intelligence','Civic tech','Advanced','◎','A multilingual civic platform that helps people discover public services, understand eligibility requirements and track service requests.','Gemini|RAG|Maps|Workflows','Civic tech · Public services','Start with three local services. Cite official eligibility criteria and prototype a request tracker using sample data.','Test discovery in two languages and check every eligibility answer against the current official source.','city'],
 ['Urban Waste Intelligence','Environment','Intermediate+','⌇','A community-powered waste reporting and operations platform with image classification, location mapping, route planning and resolution tracking.','Gemini Vision|Maps|Firebase|Analytics','Environment · Smart cities','Create a report with a photo and map pin. Give an operator a queue to confirm category and update the resolution status.','Test with sample reports that include duplicates and low-confidence images.','mint'],
 ['Repository Intelligence','Developer tools','Advanced','⌘','An engineering assistant that maps codebases, explains architecture, traces dependencies and helps developers investigate bugs with source references.','Gemini|Embeddings|GitHub API|RAG','Developer tools · Agents','Index one public repository and link every answer to specific files and lines. Start with architecture and dependency questions.','Check answers against a maintainer-written reference and measure how often citations point to the correct files.','dev'],
 ['Disaster Response Network','Public safety','Advanced','⌖','A verified incident coordination system for reporting local emergencies, mapping needs, organizing resources and sharing trusted updates.','Geospatial|Gemini|Realtime DB|Alerts','Public safety · Response','Run a drill using fictional incidents. Build a moderation queue that keeps reports separate from verified updates.','Have a drill coordinator test the approval workflow and duplicate handling before an update is sent.','contour'],
 ['Clinical Research Navigator','Health','Advanced','⌗','A research discovery workspace that indexes public research papers, compares findings and generates cited evidence summaries for researchers.','Gemini|Research APIs|RAG|Citations','Research · Knowledge AI','Index a small open-access collection and build an evidence table with study population, design, findings and citation links.','Ask a reviewer to trace each claim to a paper and flag differences in methods or populations.','city']
];

const unep = 'https://www.unep.org/resources/global-waste-management-outlook-2024';
const undrr = 'https://www.undrr.org/publication/un-resolutions-and-reports/implementation-sendai-framework-disaster-risk-reduction-0';
const gemini = 'https://ai.google.dev/gemini-api/docs';

const problems = [
 ['Agriculture & information access','Farmers need better access to actionable agricultural information.','Weather, pest, market and farm-planning information can be fragmented or difficult to act on. Design a localized decision-support system rather than another generic chatbot.','Farmers, cooperatives, extension workers','World Bank research','https://www.worldbank.org/ext/en/agriconnect/faq',0],
 ['Language & digital inclusion','Digital information is not equally accessible across languages.','Many languages remain underrepresented online. Build tools for multilingual discovery, speech interfaces, local-language knowledge and accessible digital services.','Regional-language communities, students, citizens','UNESCO research','https://www.unesco.org/en/ifap/multilingualism',3],
 ['Environment & municipal services','Waste generation is growing faster than sustainable management.','Communities need better reporting, segregation awareness, collection visibility and operational coordination. Build a platform connecting residents and waste-management teams.','Residents, municipalities, waste operators','UNEP report',unep,4],
 ['Disaster preparedness','Warnings must translate into coordinated action.','Early-warning systems need connected risk knowledge, monitoring, communication and preparedness. Explore a community-level platform for verified reports and resource coordination.','Communities, responders, local authorities','UNDRR report',undrr,6],
 ['Education & knowledge access','Learning resources need to adapt to individual knowledge gaps.','Students often work with disconnected notes, textbooks and assessments. Explore a system that maps learning outcomes, identifies gaps and creates explainable personalized study paths.','Students, teachers, institutions','UNESCO digital inclusion','https://gem-report-2023.unesco.org/recommendations/',2]
];

const prompts = [
 ['Problem discovery','Validate a problem before building',`Act as a product discovery researcher.

Context: [PROJECT CONTEXT]
Audience and location: [TARGET USERS AND LOCATION]
Constraints: [TIME, BUDGET AND DATA ACCESS]

Identify the user workflow, pain points and existing alternatives. Separate observed evidence from assumptions. Write five neutral interview questions and a plan for testing the riskiest assumption.

Deliver a one-page problem brief, a testable success metric and a first prototype scope. Flag anything we need to learn directly from users.`],
 ['Architecture','Design the smallest useful system',`Act as a software architect.

Project: [PROJECT CONTEXT]
Required workflows: [USER JOURNEYS]
Constraints: [BUDGET, DATA, PRIVACY AND DEADLINE]

Propose a minimal architecture, including component boundaries, data flow, storage and model calls. List alternative choices and the tradeoffs that matter for this project.

Specify interfaces, authorization boundaries, failure handling and measurable MVP acceptance criteria. Call out external dependencies and decisions needing confirmation.`],
 ['Development','Implement one vertical slice',`Act as a senior full-stack engineer.

Repository context: [PROJECT CONTEXT]
Feature: [ONE USER WORKFLOW]
Acceptance criteria: [TESTABLE OUTCOMES]

Inspect the existing code. Identify the entry point, data flow and smallest coherent implementation. Reuse established patterns and handle loading, errors and empty data.

Implement the slice, run the relevant checks and report what you verified, what requires manual verification and which files changed.`],
 ['Code review','Review a change before merging',`Act as a code reviewer.

Context: [PROJECT CONTEXT]
Change to review: [DIFF OR FILES]
Expected behavior: [ACCEPTANCE CRITERIA]

Review correctness, input handling, privacy, accessibility, reliability and test coverage. Identify relevant defensive fixes. Cite file and line references for each finding.

Prioritize findings by impact and give a concise fix and verification check for each. Distinguish confirmed issues from questions.`],
 ['Deployment','Prepare the application for deployment',`Act as a DevOps and application reliability engineer.

Prepare this application for deployment:
[PROJECT CONTEXT]

Check:
1. Production build.
2. Environment variables.
3. Secret management.
4. API configuration.
5. Authentication settings.
6. Database security rules.
7. CORS and allowed origins.
8. Error handling.
9. Logging and monitoring.
10. Deployment configuration.

Provide a deployment checklist.
Identify every manual step and any potential cost.
Never expose secrets in frontend bundles or Git history.

Only mark deployment successful after verifying the live application.`]
];

const tools = [
 ['AI development environment','Google Antigravity','Agent-assisted coding, project implementation, debugging and development workflows.','Explore Antigravity','https://antigravity.google/','google','G'],
 ['Model playground','Google AI Studio','Experiment with Gemini models, test prompts and prototype AI experiences.','Open AI Studio','https://aistudio.google.com/','google','G'],
 ['AI integration','Gemini API','Connect model capabilities to your own applications through APIs.','Read documentation',gemini,'gemini','✦'],
 ['Backend platform','Firebase','Authentication, Firestore, storage and application services.','Explore Firebase','https://firebase.google.com/','firebase',''],
 ['Deployment','Google Cloud Run','Deploy containerized services and backend applications.','Read documentation','https://cloud.google.com/run/docs','cloud','☁'],
 ['Version control','GitHub','Manage repositories, track changes and collaborate with developers.','Explore GitHub','https://github.com/','github',''],
 ['Geospatial','Google Maps Platform','Build location-aware applications and mapping experiences.','Explore Maps','https://mapsplatform.google.com/','maps',''],
 ['Agent workflows','Gemini Function Calling','Connect model decisions to application-defined tools and functions.','Read documentation',gemini+'/function-calling','gemini','✦']
];

const roadmap = [
 ['Discover','Interview users, understand the pain point, research alternatives and validate demand.','Problem brief'],
 ['Design','Define user journeys, feature priorities, data requirements and architecture.','Product specification'],
 ['Build','Use Antigravity to implement features incrementally. Review every important code change.','Working MVP'],
 ['Integrate','Connect Gemini API, databases, authentication and external services securely.','Connected product'],
 ['Validate','Test real workflows, edge cases, accessibility, privacy and security.','Verified release'],
 ['Ship & Learn','Deploy, collect feedback, monitor usage and improve based on evidence.','Live product']
];

const resources = [
 ['Gemini API documentation','Models, API integration and capabilities',gemini],
 ['Embeddings','Semantic search and retrieval foundations',gemini+'/embeddings'],
 ['Function calling','Connect AI to tools and application functions',gemini+'/function-calling'],
 ['Firebase documentation','Backend, authentication and databases','https://firebase.google.com/docs'],
 ['GitHub documentation','Version control and collaboration','https://docs.github.com/'],
 ['MDN Web Docs','HTML, CSS and JavaScript fundamentals','https://developer.mozilla.org/en-US/'],
 ['UNEP — Waste Management Outlook','Environmental problem research',unep],
 ['UNDRR — Early Warning Systems','Disaster preparedness research',undrr]
];
