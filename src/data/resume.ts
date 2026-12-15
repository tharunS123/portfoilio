export const resumeData = {
  name: "Tharun Kumar Senthilkumar",
  location: "Indianapolis, IN",
  email: "tharunsenthilkumar308@gmail.com",
  github: "https://github.com/tharunS123",
  education: {
    institution: "Purdue Indianapolis",
    degree: "B.S. in Computer Science",
    expectedGraduation: "May 2028",
  },
  projects: [
    {
      name: "Aster",
      category: "macOS dictation",
      problem: "Dictating a sentence shouldn’t mean switching apps or losing your place.",
      build: "I built Aster for macOS. Hold a shortcut, speak, and release to insert text at your cursor. Transcription runs on-device. Aster doesn’t store recordings.",
      decision: "Some apps let Aster send text but won’t let it read the field back. I only show “Inserted” when Aster can verify the text landed.",
      proof: "View release",
      url: "https://github.com/tharunS123/Aster/releases/latest",
    },
    {
      name: "Chief-of-Staff",
      category: "Agent orchestration",
      problem: "When several agents share a task, it’s easy to lose track of who owns each step and how to check the result.",
      build: "I wrote a Claude Code skill that asks questions up front, orders tasks by dependency and gives each specialist a brief.",
      decision: "I kept implementation with the specialists. The coordinator checks their work against the criteria in each brief before reporting back.",
      proof: "See example run",
      url: "https://github.com/tharunS123/Chief-of-Staff#example-run",
    },
    {
      name: "ModelRouter",
      category: "Model routing",
      problem: "How do you decide when a prompt needs a more capable model?",
      build: "I designed a router that tries models in order of cost and moves up when an answer fails a quality check. The current demo is simulated. Production deployment is pending.",
      decision: "I built the benchmark to record every attempt, including rejected answers and the calls used to judge them. That lets me compare the full route across prompts.",
      proof: "View methodology",
      url: "https://github.com/tharunS123/modelrouter#live-routing-and-billing",
    },
    {
      name: "Showbiz",
      category: "Film & TV discovery",
      problem: "I wanted one place to find a film, save it for later and remember what I’d already watched.",
      build: "I built a catalog that lets you search by cast, director, country or language and keep separate watchlists and viewing histories.",
      decision: "I kept collections tied to the browser so you can start without an account. A local copy survives server restarts, with the trade-off that lists stay on that browser.",
      proof: "Live demo",
      url: "https://showbiz-virid-zeta.vercel.app",
    },
  ],
  earlier: [
    { name: "Easy Chat", detail: "Java socket chat", url: "https://github.com/tharunS123/Easy-Chat" },
    { name: "Signalist", detail: "Market data and news", url: "https://github.com/tharunS123/stockapp" },
    { name: "Swole Leveling", detail: "Fitness tracker built at HACKINDY", url: null },
  ],
  experience: [
    {
      client: "Corteva Agriscience",
      role: "Undergraduate Student Researcher",
      description: "I built a retrieval pipeline for a chatbot that searches internal data using vector embeddings. I connected the retrieved context to the language model and worked on the FastAPI backend and React interface.",
    },
    {
      client: "Dream Center Indianapolis",
      role: "Undergraduate Data Science Researcher",
      dates: "Aug 2025 – Dec 2025",
      description: "I analyzed data from Building Pathways to Prosperity to study how the program helped single mothers and families work toward financial independence.",
    },
  ],
  skills: [
    { title: "Retrieval & routing", detail: "LangGraph and FastAPI for the Corteva chatbot. Python for ModelRouter’s routing and evaluation logic." },
    { title: "Interfaces", detail: "React and TypeScript for Showbiz’s search filters, title details and watchlists." },
    { title: "Data storage", detail: "SQLite for Showbiz’s local catalog and viewing history. PostgreSQL for ModelRouter’s account and usage schema." },
  ],
  community: [
    {
      title: "FRC Team 2338 · Gear it Forward",
      detail: "As software captain, I led robot programming with WPILib and Limelight, trained new members and helped nearby teams prepare through mock matches.",
    },
    {
      title: "NTHS",
      detail: "I volunteered with the honor society to support technology education over two school years.",
    },
  ],
};
