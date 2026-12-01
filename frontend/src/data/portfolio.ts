import type { PortfolioData } from "@/types/portfolio";

/** Hard-coded portfolio content. Replace with your own details. */
export const portfolioData: PortfolioData = {
  owner: { name: "Hevindu Tilakasena", initials: "HT", role: "Agent and Computational Social Science Enthusiast" },
  nodes: [
    {
      id: "start",
      kind: "hub",
      label: "Hevindu Tilakasena",
      title: "Hi, I’m Hevindu Tilakasena",
      summary:
        `
            Highly motivated and curious AI professional, graduated with a Bachelor of Science (Honours) in Artificial
            Intelligence, with one year of hands-on industry experience at well reputed company as an Intern and Consultant. Possess a
            strong foundation in Machine Learning, Artificial Intelligence, and Software Engineering, with experience developing and
            supporting intelligent, data-driven solutions. A fast learner curiousity driven person who is exploring agent technology as well as
            aspects of computational social sciences with agent based technology.
            Scroll, or click any node, to explore my work.
        `,
      position: { x: 520, y: 0 },
      metrics: [
        { value: "1+  yrs", label: "Experience" },
        { value: "12", label: "Projects" },
        { value: "1", label: "Publications" },
        { value: "1", label: "Certifications" },
      ],
      links: ["about", "contact"],
    },
    {
      id: "about",
      kind: "about",
      label: "About",
      title: "About me",
      summary:
        "Focused on agent technology, my work centers on building and exploring autonomous agent solutions alongside emerging industry standards. Alongside this technical exploration, I conduct computational social science research to analyze complex social dynamics and behaviors.",
      position: { x: 520, y: 150 },
      metrics: [
        { value: "Research", label: "on Computational Social Science" },
        { value: "3.63 / 4.00", label: "Second Upper Class" },
        { value: "EN / SI", label: "languages" },
      ],
      links: ["projects", "experience", "publication"],
    },
    {
      id: "projects",
      kind: "projectsHub",
      label: "Projects",
      title: "Projects",
      summary: "Two areas of work: AI-based products and software-engineering projects. Pick one to see the details.",
      position: { x: 700, y: 500 },
      metrics: [],
      links: ["ai-projects", "se-projects"],
    },
    {
      id: "ai-projects",
      kind: "projects",
      label: "AI Projects",
      title: "AI-based projects",
      summary:
        "nd-to-end backend architecture for LLM chatbots, multi-agent systems, and production machine learning pipelines.",
      position: { x: 1040, y: 260 },
      metrics: [],
      links: ["projects"],
      collection: {
        art: "ai",
        projects: [
          {
            id: "mas-workflow",
            title: "A Framework For Autonomous Workflow Construction in Multi Agent Systems",
            year: 2026,
            status: "Prototype",
            role: "Researcher and Developer",
            summary: "Conducted a research on designing and optimizing autonomous workflows construction approach for multi agent systems.",
            challenge: "This research project aims to overcome the limitation of predefined workflows in current frameworks.",
            approach: "Introduced a novel approach by combining traditional HTN plannung algorithm with LLM based communication to carry out autonomous workflow construction in multi agent systems.",
            outcome: "The proposed approach enables agents to dynamically construct workflows based on the current state and goals, leading to improved efficiency and adaptability in multi-agent systems.",
            technologies: ["Python", "FastAPI", "LangGraph", "Gemini API", "Claude API", "OpenAI API", "HTN Planning", "ChromaDB", "OpenAI embedding model", "Tool Calling", "Next.js"],
            links: [{ label: "Implementation", url: "https://github.com/Hevb890/Research_Implementation" }],
          },
          {
            id: "mas-chatbot",
            title: "Multi Agent Inspired Chatbot",
            year: 2025,
            status: "Shipped",
            role: "Backend Developer",
            summary: "A production ready chatbot to have the role-based LLM agents for normal, analysis, forecasting, stratergic and visualization tasks.",
            challenge: "Implementing a multi-agent system with role-based LLM agents to handle various tasks in a chatbot application.",
            approach: "Developed a multi-agent architecture where each agent is assigned a specific role and utilizes LLMs to perform tasks such as normal conversation, data analysis, forecasting, strategic planning, and data visualization. Additionally a dashboard for the admin to maintain the knowledge bases and users of the application.",
            outcome: "The multi-agent inspired chatbot successfully handles diverse tasks, providing users with a seamless experience for normal conversation, data analysis, forecasting, strategic planning, and data visualization. The admin dashboard allows for efficient management of knowledge bases and user interactions.",
            technologies: ["Python", "FastAPI", "Azure Open AI", "Azure ChromaDB", "Azure Redis", "Azure Storage Account", "Azure Redis Cache", "Azure SQL Database", "Azure AI Search", "Azure Containers Registry", "Azure Web App", "Azure Key Vault", "Postman", "Docker", "LangGraph"],
          },
          {
            id: "agent-email-alert",
            title: "Recruitment Email Alert Agent",
            year: 2026,
            status: "Shipped",
            role: "Lead Developer",
            summary: "Developed an intelligent email monitoring agent that autonomously detects and alerts recruitment-related communications in real time using a multi-node LangGraph pipeline",
            challenge: "When searching for jobs continuosly accessing emails and reading through them is hectic. Since my main usage is whatsapp, I wanted to build an agent that can monitor my emails and alert me when a recruitment email is received.",
            approach: "The agent integrates Gmail API via Google Cloud Pub/Sub webhooks to trigger on incoming emails, leverages Claude AI to classify email intent and extract objectives, and delivers instant WhatsApp notifications through Whapi for recruitment-related emails.",
            outcome: "The agent successfully monitors incoming emails, accurately identifies recruitment-related communications, and promptly sends WhatsApp alerts, streamlining the job search process and ensuring timely responses to potential opportunities.",
            technologies: ["Python", "FastAPI", "LangGraph", "Claude API", "Gmail API", "Docker", "Whapi", "Google Cloud Pub/Sub", "Railway", "Github Actions for CI/CD"],
            links: [{ label: "Implementation", url: "https://github.com/Hevb890/Deep-Agent-Email-Reader" }]
          },
          {
            id: "stud-perf-pred",
            title: "Student Performance Prediction",
            year: 2026,
            status: "Shipped",
            role: "Lead Developer",
            summary: "A shipped neural network to determine student grading based on related features of the students.",
            challenge: "This project aims to predict student performance based on various features and get hand on experience on how machine learning & deep learning models are built and deployed in production.",
            approach: "Created prediction model using the pre-built MLP and built the API to do the inferencing through the model. This approach include serialization of the model weights and preprocessing pipeline, then containerization of the API with validation layer of the incoming inputs for the inferencing.",
            outcome: "The model successfully predicts student performance based on the provided features, providing valuable insights for educators and administrators to identify students at risk and implement targeted interventions.",
            technologies: ["Python", "FastAPI", "Scikit-learn", "Matplotlib", "Pandas", "Numpy", "Docker", "Joblib", "MLP", "Docker"],
            links: [{ label: "Implementation", url: "https://github.com/Hevb890/Production-ML-Exercise" }]
          },
          {
            id: "info-extraction",
            title: "Information Extraction System",
            year: 2025,
            status: "Shipped",
            role: "Backend Developer",
            summary: "An production ready API for extracting information from different documents using Azure Document Intelligence and Azure Open AI.",
            challenge: "Extracting information from different styled documents is a challenging task, especially when the documents are unstructured or semi-structured. The goal of this project is to build an information extraction system that can handle various document formats and extract relevant information accurately.",
            approach: "The system leverages Azure Document Intelligence to process and analyze documents, extracting key information based on predefined templates and patterns. It also utilizes Azure Open AI for natural language processing tasks, such as entity recognition and text classification, to enhance the accuracy of information extraction.",
            outcome: "The information extraction system successfully processes a wide range of document formats, accurately extracting relevant information and providing structured outputs for further analysis or integration into downstream applications.",
            technologies: ["Python", "FastAPI", "Azure Document Intelligence", "Azure Open AI", "Azure Blob Storage", "Azure SQL Database", "Docker"],
          },
        ],
      },
    },
    {
      id: "se-projects",
      kind: "projects",
      label: "SE Projects",
      title: "Software engineering projects",
      summary:
        "Production web and mobile products where I shaped the UX and built the front end alongside engineers.",
      position: { x: 1100, y: 650 },
      metrics: [],
      links: ["projects"],
      collection: {
        art: "se",
        projects: [
          {
            id: "se-onboarding",
            title: "Fintech onboarding app",
            year: 2025,
            status: "Shipped",
            role: "Lead UX designer",
            summary: "Mobile sign-up and KYC flow for a digital wallet.",
            challenge: "Nine steps caused most new users to quit before activation.",
            approach: "Cut the flow to four steps, moved ID upload behind progressive disclosure and rewrote error states.",
            outcome: "Activation up 38% and drop-off down 24%.",
            technologies: ["React Native", "TypeScript", "Storybook", "Mixpanel"],
            links: [{ label: "Case study", url: "https://example.com/onboarding" }],
          },
          {
            id: "se-dashboard",
            title: "Clinic scheduling dashboard",
            year: 2024,
            status: "Shipped",
            role: "Product designer",
            summary: "Web dashboard for clinic staff to manage appointments and resources.",
            challenge: "The most common task needed eight clicks and several screens.",
            approach: "Shadowed 14 users, rebuilt the information architecture and shipped a keyboard-first scheduler.",
            outcome: "The most common task now takes two clicks, a 52% time saving.",
            technologies: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"],
          },
          {
            id: "se-system",
            title: "Design system library",
            year: 2023,
            status: "Shipped",
            role: "Design systems lead",
            summary: "A token-based component library shared by four product teams.",
            challenge: "Inconsistent UI and slow design-to-code handoff.",
            approach: "Defined tokens, built accessible components and documented contribution rules.",
            outcome: "120 components, WCAG AA, and 60% faster handoff.",
            technologies: ["React", "TypeScript", "Storybook", "Figma Tokens"],
            links: [{ label: "Storybook", url: "https://example.com/storybook" }],
          },
        ],
      },
    },
    {
      id: "experience",
      kind: "experience",
      label: "Experience",
      title: "My Experience",
      summary:
        "I have one year of hands-on industry experience at well reputed company in Sri Lanka as 6 month Intern and 6 month Consultant. I mainly worked in Data and AI team, building AI and data solutions based on customer requirements.",
      position: { x: 500, y: 500 },
      metrics: [
        { value: "3", label: "Production-Level Projects" },
        { value: "3", label: "POC Level Projects" },
        { value: "1", label: "Certifications Earned" },
      ],
      links: [],
      details: [
        {
          id: "experience-1",
          label: "Internship",
          title: "Internship at H One (pvt) Ltd",
          kind: "internship",
          venue: "H One (pvt) Ltd, Colombo, Sri Lanka",
          year: 2025,
          summary: "Worked as an Intern in Data and AI team, mainly worked on building POC level AI and data solutions based on customer requirements.",
        },
        {
          id: "experience-2",
          label: "Consultancy",
          title: "Consultancy at H One (pvt) Ltd",
          kind: "consultancy",
          venue: "H One (pvt) Ltd, Colombo, Sri Lanka",
          year: 2026,
          summary: "Worked as an Intern in Data and AI team, mainly worked on building AI and data solutions based on customer requirements.",
        },
      ],
    },
    {
      id: "publication",
      kind: "publication",
      label: "Publication",
      title: "My Publication",
      summary:
        "My pubications are mainly focused on computation social science with agent based technology.",
      position: { x: 360, y: 500 },
      metrics: [
        { value: "1", label: "Publications" },
        { value: "1", label: "Awards" },
      ],
      links: [],
      details: [
       {
          id: "publication-1",
          label: "CSSA 2026 - Publication",
          title: "An Agent-Based Model of Social Media Trust Dynamics, Organizational Reputation Evolution and Network-Driven Donation Fulfillment in Disaster Response",
          kind: "publication",
          venue: "CSSA 2026, Santa Fe, New Mexico, USA",
          year: 2026,
          summary: "This paper presents an agent-based model to understand the dynamics of social media trust, organizational reputation, and network-driven donation fulfillment in disaster response scenarios inspired by ditwah cyclone affected in Sri Lanka in November 2026 .",
          awards: ["EPISTEMIX Social Science Impact Award "],
          url: "#",
        },
      ]
    },
    {
      id: "contact",
      kind: "contact",
      label: "Contact",
      title: "Let’s work together",
      summary:
        "Open to full-time AI / ML / Agentic roles. hevinduharshana@gmail.com· Behance · LinkedIn · Dribbble.",
      position: { x: -100, y: 150 },
      metrics: [
        { value: "Open", label: "to work" },
        { value: "LinkedIn", label: "Hevindu Tilakasena" },
        { value: "Github", label: "Hevb890" },
      ],
      links: [],
    },
  ],
  satellites: [
    { label: "Research", parentId: "process", offset: { x: -140, y: 120 }, step: 1 },
    { label: "Define", parentId: "process", offset: { x: -60, y: 170 }, step: 2 },
    { label: "Ideate", parentId: "process", offset: { x: 60, y: 170 }, step: 3 },
    { label: "Prototype", parentId: "process", offset: { x: 140, y: 110 }, step: 4 },
    { label: "Test", parentId: "process", offset: { x: 150, y: 0 }, step: 5 },
  ],
};
