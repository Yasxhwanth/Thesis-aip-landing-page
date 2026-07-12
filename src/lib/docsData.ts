export interface DocBlock {
  type: 'paragraph' | 'heading' | 'list' | 'code' | 'alert' | 'table' | 'image';
  level?: 1 | 2 | 3 | 4;
  text?: string;
  items?: string[];
  language?: string;
  code?: string;
  alertType?: 'note' | 'tip' | 'important' | 'warning' | 'caution';
  headers?: string[];
  rows?: string[][];
  src?: string;
  alt?: string;
  caption?: string;
}

export interface DocPage {
  slug: string;
  title: string;
  section: string;
  description: string;
  blocks: DocBlock[];
}

export const DOCS_SECTIONS = [
  {
    title: 'AI Platform (AIP)',
    pages: [
      { label: 'Overview', slug: 'overview' },
      { label: 'AIP Features', slug: 'features' },
      { label: 'Get Started with AIP', slug: 'getting-started' },
      { label: 'Prompt Engineering', slug: 'prompt-engineering' },
      { label: 'Supported LLMs', slug: 'supported-llms' },
    ],
  },
  {
    title: 'Security & Governance',
    pages: [
      { label: 'AIP Security & Privacy', slug: 'security-governance' },
    ],
  },
  {
    title: 'Observability & Metrics',
    pages: [
      { label: 'Compute & Observability', slug: 'compute-observability' },
    ],
  },
];

export const DOCS_DATA: Record<string, DocPage> = {
  overview: {
    slug: 'overview',
    title: 'AIP Overview',
    section: 'AI Platform (AIP)',
    description: 'Learn how Thesis AIP integrates Large Language Models (LLMs) and custom reasoning agents directly with your private operational data.',
    blocks: [
      {
        type: 'heading',
        level: 1,
        text: 'Thesis AIP Overview',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP (Artificial Intelligence Platform) connects AI with your data and operations. AIP is designed to drive automation across operational processes, providing a comprehensive suite of tools that can be used by everyone in an organization, from developers to frontline users.',
      },
      {
        type: 'paragraph',
        text: 'AIP\'s builder tools like AIP Logic, AIP Chatbot Studio (formerly known as AIP Agent Studio), and AIP Evals enable the development of production-ready AI-powered workflows, agents, and functions on top of the Ontology and developer toolchain. Additionally, AIP transforms the application environment by allowing sandboxed, autoscaling applications to integrate generative AI seamlessly within existing security, audit, and resource management frameworks.',
      },
      {
        type: 'image',
        src: '/images/aip-architecture.png',
        alt: 'Thesis AIP System Architecture',
        caption: 'Figure 1: Core Thesis AIP System Architecture connecting Data sources, the Ontology, and LLMs under security guardrails.',
      },
      {
        type: 'paragraph',
        text: 'Together with our unified Data Operations Foundation and autonomous software deployment controls, Thesis AIP forms an operating system that can deliver a full range of AI-driven products, from LLM-powered web applications to mobile applications using vision-language models to edge applications that embed localized AI.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Seamless Integration',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP integrates seamlessly with your organization\'s existing data on a Thesis AIP enrollment. This enables you to build and interact with LLM-powered agents and workflows that leverage data from a wide array of data sources and formats, creating a cohesive operational loop.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Security and Governance',
      },
      {
        type: 'paragraph',
        text: 'AIP incorporates advanced security measures for the protection of sensitive data in compliance with industry regulations. The platform provides robust access controls, encryption, and auditing capabilities to maintain data integrity and transparency. Moreover, built-in governance tools help organizations maintain accountability and historical lineage in AI operations.',
      },
      {
        type: 'alert',
        alertType: 'important',
        text: 'To learn more about how LLMs securely process user prompts in the platform, review the Security and Governance section of the documentation, ensuring zero data retention policies are strictly enforced.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Model Management',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP provides a comprehensive suite of tools for building, training, and deploying large language models. Supporting a range of different large language models allows data scientists and engineers to work with their preferred tools and pick the models that are best suited for each use case. Additionally, AIP offers version control and collaboration features, enabling teams to manage models efficiently throughout their lifecycle.',
      },
      {
        type: 'image',
        src: '/images/ontology-grounding.png',
        alt: 'AIP Prompt Grounding in the Ontology',
        caption: 'Figure 2: Semantic grounding of LLM prompt templates in Ontology objects instead of text strings.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Scalability and Performance',
      },
      {
        type: 'paragraph',
        text: 'Designed to handle large-scale data operations, Thesis AIP ensures that AI models can be deployed and scaled according to organizational needs. The platform\'s architecture supports distributed computing, allowing for high-performance processing and real-time analytics, which are crucial for mission-critical applications. AIP also provides granular control of resource use and limitation setting.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Explainability and Transparency',
      },
      {
        type: 'paragraph',
        text: 'Trust is critical when building AI workflows for production deployment; for LLMs, trust comes from explainability and transparency, as well as from rigorous evaluations. AIP provides tools for generating detailed audit trails, explanations, and evaluations of model decisions, helping users understand and trust the outcomes. This trust is vital for organizations to safely deploy AI in real-world situations and make informed and ethical decisions based on AI insights.',
      },
    ],
  },

  features: {
    slug: 'features',
    title: 'AIP Features',
    section: 'AI Platform (AIP)',
    description: 'Explore the suite of builder tools: AIP Logic, AIP Chatbot Studio, AIP Evals, Document Intelligence, and Realtime Audio.',
    blocks: [
      {
        type: 'heading',
        level: 1,
        text: 'Thesis AIP Features',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP provides a suite of specialized tools that allow everyone in an organization—from developers to frontline operators—to build and run production-ready AI workflows.',
      },
      {
        type: 'heading',
        level: 2,
        text: '1. AIP Logic',
      },
      {
        type: 'paragraph',
        text: 'AIP Logic is a low-code environment to construct, debug, and publish LLM-backed functions. AIP Logic breaks down reasoning tasks into linear "blocks" of chain-of-thought instructions. Each block performs a specific operation: running a prompt, querying the Ontology, running math calculations, or applying an Action.',
      },
      {
        type: 'alert',
        alertType: 'tip',
        text: 'Because AIP Logic outputs standard functions, you can invoke them directly in downstream applications, Python data pipelines, or as tools inside chatbot interfaces.',
      },
      {
        type: 'heading',
        level: 2,
        text: '2. AIP Chatbot Studio',
      },
      {
        type: 'paragraph',
        text: 'AIP Chatbot Studio (formerly Agent Studio) is a visual builder for deploying conversational AI assistants. You can equip chatbots with system instructions, vector documents (PDFs, text), and custom tools (like AIP Logic functions or API actions). Chatbots maintain application state, allowing users to interact with files, select objects in the UI, and request write-back changes.',
      },
      {
        type: 'heading',
        level: 2,
        text: '3. AIP Evals',
      },
      {
        type: 'paragraph',
        text: 'AIP Evals is the evaluation and regression testing framework for Thesis AIP. It enables you to benchmark LLM prompts, code, and agent architectures against standard test cases. By defining target functions and evaluation rules, you can measure prompt variance, check for regression, and test how modifications impact accuracy over hundreds of scenarios.',
      },
      {
        type: 'alert',
        alertType: 'warning',
        text: 'AIP Evals runs Ontology updates in a sandbox simulation. If your target function includes a block to write data, Evals will simulate the edit to verify it succeeds without modifying the actual production tables.',
      },
      {
        type: 'heading',
        level: 2,
        text: '4. AIP Document Intelligence',
      },
      {
        type: 'paragraph',
        text: 'Extract unstructured information from large documents (PDFs, image scans, contracts) at scale. AIP Document Intelligence uses LLMs to perform layout-aware optical character recognition (OCR) and structured key-value parsing, mapping the extracted attributes directly to object properties in the Ontology.',
      },
      {
        type: 'heading',
        level: 2,
        text: '5. Realtime Audio',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP supports speech-to-text and text-to-speech pipelines. This enables voice-driven inputs and OSDK web applications where operators can speak to Thesis AIP, getting real-time spoken guidance grounded in operational status.',
      },
    ],
  },

  'getting-started': {
    slug: 'getting-started',
    title: 'Get Started with AIP',
    section: 'AI Platform (AIP)',
    description: 'Learn how to create your first AIP Logic function, equip it with tools, and run a test execution.',
    blocks: [
      {
        type: 'heading',
        level: 1,
        text: 'Get Started with AIP',
      },
      {
        type: 'paragraph',
        text: 'This quickstart guide walks you through building an automated AI workflow using AIP Logic to analyze customer feedback tickets, categorize the urgency, and schedule follow-ups.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 1: Create a Logic Function',
      },
      {
        type: 'paragraph',
        text: 'Navigate to the Thesis AIP workspace and select "Create New" > "AIP Logic Function". Provide a descriptive name such as `CategorizeTicketUrgency`. In the configurations panel, set your inputs. For this guide, create a string input variable named `ticketContent`.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 2: Add an LLM Block',
      },
      {
        type: 'paragraph',
        text: 'Click the "+" button to add your first block, select "Use LLM", and choose `Claude 3.5 Sonnet` as the model. In the prompt area, write the prompt template utilizing the input variable:',
      },
      {
        type: 'code',
        language: 'text',
        code: `Analyze the following customer support ticket:
---
{{ticketContent}}
---
Classify the ticket into one of these categories: HIGH, MEDIUM, LOW.
Provide a 1-sentence reason explaining your choice.
Format the output exactly as:
Category: [CATEGORY]
Reason: [REASON]`,
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 3: Parse the LLM Output',
      },
      {
        type: 'paragraph',
        text: 'Add a "Calculation" block. Use simple string indexing or regex commands to extract the Category and Reason fields from the previous LLM block\'s output and bind them to new variables `ticketCategory` and `ticketReason`.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 4: Update the Ontology',
      },
      {
        type: 'paragraph',
        text: 'Add an "Action" block. Select the Ontology Action `UpdateSupportTicket` (pre-defined in your Semantic Layer). Bind the parameters as follows:',
      },
      {
        type: 'list',
        items: [
          '**Ticket ID**: Bound to the active ticket object ID.',
          '**Urgency**: Bound to the variable `ticketCategory`.',
          '**AI Summary**: Bound to the variable `ticketReason`.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Step 5: Run and Debug',
      },
      {
        type: 'paragraph',
        text: 'Click "Test Run" on the upper toolbar. Enter a mock ticket description, such as: *"The payment portal crashes every time I enter my shipping address. We cannot fulfill orders."* Click Execute to view the step-by-step reasoning logs, verify the parsed category is HIGH, and confirm the Action executes successfully.',
      },
      {
        type: 'alert',
        alertType: 'note',
        text: 'Once verified, click "Publish". Your Logic Function is now available to be called via API, scheduled as a cron job, or added to frontend buttons.',
      },
    ],
  },

  'prompt-engineering': {
    slug: 'prompt-engineering',
    title: 'Prompt Engineering',
    section: 'AI Platform (AIP)',
    description: 'Best practices for prompt design, variable binding, grounding, and system controls in Thesis AIP.',
    blocks: [
      {
        type: 'heading',
        level: 1,
        text: 'LLM Prompt Engineering Best Practices',
      },
      {
        type: 'paragraph',
        text: 'Prompt engineering in Thesis AIP differs from consumer chatbots. You are grounding your prompt templates in structural data from the Ontology and private files. Follow these guidelines to build reliable, production-grade prompts.',
      },
      {
        type: 'heading',
        level: 2,
        text: '1. Structuring Prompts',
      },
      {
        type: 'paragraph',
        text: 'Use clear, delimited markdown blocks to help the model separate system instructions, input data, constraints, and output formats. Use headers (e.g. `### Instructions`) and triple backticks or line separators to organize variables.',
      },
      {
        type: 'code',
        language: 'text',
        code: `### System Instruction
You are an operational assistant analyzing airline delay logs.

### Context Data
Flight Number: {{flight.flightNumber}}
Scheduled Departure: {{flight.scheduledDeparture}}
Delay Code: {{flight.delayCode}}

### Task
Explain the primary driver of this delay in 2 sentences. Use only facts provided above.`,
      },
      {
        type: 'heading',
        level: 2,
        text: '2. Grounding vs. Retrieval',
      },
      {
        type: 'paragraph',
        text: 'Avoid asking LLMs to recall facts from their pre-training. Instead, "ground" the model by fetching the relevant object details, related links, or search snippets, and passing them directly as prompt variables. This reduces hallucination rates to near zero.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'Example Grounding Syntax',
      },
      {
        type: 'list',
        items: [
          '**Direct Properties**: \`{{object.propertyName}}\` loads single values directly from the database.',
          '**Linked Objects**: \`{{object.links.relationName.propertyName}}\` traverses relationships (e.g., getting a customer\'s recent transactions).',
          '**Context Vector**: \`{{retrieveDocuments(query=object.name, k=5)}}\` fetches semantic paragraphs from static files.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: '3. Few-Shot Examples',
      },
      {
        type: 'paragraph',
        text: 'If you need output in a specific format or want the model to perform complex reasoning, provide 2-3 examples within the prompt content (few-shot prompting). This is highly effective for structuring JSON output.',
      },
      {
        type: 'alert',
        alertType: 'tip',
        text: 'When forcing structured JSON outputs, always use a validation schema downstream, or prompt the model to write the JSON inside clean code fences (e.g. \`\`\`json ... \`\`\`) to make parsing easier.',
      },
      {
        type: 'heading',
        level: 2,
        text: '4. System Constraints and Fallbacks',
      },
      {
        type: 'paragraph',
        text: 'Instruct the model on what to do if information is missing. For example: *"If the delay code is not provided, output \'UNKNOWN\' and do not guess."* This prevents the model from generating plausible but incorrect explanations.',
      },
    ],
  },

  'supported-llms': {
    slug: 'supported-llms',
    title: 'Supported LLMs',
    section: 'AI Platform (AIP)',
    description: 'Learn about out-of-the-box model support, cloud endpoints, and Bring Your Own Model (BYOM) configuration.',
    blocks: [
      {
        type: 'heading',
        level: 1,
        text: 'Supported Models & BYOM',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP is model-agnostic. You can deploy workflows using pre-configured cloud API models, self-hosted regional models, or private fine-tuned model endpoints.',
      },
      {
        type: 'heading',
        level: 2,
        text: 'Out-of-the-Box Foundation Models',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP supports instant deployment of leading foundation models. API keys, endpoint management, and compliance checks are handled natively by the platform.',
      },
      {
        type: 'table',
        headers: ['Provider', 'Model Family', 'Best Suited For', 'Features'],
        rows: [
          ['Anthropic', 'Claude 3.5 Sonnet / Haiku', 'Complex reasoning, multi-step actions, code output', '150k token context, low latency'],
          ['OpenAI', 'GPT-4o / GPT-4o-mini', 'Structured data parsing, general tasks', 'Prompt caching, high availability'],
          ['Google', 'Gemini 1.5 Pro / Flash', 'Large document retrieval, multi-modal analysis', '2M token context, fast speed'],
          ['Meta', 'Llama 3.1 70B / 405B', 'Self-hosted workflows, open-source weights', 'Full context isolation'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: 'Bring Your Own Model (BYOM)',
      },
      {
        type: 'paragraph',
        text: 'For organizations with custom requirements, Thesis AIP supports BYOM. You can connect models running on private Kubernetes clusters, AWS Bedrock, Azure OpenAI, or Hugging Face endpoints.',
      },
      {
        type: 'alert',
        alertType: 'important',
        text: 'To register a custom model, navigate to the AIP Administration panel, create a new "LLM Connection", and input your API endpoint and authentication keys. Thesis AIP will automatically route security checks and token logs through your connection.',
      },
      {
        type: 'heading',
        level: 3,
        text: 'BYOM Registration Config (Example)',
      },
      {
        type: 'code',
        language: 'json',
        code: `{
  "connectionId": "byom-llama-custom",
  "displayName": "Private Llama-3-Custom",
  "endpointUrl": "https://llm.internal.thesis.org/v1/chat/completions",
  "auth": {
    "type": "bearer",
    "secretPath": "/secrets/llm-bearer-token"
  },
  "maxTokens": 4096,
  "supportedCapabilities": ["chat", "embeddings", "tool_calling"]
}`,
      },
    ],
  },

  'security-governance': {
    slug: 'security-governance',
    title: 'AIP Security & Privacy',
    section: 'Security & Governance',
    description: 'Ensure data privacy, regional compliance, prompt-injection defense, and row-level access control propagation.',
    blocks: [
      {
        type: 'heading',
        level: 1,
        text: 'AIP Security, Privacy & Governance',
      },
      {
        type: 'paragraph',
        text: 'Security and governance are not afterthought wrappers in Thesis AIP—they are integrated into the core architecture of the platform. By ensuring that AI respect the existing security boundaries, organizations can deploy agents safely.',
      },
      {
        type: 'heading',
        level: 2,
        text: '1. Access Control Propagation',
      },
      {
        type: 'paragraph',
        text: 'When an AIP Logic function or Chatbot runs, it inherits the permissions of the calling user in real-time. If User A does not have access to Object Type `PayrollRecord`, any LLM block executing within their session will be completely blind to that data. Prompt variables attempting to load unauthorized objects will resolve to empty arrays.',
      },
      {
        type: 'heading',
        level: 2,
        text: '2. Data Isolation and Zero-Retention Policies',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP ensures that your proprietary enterprise data is never used to train public models. When connecting to commercial cloud LLMs (such as OpenAI or Anthropic):',
      },
      {
        type: 'list',
        items: [
          '**Zero Data Retention (ZDR)**: Commercial providers are bound by strict API agreements ensuring prompts and completions are never logged or stored on their servers.',
          '**Encryption in Transit**: All data passing to model endpoints is encrypted using TLS 1.3.',
          '**Isolation**: Each tenant request runs in an isolated context window that is destroyed immediately upon prompt completion.',
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: '3. Prompt-Injection Defense',
      },
      {
        type: 'paragraph',
        text: 'To prevent user inputs from hijacking LLM instructions (prompt injection), Thesis AIP handles system prompts separately from user inputs. System instructions are locked inside the Logic Function configuration, and variable blocks are injected as discrete parameters to prevent command leakage.',
      },
      {
        type: 'alert',
        alertType: 'warning',
        text: 'Always review user input variables. If you allow users to pass free-form text to prompt templates, apply validation or sanitization blocks in AIP Logic first to filter out commands like "ignore previous instructions".',
      },
      {
        type: 'heading',
        level: 2,
        text: '4. Responsible AI Governance & Auditing',
      },
      {
        type: 'paragraph',
        text: 'Every LLM call, token count, execution path, and Ontology action taken by Thesis AIP is logged. Governance teams can inspect logs to see who triggered an AI action, what prompt was sent, which model was used, and exactly what changes were written back to the system.',
      },
    ],
  },

  'compute-observability': {
    slug: 'compute-observability',
    title: 'Compute & Observability',
    section: 'Observability & Metrics',
    description: 'Monitor token counts, analyze reasoning steps with Trace Viewer, and set cost thresholds.',
    blocks: [
      {
        type: 'heading',
        level: 1,
        text: 'Compute Usage & AIP Observability',
      },
      {
        type: 'paragraph',
        text: 'Deploying enterprise AI requires managing computational costs and monitoring agent execution. Thesis AIP provides deep observability dashboards to analyze costs, audit model performance, and track execution steps.',
      },
      {
        type: 'heading',
        level: 2,
        text: '1. AIP Trace Viewer',
      },
      {
        type: 'paragraph',
        text: 'The Trace Viewer is a visual debugger for LLM-backed workflows. For every run, the Trace Viewer shows: the input values, the expanded prompt template (grounded with actual Ontology data), the model\'s raw completion, token count split by input/output, execution time, and any downstream tools called by the LLM.',
      },
      {
        type: 'alert',
        alertType: 'tip',
        text: 'Use the Trace Viewer to debug why a model failed to call a tool or to identify slow blocks in your AIP Logic pipelines, allowing you to optimize prompt sizes.',
      },
      {
        type: 'heading',
        level: 2,
        text: '2. Compute Usage Tracking',
      },
      {
        type: 'paragraph',
        text: 'Thesis AIP measures compute usage in **AIP Compute Units (ACUs)**. ACUs are calculated based on the tokens processed by the LLM, adjusted by the specific model weight factor.',
      },
      {
        type: 'table',
        headers: ['Model', 'Input Cost (per 1k tokens)', 'Output Cost (per 1k tokens)', 'Weight Factor'],
        rows: [
          ['Claude 3.5 Sonnet', '0.003 ACU', '0.015 ACU', '1.0'],
          ['GPT-4o', '0.005 ACU', '0.015 ACU', '1.2'],
          ['Claude 3 Haiku', '0.00025 ACU', '0.00125 ACU', '0.2'],
          ['Llama 3 70B (Private)', '0.0001 ACU', '0.0002 ACU', '0.1'],
        ],
      },
      {
        type: 'heading',
        level: 2,
        text: '3. Cost Controls & Quotas',
      },
      {
        type: 'paragraph',
        text: 'Administrators can configure usage constraints to prevent runaway costs:',
      },
      {
        type: 'list',
        items: [
          '**Daily Token Limits**: Cap the max tokens a single user or department can consume per 24 hours.',
          '**Timeout Thresholds**: Terminate Logic Functions if execution exceeds a designated threshold (default: 60s).',
          '**Prompt Caching**: Enable prompt caching on compatible models (Claude 3.5, GPT-4o) to reduce costs for repeating background tasks by up to 90%.',
        ],
      },
    ],
  },
};
