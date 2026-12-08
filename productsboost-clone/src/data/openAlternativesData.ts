export interface ProprietaryTarget {
  slug: string;
  name: string;
  description: string;
  favicon: string;
  count: number;
  matchedCount: number;
}

export interface OpenSourceAltTool {
  slug: string;
  name: string;
  tagline: string;
  url: string;
  repoUrl: string;
  favicon: string;
  stars: number;
  license: string;
  categories: string[];
  alternativeTo: string[];
}

export const TOTAL_PROPRIETARY_COUNT = 45;
export const TOTAL_OPENSOURCE_COUNT = 216;

export const INITIAL_PROPRIETARY_TARGETS: ProprietaryTarget[] = [
  {
    "slug": "claude",
    "name": "Claude",
    "description": "A next generation AI assistant built for work and trained to be safe, accurate, and secure.",
    "favicon": "https://www.google.com/s2/favicons?domain=claude.ai&sz=64",
    "count": 7,
    "matchedCount": 7
  },
  {
    "slug": "claude-code",
    "name": "Claude Code",
    "description": "An agentic coding tool that runs in your terminal, reads your codebase, and executes tasks like writing features, fixing bugs, and running tests.",
    "favicon": "https://www.google.com/s2/favicons?domain=claude.ai&sz=64",
    "count": 16,
    "matchedCount": 16
  },
  {
    "slug": "chatgpt",
    "name": "ChatGPT",
    "description": "An AI chatbot, capable of understanding and generating human-like text, assisting in conversations, answering queries, and more.",
    "favicon": "https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64",
    "count": 8,
    "matchedCount": 8
  },
  {
    "slug": "capcut",
    "name": "CapCut",
    "description": "Free video editing app that lets you create professional-quality videos with advanced editing tools, effects, and templates for social media and beyond.",
    "favicon": "https://www.google.com/s2/favicons?domain=capcut.com&sz=64",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "youtube",
    "name": "YouTube",
    "description": "Watch, upload and share videos globally on the world's largest video platform with billions of hours of content across entertainment, education, music and more.",
    "favicon": "https://www.google.com/s2/favicons?domain=youtube.com&sz=64",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "notion",
    "name": "Notion",
    "description": "An all-in-one workspace for note-taking, project management, knowledge sharing, and collaboration across teams.",
    "favicon": "https://www.google.com/s2/favicons?domain=notion.so&sz=64",
    "count": 22,
    "matchedCount": 22
  },
  {
    "slug": "obsidian",
    "name": "Obsidian",
    "description": "A powerful markdown-based knowledge base that works on local files, helping you build a personal knowledge graph for better learning and idea management.",
    "favicon": "https://www.google.com/s2/favicons?domain=obsidian.md&sz=64",
    "count": 18,
    "matchedCount": 18
  },
  {
    "slug": "wisprflow",
    "name": "Wispr Flow",
    "description": "Flow transforms complex workflows into intelligent automation using AI-powered visual builders that connect your apps and data seamlessly.",
    "favicon": "https://www.google.com/s2/favicons?domain=wisprflow.ai&sz=64",
    "count": 3,
    "matchedCount": 3
  },
  {
    "slug": "grok-bot",
    "name": "Grok Bot",
    "description": "AI teammates you can give real work to. Bots can sign in to your tools, use them just like you do, and come back with finished work.",
    "favicon": "https://www.google.com/s2/favicons?domain=x.ai&sz=64",
    "count": 11,
    "matchedCount": 11
  },
  {
    "slug": "microsoft-teams",
    "name": "Microsoft Teams",
    "description": "Cloud-based collaboration app for messaging, video calls, meetings, and file sharing. Integrates with Office 365 for seamless communication and productivity.",
    "favicon": "https://www.google.com/s2/favicons?domain=teams.microsoft.com&sz=64",
    "count": 17,
    "matchedCount": 17
  },
  {
    "slug": "microsoft-word",
    "name": "Microsoft Word",
    "description": "Create professional documents, reports, and letters with advanced formatting, collaboration tools, and seamless integration across devices.",
    "favicon": "https://www.google.com/s2/favicons?domain=office.com&sz=64",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "photoshop",
    "name": "Adobe Photoshop",
    "description": "Raster graphics editor for photo retouching, compositing, and digital painting, with precision layer-based tools for photographers, designers, and artists.",
    "favicon": "https://www.google.com/s2/favicons?domain=adobe.com&sz=64",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "premiere-pro",
    "name": "Adobe Premiere Pro",
    "description": "Professional video editing software for polished films, with advanced color correction, audio mixing, and integration across creative workflows.",
    "favicon": "https://www.google.com/s2/favicons?domain=adobe.com&sz=64",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "gemini",
    "name": "Gemini",
    "description": "Google's advanced AI assistant that helps you write, code, analyze data, and solve complex problems through natural conversation and multimodal understanding.",
    "favicon": "https://www.google.com/s2/favicons?domain=gemini.google.com&sz=64",
    "count": 4,
    "matchedCount": 4
  },
  {
    "slug": "onenote",
    "name": "OneNote",
    "description": "Organize notes, ideas, and info across devices. Collaborate, sync, and search easily. Ideal for work, study, and personal use.",
    "favicon": "https://www.google.com/s2/favicons?domain=onenote.com&sz=64",
    "count": 14,
    "matchedCount": 14
  },
  {
    "slug": "miro",
    "name": "Miro",
    "description": "The innovation workspace where teams manage projects, design products, and build the future together.",
    "favicon": "https://www.google.com/s2/favicons?domain=miro.com&sz=64",
    "count": 6,
    "matchedCount": 6
  },
  {
    "slug": "power-bi",
    "name": "Power BI",
    "description": "A business analytics service by Microsoft that allows you to visualize and analyze your data with powerful interactive dashboards, reports, and more.",
    "favicon": "https://www.google.com/s2/favicons?domain=powerbi.microsoft.com&sz=64",
    "count": 9,
    "matchedCount": 9
  },
  {
    "slug": "discord",
    "name": "Discord",
    "description": "A free voice, video, and text chat app for gamers and non-gamers alike. Chat, hang out, and stay close with your friends and communities.",
    "favicon": "https://www.google.com/s2/favicons?domain=discord.com&sz=64",
    "count": 12,
    "matchedCount": 12
  },
  {
    "slug": "n8n",
    "name": "n8n",
    "description": "AI workflow automation platform that connects apps and services without coding. Build complex integrations with drag-and-drop interface.",
    "favicon": "https://www.google.com/s2/favicons?domain=n8n.io&sz=64",
    "count": 4,
    "matchedCount": 4
  },
  {
    "slug": "monday",
    "name": "Monday",
    "description": "Streamline workflows, gain clear visibility across teams, and empower smarter decisions with AI seamlessly woven into your work.",
    "favicon": "https://www.google.com/s2/favicons?domain=monday.com&sz=64",
    "count": 23,
    "matchedCount": 23
  },
  {
    "slug": "qoder",
    "name": "Qoder",
    "description": "An agentic coding platform for real software, think deeper, build better.",
    "favicon": "https://www.google.com/s2/favicons?domain=qoder.com&sz=64",
    "count": 7,
    "matchedCount": 7
  },
  {
    "slug": "linear",
    "name": "Linear",
    "description": "Streamlines issues, projects, and roadmaps. Purpose-built for modern product development.",
    "favicon": "https://www.google.com/s2/favicons?domain=linear.app&sz=64",
    "count": 16,
    "matchedCount": 16
  },
  {
    "slug": "google-drive",
    "name": "Google Drive",
    "description": "A cloud storage and file management service that allows users to store files in the cloud, synchronize files across devices, and share files with others.",
    "favicon": "https://www.google.com/s2/favicons?domain=drive.google.com&sz=64",
    "count": 12,
    "matchedCount": 12
  },
  {
    "slug": "pocket",
    "name": "Pocket",
    "description": "A digital bookmarking tool that allows you to save articles, videos, and other content to read later, even when you're offline. Shut down in 2025.",
    "favicon": "https://www.google.com/s2/favicons?domain=getpocket.com&sz=64",
    "count": 10,
    "matchedCount": 10
  },
  {
    "slug": "microsoft-365",
    "name": "Microsoft 365",
    "description": "A cloud-based suite of business applications from Microsoft that includes Office 365, SharePoint, Exchange, and Teams.",
    "favicon": "https://www.google.com/s2/favicons?domain=microsoft365.com&sz=64",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "jira",
    "name": "Jira",
    "description": "Plan, track, and release world-class software with the number one project management tool for agile teams.",
    "favicon": "https://www.google.com/s2/favicons?domain=atlassian.com&sz=64",
    "count": 20,
    "matchedCount": 20
  },
  {
    "slug": "airtable",
    "name": "Airtable",
    "description": "A cloud-based platform that combines the simplicity of a spreadsheet with the complexity of a database for organizing data.",
    "favicon": "https://www.google.com/s2/favicons?domain=airtable.com&sz=64",
    "count": 9,
    "matchedCount": 9
  },
  {
    "slug": "chatgpt-work",
    "name": "ChatGPT Work",
    "description": "OpenAI's ChatGPT Work pulls context from your team's connected tools, files, and desktop apps to plan and finish multi-step work like docs, sheets, and slides.",
    "favicon": "https://www.google.com/s2/favicons?domain=openai.com&sz=64",
    "count": 4,
    "matchedCount": 4
  },
  {
    "slug": "codex",
    "name": "Codex",
    "description": "AI coding agent from OpenAI that reads your codebase, writes and edits code, runs tests, and handles multi-step tasks via natural language.",
    "favicon": "https://www.google.com/s2/favicons?domain=openai.com&sz=64",
    "count": 18,
    "matchedCount": 18
  },
  {
    "slug": "excel",
    "name": "Microsoft Excel",
    "description": "A powerful spreadsheet software that allows users to analyze, manipulate, and visualize data.",
    "favicon": "https://www.google.com/s2/favicons?domain=office.com&sz=64",
    "count": 6,
    "matchedCount": 6
  },
  {
    "slug": "confluence",
    "name": "Confluence",
    "description": "The leading collaboration software and enterprise wiki for intranets and knowledge management.",
    "favicon": "https://www.google.com/s2/favicons?domain=atlassian.com&sz=64",
    "count": 8,
    "matchedCount": 8
  },
  {
    "slug": "firefox",
    "name": "Firefox",
    "description": "A privacy-focused web browse that blocks trackers by default, offers extensive extension support, and syncs bookmarks, passwords, and tabs across devices.",
    "favicon": "https://www.google.com/s2/favicons?domain=firefox.com&sz=64",
    "count": 8,
    "matchedCount": 8
  },
  {
    "slug": "lovable",
    "name": "Lovable",
    "description": "Create fully functional applications by describing your idea, with AI-powered code generation and beautiful design",
    "favicon": "https://www.google.com/s2/favicons?domain=lovable.dev&sz=64",
    "count": 2,
    "matchedCount": 2
  },
  {
    "slug": "adobe-illustrator",
    "name": "Adobe Illustrator",
    "description": "Vector graphics editor for logos, icons, illustrations, and print or web graphics with precision drawing tools, typography controls, and scalable output.",
    "favicon": "https://www.google.com/s2/favicons?domain=adobe.com&sz=64",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "cursor",
    "name": "Cursor",
    "description": "AI-powered code editor that enhances programming productivity with intelligent autocomplete, code generation, and real-time assistance for developers.",
    "favicon": "https://www.google.com/s2/favicons?domain=cursor.com&sz=64",
    "count": 10,
    "matchedCount": 10
  },
  {
    "slug": "perplexity",
    "name": "Perplexity",
    "description": "An AI-powered answer engine that provides accurate, trusted, and real-time answers to any question.",
    "favicon": "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=64",
    "count": 2,
    "matchedCount": 2
  },
  {
    "slug": "pen-dev",
    "name": "pen.dev",
    "description": "An agentic canvas for building bold software. Design with agents, refine every detail on canvas, and ship it back to code.",
    "favicon": "https://www.google.com/s2/favicons?domain=pen.dev&sz=64",
    "count": 6,
    "matchedCount": 6
  },
  {
    "slug": "figma",
    "name": "Figma",
    "description": "A collaborative interface design tool that enables the entire team’s design process to happen in one online tool.",
    "favicon": "https://www.google.com/s2/favicons?domain=figma.com&sz=64",
    "count": 3,
    "matchedCount": 3
  },
  {
    "slug": "amazon-s3",
    "name": "Amazon S3",
    "description": "A highly durable, secure, and scalable object storage service that allows you to store and retrieve any amount of data from anywhere on the web.",
    "favicon": "https://www.google.com/s2/favicons?domain=aws.amazon.com&sz=64",
    "count": 6,
    "matchedCount": 6
  },
  {
    "slug": "clickup",
    "name": "ClickUp",
    "description": "An all-in-one project management tool suitable for various company sizes.",
    "favicon": "https://www.google.com/s2/favicons?domain=clickup.com&sz=64",
    "count": 15,
    "matchedCount": 15
  },
  {
    "slug": "antigravity",
    "name": "Antigravity",
    "description": "Google agent-first development platform where AI agents work across the editor, terminal, and browser to plan, write, and verify code.",
    "favicon": "https://www.google.com/s2/favicons?domain=antigravity.dev&sz=64",
    "count": 6,
    "matchedCount": 6
  },
  {
    "slug": "davinci-resolve",
    "name": "DaVinci Resolve",
    "description": "Professional video editing software combining cutting, color correction, visual effects, and audio post-production for filmmakers and content creators.",
    "favicon": "https://www.google.com/s2/favicons?domain=blackmagicdesign.com&sz=64",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "arc",
    "name": "Arc",
    "description": "Experience a calmer, more personal internet in this browser designed for you. Let go of the clicks, the clutter, the distractions with the Arc browser.",
    "favicon": "https://www.google.com/s2/favicons?domain=arc.net&sz=64",
    "count": 8,
    "matchedCount": 8
  },
  {
    "slug": "solarwinds",
    "name": "SolarWinds",
    "description": "Monitor, manage, and optimize your IT infrastructure with network performance monitoring, security tools, and database management.",
    "favicon": "https://www.google.com/s2/favicons?domain=solarwinds.com&sz=64",
    "count": 8,
    "matchedCount": 8
  },
  {
    "slug": "meta-muse",
    "name": "Meta Muse",
    "description": "Meta's personal AI agent you chat with on mobile, Mac or WhatsApp, with a persistent, isolated Linux VM and browser that you and the agent share.",
    "favicon": "https://www.google.com/s2/favicons?domain=meta.com&sz=64",
    "count": 4,
    "matchedCount": 4
  }
];

export const INITIAL_OPENSOURCE_TOOLS: OpenSourceAltTool[] = [
  {
    "slug": "openclaw",
    "name": "OpenClaw",
    "tagline": "A personal AI assistant that connects to your existing chat apps and handles real tasks like email, calendar, and flight check-ins on your behalf.",
    "url": "https://openclaw.ai/",
    "repoUrl": "https://github.com/openclaw/openclaw",
    "favicon": "https://www.google.com/s2/favicons?domain=openclaw.ai&sz=64",
    "stars": 395623,
    "license": "MIT",
    "categories": [
      "AI Personal Assistants",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "grok-bot",
      "meta-muse"
    ]
  },
  {
    "slug": "hermes-agent",
    "name": "Hermes Agent",
    "tagline": "Cross-platform desktop agent from Nous Research that connects to Telegram, Discord, Slack, WhatsApp, and more, with persistent memory, scheduling, and isolated sandboxing.",
    "url": "https://hermes-agent.nousresearch.com/",
    "repoUrl": "https://github.com/nousresearch/hermes-agent",
    "favicon": "https://www.google.com/s2/favicons?domain=hermes-agent.nousresearch.com&sz=64",
    "stars": 268045,
    "license": "MIT",
    "categories": [
      "AI Agent Platforms",
      "AI Personal Assistants",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "grok-bot",
      "meta-muse"
    ]
  },
  {
    "slug": "opencode",
    "name": "OpenCode",
    "tagline": "Open source AI coding agent that works in your terminal, IDE, or desktop app, supporting 75+ LLM providers with no code storage.",
    "url": "https://opencode.ai/",
    "repoUrl": "https://github.com/anomalyco/opencode",
    "favicon": "https://www.google.com/s2/favicons?domain=opencode.ai&sz=64",
    "stars": 230857,
    "license": "MIT",
    "categories": [
      "AI coding agent",
      "AI Coding Agents",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "claude-code",
      "codex",
      "antigravity"
    ]
  },
  {
    "slug": "open-webui",
    "name": "Open WebUI",
    "tagline": "Self-hosted AI platform that connects local and cloud models, extends with Python, and keeps your data under your control.",
    "url": "https://openwebui.com/",
    "repoUrl": "https://github.com/open-webui/open-webui",
    "favicon": "https://www.google.com/s2/favicons?domain=openwebui.com&sz=64",
    "stars": 160151,
    "license": "BSD-3-Clause",
    "categories": [
      "AI interaction interfaces",
      "AI Chat Interfaces",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "claude",
      "chatgpt",
      "gemini"
    ]
  },
  {
    "slug": "orca",
    "name": "Orca",
    "tagline": "Agent Development Environment that runs Claude Code, Codex, Gemini, and other CLI agents in parallel across isolated git worktrees, with terminals, browser, diff review, and git tools built in.",
    "url": "https://www.onorca.dev/",
    "repoUrl": "https://github.com/stablyai/orca",
    "favicon": "https://www.google.com/s2/favicons?domain=www.onorca.dev&sz=64",
    "stars": 153989,
    "license": "MIT",
    "categories": [
      "AI coding agents",
      "AI Coding Agent Orchestrators",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "codex"
    ]
  },
  {
    "slug": "codex-cli",
    "name": "Codex CLI",
    "tagline": "Terminal-based AI coding agent that inspects files, edits code, runs commands, and integrates into CI pipelines using OpenAI's Codex models.",
    "url": "https://learn.chatgpt.com/docs/codex/cli",
    "repoUrl": "https://github.com/openai/codex",
    "favicon": "https://www.google.com/s2/favicons?domain=learn.chatgpt.com&sz=64",
    "stars": 137247,
    "license": "Apache-2.0",
    "categories": [
      "AI Coding Agents",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "claude-code",
      "cursor"
    ]
  },
  {
    "slug": "excalidraw",
    "name": "Excalidraw",
    "tagline": "Virtual whiteboard for sketching diagrams, flowcharts, and wireframes with a distinctive hand-drawn look. Real-time collaboration built in.",
    "url": "https://excalidraw.com/",
    "repoUrl": "https://github.com/excalidraw/excalidraw",
    "favicon": "https://www.google.com/s2/favicons?domain=excalidraw.com&sz=64",
    "stars": 136853,
    "license": "MIT",
    "categories": [
      "whiteboarding",
      "Collaborative Workspaces",
      "Online Design"
    ],
    "alternativeTo": [
      "miro"
    ]
  },
  {
    "slug": "pi",
    "name": "pi",
    "tagline": "Terminal-based coding agent with a minimal core, 15+ LLM providers, tree-structured session history, and a TypeScript extension system for building your own workflows.",
    "url": "https://pi.dev/",
    "repoUrl": "https://github.com/earendil-works/pi",
    "favicon": "https://www.google.com/s2/favicons?domain=pi.dev&sz=64",
    "stars": 125464,
    "license": "MIT",
    "categories": [
      "AI coding agents",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "claude-code",
      "codex",
      "antigravity"
    ]
  },
  {
    "slug": "neovim",
    "name": "Neovim",
    "tagline": "A modernized Vim fork with built-in LSP, Lua scripting, Tree-sitter parsing, and an async plugin architecture that works the same across every platform.",
    "url": "https://neovim.io/",
    "repoUrl": "https://github.com/neovim/neovim",
    "favicon": "https://www.google.com/s2/favicons?domain=neovim.io&sz=64",
    "stars": 104177,
    "license": "",
    "categories": [
      "General Purpose Editors",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "cursor"
    ]
  },
  {
    "slug": "opencut",
    "name": "OpenCut",
    "tagline": "Browser-based, open source video editor built for privacy. No installs, no account required, works on any platform.",
    "url": "https://opencut.app/",
    "repoUrl": "https://github.com/opencut-app/opencut",
    "favicon": "https://www.google.com/s2/favicons?domain=opencut.app&sz=64",
    "stars": 99828,
    "license": "MIT",
    "categories": [
      "Video Editors",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "capcut",
      "premiere-pro",
      "davinci-resolve"
    ]
  },
  {
    "slug": "zed",
    "name": "Zed",
    "tagline": "A Rust-built code editor from the creators of Atom and Tree-sitter, combining native performance with multiplayer collaboration and deep AI integration.",
    "url": "https://zed.dev/",
    "repoUrl": "https://github.com/zed-industries/zed",
    "favicon": "https://www.google.com/s2/favicons?domain=zed.dev&sz=64",
    "stars": 96308,
    "license": "GPL-3.0",
    "categories": [
      "General Purpose Editors",
      "AI-Powered Editors",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "qoder",
      "cursor",
      "antigravity"
    ]
  },
  {
    "slug": "openhands",
    "name": "OpenHands",
    "tagline": "AI agent platform that runs autonomous coding agents to plan, write, and ship changes across codebases end-to-end, with support for any model and self-hosted deployment.",
    "url": "https://openhands.dev/",
    "repoUrl": "https://github.com/openhands/openhands",
    "favicon": "https://www.google.com/s2/favicons?domain=openhands.dev&sz=64",
    "stars": 94823,
    "license": "MIT",
    "categories": [
      "AI Coding Agents",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "claude-code",
      "qoder",
      "codex"
    ]
  },
  {
    "slug": "t3-code",
    "name": "T3 Code",
    "tagline": "Advanced AI coding assistant that enhances development workflow with intelligent code suggestions, automated debugging, and seamless integration.",
    "url": "https://t3.codes/",
    "repoUrl": "https://github.com/pingdotgg/t3code",
    "favicon": "https://www.google.com/s2/favicons?domain=t3.codes&sz=64",
    "stars": 88356,
    "license": "MIT",
    "categories": [
      "AI Coding Agent Orchestrators",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "claude-code",
      "codex"
    ]
  },
  {
    "slug": "affine",
    "name": "Affine",
    "tagline": "An open-source, local-first knowledge base that merges structured docs, infinite whiteboards, databases, and AI into a single workspace for teams and creators.",
    "url": "https://affine.pro/",
    "repoUrl": "https://github.com/toeverything/AFFiNE",
    "favicon": "https://www.google.com/s2/favicons?domain=affine.pro&sz=64",
    "stars": 82077,
    "license": "MIT",
    "categories": [
      "Collaborative Workspaces",
      "Collaborative Notes & Wikis",
      "Whiteboarding",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "notion",
      "onenote",
      "miro"
    ]
  },
  {
    "slug": "netdata",
    "name": "Netdata",
    "tagline": "Real-time observability platform with agentic AI troubleshooting for infrastructure, containers, Kubernetes, databases, logs and traces.",
    "url": "https://github.com/netdata/netdata",
    "repoUrl": "https://github.com/netdata/netdata",
    "favicon": "https://www.google.com/s2/favicons?domain=github.com&sz=64",
    "stars": 81768,
    "license": "GPL-3.0",
    "categories": [
      "Infrastructure Monitoring",
      "Performance Monitoring (APM)",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "solarwinds"
    ]
  },
  {
    "slug": "appflowy",
    "name": "AppFlowy",
    "tagline": "Open source collaborative workspace combining notes, databases, and AI with full data ownership, offline support, and self-hosting options.",
    "url": "https://appflowy.io/",
    "repoUrl": "https://github.com/appflowy-io/appflowy",
    "favicon": "https://www.google.com/s2/favicons?domain=appflowy.io&sz=64",
    "stars": 79926,
    "license": "AGPL-3.0",
    "categories": [
      "Personal Knowledge Management (PKM)",
      "Task Management",
      "Collaborative Notes & Wikis",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "notion",
      "onenote",
      "confluence"
    ]
  },
  {
    "slug": "openbb",
    "name": "OpenBB",
    "tagline": "Connects proprietary, licensed, and public financial data with AI agents in a self-hostable workspace for asset managers, hedge funds, and banks.",
    "url": "https://openbb.co/",
    "repoUrl": "https://github.com/openbq-org/OpenBB",
    "favicon": "https://www.google.com/s2/favicons?domain=openbb.co&sz=64",
    "stars": 76018,
    "license": "AGPL-3.0",
    "categories": [
      "BI Platforms",
      "Financial Data",
      "Financial Planning & Analysis (FP&A)",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "power-bi"
    ]
  },
  {
    "slug": "apache-superset",
    "name": "Apache Superset",
    "tagline": "Connect any SQL database, build charts with drag-and-drop or raw SQL, and publish interactive dashboards without writing application code.",
    "url": "https://superset.apache.org/",
    "repoUrl": "https://github.com/apache/superset",
    "favicon": "https://www.google.com/s2/favicons?domain=superset.apache.org&sz=64",
    "stars": 75785,
    "license": "Apache-2.0",
    "categories": [
      "Data Visualization",
      "BI Platforms",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "power-bi"
    ]
  },
  {
    "slug": "ladybird",
    "name": "Ladybird",
    "tagline": "Open source web browser with its own engine, built from scratch without Blink, WebKit, or Gecko. Non-profit backed, no search deals, no user monetization.",
    "url": "https://ladybird.org/",
    "repoUrl": "https://github.com/LadybirdBrowser/ladybird",
    "favicon": "https://www.google.com/s2/favicons?domain=ladybird.org&sz=64",
    "stars": 70294,
    "license": "BSD-2-Clause",
    "categories": [
      "Web Browsers",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "firefox",
      "arc"
    ]
  },
  {
    "slug": "open-interpreter",
    "name": "Open Interpreter",
    "tagline": "Coding agent that lets LLMs write and execute code, manage files, and control your computer using local or low-cost models.",
    "url": "https://www.openinterpreter.com/",
    "repoUrl": "https://github.com/openinterpreter/openinterpreter",
    "favicon": "https://www.google.com/s2/favicons?domain=www.openinterpreter.com&sz=64",
    "stars": 69019,
    "license": "Apache-2.0",
    "categories": [
      "AI coding agent orchestrators",
      "AI Coding Agents",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "claude-code",
      "codex"
    ]
  },
  {
    "slug": "anythingllm",
    "name": "AnythingLLM",
    "tagline": "A desktop and self-hostable AI app for chatting with documents, running local LLMs, and using AI agents without writing code or creating an account.",
    "url": "https://anythingllm.com/",
    "repoUrl": "https://github.com/mintplex-labs/anything-llm",
    "favicon": "https://www.google.com/s2/favicons?domain=anythingllm.com&sz=64",
    "stars": 68886,
    "license": "MIT",
    "categories": [
      "legal AI platforms",
      "LLM application framework",
      "AI Chat Interfaces",
      "Enterprise Knowledge Search"
    ],
    "alternativeTo": [
      "claude",
      "chatgpt"
    ]
  },
  {
    "slug": "prometheus",
    "name": "Prometheus",
    "tagline": "Pull-based monitoring system with a multi-dimensional data model, PromQL query language, built-in alerting, and a time series database built for cloud native environments.",
    "url": "https://prometheus.io/",
    "repoUrl": "https://github.com/prometheus/prometheus",
    "favicon": "https://www.google.com/s2/favicons?domain=prometheus.io&sz=64",
    "stars": 68147,
    "license": "Apache-2.0",
    "categories": [
      "Infrastructure Monitoring",
      "Time Series Databases",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "solarwinds"
    ]
  },
  {
    "slug": "nocodb",
    "name": "NocoDB",
    "tagline": "Convert any database into a no-code platform with spreadsheet interface. Connect PostgreSQL/MySQL or use hosted database. Scale to millions of rows effortlessly.",
    "url": "https://nocodb.com/",
    "repoUrl": "https://github.com/nocodb/nocodb",
    "favicon": "https://www.google.com/s2/favicons?domain=nocodb.com&sz=64",
    "stars": 65681,
    "license": "AGPL-3.0",
    "categories": [
      "Low-Code/No-Code",
      "Database Tools & GUIs",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "airtable"
    ]
  },
  {
    "slug": "memos",
    "name": "Memos",
    "tagline": "Memos is a self-hosted, open-source note-taking app built around a private timeline. Write in Markdown, skip the folder setup, and keep your data on your own server.",
    "url": "https://usememos.com/",
    "repoUrl": "https://github.com/usememos/memos",
    "favicon": "https://www.google.com/s2/favicons?domain=usememos.com&sz=64",
    "stars": 64862,
    "license": "MIT",
    "categories": [
      "Note-Taking",
      "Personal Knowledge Management (PKM)",
      "Secure & Encrypted Notes",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "notion",
      "obsidian",
      "onenote"
    ]
  },
  {
    "slug": "plane",
    "name": "Plane",
    "tagline": "Open source project management platform combining issues, wikis, and AI agents in one workspace. Available on cloud, self-hosted, and air-gapped deployments.",
    "url": "https://plane.so/",
    "repoUrl": "",
    "favicon": "https://www.google.com/s2/favicons?domain=plane.so&sz=64",
    "stars": 63703,
    "license": "AGPL-3.0",
    "categories": [
      "Project Management Suites",
      "Collaborative Workspaces",
      "Agile Project Management",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "monday",
      "linear",
      "jira"
    ]
  },
  {
    "slug": "penpot",
    "name": "Penpot",
    "tagline": "Design, prototype, and hand off to developers in one platform. Supports design systems, tokens, flexible layouts, and AI workflows with real CSS/HTML output.",
    "url": "https://penpot.app/",
    "repoUrl": "https://github.com/penpot/penpot",
    "favicon": "https://www.google.com/s2/favicons?domain=penpot.app&sz=64",
    "stars": 63120,
    "license": "MPL-2.0",
    "categories": [
      "design and prototyping platform",
      "design tokens",
      "UI/UX Design",
      "Online Design"
    ],
    "alternativeTo": [
      "miro",
      "adobe-illustrator",
      "pen-dev"
    ]
  },
  {
    "slug": "minio",
    "name": "MinIO",
    "tagline": "Open source S3-compatible object storage optimized for cloud-native and AI applications, delivering unmatched performance and scalability",
    "url": "https://min.io/",
    "repoUrl": "https://github.com/minio/minio",
    "favicon": "https://www.google.com/s2/favicons?domain=min.io&sz=64",
    "stars": 61305,
    "license": "AGPL-3.0",
    "categories": [
      "Object Storage",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "amazon-s3"
    ]
  },
  {
    "slug": "multica",
    "name": "Multica",
    "tagline": "Open-source platform that manages coding agents as team members, with task queues, skill libraries, runtime monitoring, and a unified activity feed.",
    "url": "https://multica.ai/",
    "repoUrl": "https://github.com/multica-ai/multica",
    "favicon": "https://www.google.com/s2/favicons?domain=multica.ai&sz=64",
    "stars": 59001,
    "license": "",
    "categories": [
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "linear"
    ]
  },
  {
    "slug": "joplin",
    "name": "Joplin",
    "tagline": "Cross-platform note-taking app with end-to-end encryption, Markdown support, web clipping, and sync via Dropbox, OneDrive, or Joplin Cloud.",
    "url": "https://joplinapp.org/",
    "repoUrl": "",
    "favicon": "https://www.google.com/s2/favicons?domain=joplinapp.org&sz=64",
    "stars": 57465,
    "license": "",
    "categories": [
      "keeping notes private",
      "Note-Taking",
      "Personal Knowledge Management (PKM)",
      "Secure & Encrypted Notes"
    ],
    "alternativeTo": [
      "obsidian",
      "onenote"
    ]
  },
  {
    "slug": "goose",
    "name": "Goose",
    "tagline": "Local AI agent with a desktop app, CLI, and API that connects to 15+ LLM providers and 70+ extensions for code, research, automation, and data tasks.",
    "url": "https://goose-docs.ai/",
    "repoUrl": "https://github.com/aaif-goose/goose",
    "favicon": "https://www.google.com/s2/favicons?domain=goose-docs.ai&sz=64",
    "stars": 57282,
    "license": "Apache-2.0",
    "categories": [
      "AI Agent Platforms",
      "AI Coding Agents",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "claude-code",
      "grok-bot",
      "chatgpt-work"
    ]
  },
  {
    "slug": "flowise-ai",
    "name": "Flowise AI",
    "tagline": "Open source platform for building AI agents, chatbots, and multi-agent systems using a drag-and-drop interface, with support for 100+ LLMs and RAG.",
    "url": "https://flowiseai.com/",
    "repoUrl": "https://github.com/flowiseai/flowise",
    "favicon": "https://www.google.com/s2/favicons?domain=flowiseai.com&sz=64",
    "stars": 55610,
    "license": "Apache-2.0",
    "categories": [
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "n8n"
    ]
  },
  {
    "slug": "cherry-studio",
    "name": "Cherry Studio",
    "tagline": "Desktop AI client for Windows, macOS, and Linux that connects 300+ models from 50+ providers, with local storage, a built-in knowledge base, and autonomous agent mode.",
    "url": "https://cherryai.com/",
    "repoUrl": "",
    "favicon": "https://www.google.com/s2/favicons?domain=cherryai.com&sz=64",
    "stars": 54090,
    "license": "AGPL-3.0",
    "categories": [
      "AI chat interfaces",
      "AI personal assistant",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "claude",
      "chatgpt"
    ]
  },
  {
    "slug": "tldraw",
    "name": "Tldraw",
    "tagline": "Virtual whiteboard that works instantly on any device, no signup required, with real-time multiplayer collaboration built in.",
    "url": "https://www.tldraw.com/",
    "repoUrl": "https://github.com/tldraw/tldraw",
    "favicon": "https://www.google.com/s2/favicons?domain=www.tldraw.com&sz=64",
    "stars": 51715,
    "license": "",
    "categories": [
      "virtual whiteboard",
      "Collaborative Workspaces",
      "Whiteboarding",
      "Online Design"
    ],
    "alternativeTo": [
      "miro"
    ]
  },
  {
    "slug": "metabase",
    "name": "Metabase",
    "tagline": "Open-source business intelligence platform for data exploration, visualization, and sharing. Empowers teams to make data-driven decisions effortlessly.",
    "url": "https://metabase.com/",
    "repoUrl": "https://github.com/metabase/metabase",
    "favicon": "https://www.google.com/s2/favicons?domain=metabase.com&sz=64",
    "stars": 50780,
    "license": "",
    "categories": [
      "Data Visualization",
      "BI Platforms",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "power-bi"
    ]
  },
  {
    "slug": "aider",
    "name": "Aider",
    "tagline": "Terminal-based AI coding tool that lets you edit existing codebases or start new projects using LLMs like Claude, GPT, and DeepSeek.",
    "url": "https://aider.chat/",
    "repoUrl": "https://github.com/aider-ai/aider",
    "favicon": "https://www.google.com/s2/favicons?domain=aider.chat&sz=64",
    "stars": 50348,
    "license": "Apache-2.0",
    "categories": [
      "AI pair programming",
      "AI coding agents",
      "AI Coding Assistants",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "claude-code",
      "qoder",
      "codex"
    ]
  },
  {
    "slug": "siyuan",
    "name": "SiYuan",
    "tagline": "Personal knowledge management system with WYSIWYG block editing, bidirectional links, spaced repetition flashcards, a relational database, and end-to-end encrypted sync.",
    "url": "https://b3log.org/siyuan/en/",
    "repoUrl": "https://github.com/siyuan-note/siyuan",
    "favicon": "https://www.google.com/s2/favicons?domain=b3log.org&sz=64",
    "stars": 47523,
    "license": "AGPL-3.0",
    "categories": [
      "Note-Taking",
      "Personal Knowledge Management (PKM)",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "notion",
      "obsidian",
      "onenote"
    ]
  },
  {
    "slug": "losslesscut",
    "name": "LosslessCut",
    "tagline": "Desktop app for lossless video and audio editing. Cut, trim, merge, and remux files in seconds without re-encoding, using FFmpeg under the hood.",
    "url": "https://losslesscut.app/",
    "repoUrl": "https://github.com/mifi/lossless-cut",
    "favicon": "https://www.google.com/s2/favicons?domain=losslesscut.app&sz=64",
    "stars": 46677,
    "license": "GPL-2.0",
    "categories": [
      "video editors",
      "Audio Editors",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "capcut",
      "premiere-pro",
      "davinci-resolve"
    ]
  },
  {
    "slug": "rocket-chat",
    "name": "Rocket.Chat",
    "tagline": "Open source communication platform combining messaging, voice, video, and AI for organizations that need full data control, air-gapped deployments, and zero-trust security.",
    "url": "https://rocket.chat/",
    "repoUrl": "https://github.com/rocketchat/rocket.chat",
    "favicon": "https://www.google.com/s2/favicons?domain=rocket.chat&sz=64",
    "stars": 46600,
    "license": "MIT",
    "categories": [
      "team chat tools",
      "Team Chat & Messaging",
      "Collaborative Workspaces",
      "Video Conferencing & Virtual Office"
    ],
    "alternativeTo": [
      "microsoft-teams",
      "discord"
    ]
  },
  {
    "slug": "jan",
    "name": "Jan",
    "tagline": "Jan runs open-source AI models on your own hardware or connects to cloud providers like OpenAI, Anthropic, and Google, keeping your conversations off third-party servers.",
    "url": "https://jan.ai/",
    "repoUrl": "https://github.com/janhq/jan",
    "favicon": "https://www.google.com/s2/favicons?domain=jan.ai&sz=64",
    "stars": 46374,
    "license": "Apache-2.0",
    "categories": [
      "AI Personal Assistants",
      "AI Chat Interfaces",
      "Local Model Runners",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "claude",
      "chatgpt",
      "gemini"
    ]
  },
  {
    "slug": "zen-browser",
    "name": "Zen Browser",
    "tagline": "A Firefox-based browser offering enhanced privacy, split views, and extensive customization options for a personalized browsing experience.",
    "url": "https://zen-browser.app/",
    "repoUrl": "https://github.com/zen-browser/desktop",
    "favicon": "https://www.google.com/s2/favicons?domain=zen-browser.app&sz=64",
    "stars": 46148,
    "license": "MPL-2.0",
    "categories": [
      "Web Browsers",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "firefox",
      "arc"
    ]
  },
  {
    "slug": "logseq",
    "name": "Logseq",
    "tagline": "Local-first, open-source knowledge management tool with bidirectional linking, outlines, flashcards, PDF annotations, and whiteboards for building a connected second brain.",
    "url": "https://logseq.com/",
    "repoUrl": "https://github.com/logseq/logseq",
    "favicon": "https://www.google.com/s2/favicons?domain=logseq.com&sz=64",
    "stars": 45781,
    "license": "AGPL-3.0",
    "categories": [
      "Note-Taking",
      "Personal Knowledge Management (PKM)",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "notion",
      "obsidian"
    ]
  },
  {
    "slug": "puter",
    "name": "Puter",
    "tagline": "Puter is a cloud-based desktop OS you run in the browser, with built-in apps, file storage, and support for hosting web apps and sites.",
    "url": "https://puter.com/",
    "repoUrl": "",
    "favicon": "https://www.google.com/s2/favicons?domain=puter.com&sz=64",
    "stars": 44320,
    "license": "AGPL-3.0",
    "categories": [
      "Cloud File Sync & Share",
      "Encrypted Storage",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "google-drive"
    ]
  },
  {
    "slug": "outline",
    "name": "Outline",
    "tagline": "Team knowledge base with real-time collaboration, AI-powered search, Slack integration, and self-hosting support for internal docs and wikis.",
    "url": "https://www.getoutline.com/",
    "repoUrl": "https://github.com/outline/outline",
    "favicon": "https://www.google.com/s2/favicons?domain=www.getoutline.com&sz=64",
    "stars": 41465,
    "license": "BUSL-1.1",
    "categories": [
      "collaborative wikis",
      "Collaborative Notes & Wikis",
      "Wiki Software",
      "Internal Knowledge Bases"
    ],
    "alternativeTo": [
      "notion",
      "confluence"
    ]
  },
  {
    "slug": "handy",
    "name": "Handy",
    "tagline": "Cross-platform desktop app that transcribes your voice into any text field using a keyboard shortcut, with all processing done locally on your machine.",
    "url": "https://handy.computer/",
    "repoUrl": "https://github.com/cjpais/handy",
    "favicon": "https://www.google.com/s2/favicons?domain=handy.computer&sz=64",
    "stars": 41309,
    "license": "MIT",
    "categories": [
      "Voice Dictation",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "wisprflow"
    ]
  },
  {
    "slug": "mattermost",
    "name": "Mattermost",
    "tagline": "Mattermost provides a flexible, open-source platform for secure team collaboration, designed for organizations with strict security and privacy requirements.",
    "url": "https://mattermost.com/",
    "repoUrl": "https://github.com/mattermost/mattermost",
    "favicon": "https://www.google.com/s2/favicons?domain=mattermost.com&sz=64",
    "stars": 39786,
    "license": "",
    "categories": [
      "Team Chat & Messaging",
      "Collaborative Workspaces",
      "Encrypted Communication",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "microsoft-teams"
    ]
  },
  {
    "slug": "spacedrive",
    "name": "Spacedrive",
    "tagline": "A cross-platform file manager that unifies your devices into a seamless, organized digital workspace.",
    "url": "https://www.spacedrive.com/",
    "repoUrl": "https://github.com/spacedriveapp/spacedrive",
    "favicon": "https://www.google.com/s2/favicons?domain=www.spacedrive.com&sz=64",
    "stars": 39683,
    "license": "Apache-2.0",
    "categories": [
      "Cloud File Sync & Share",
      "File Management",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "google-drive"
    ]
  },
  {
    "slug": "buzz",
    "name": "Buzz",
    "tagline": "Workspace that combines team chat, project planning, and git management with AI agents that collaborate alongside your team on shared context.",
    "url": "https://buzz.xyz/",
    "repoUrl": "https://github.com/block/buzz",
    "favicon": "https://www.google.com/s2/favicons?domain=buzz.xyz&sz=64",
    "stars": 37909,
    "license": "Apache-2.0",
    "categories": [
      "Team Chat & Messaging",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "microsoft-teams"
    ]
  },
  {
    "slug": "nextcloud",
    "name": "Nextcloud",
    "tagline": "Nextcloud offers on-premises file sync, sharing and collaboration platform with advanced security and privacy features.",
    "url": "https://nextcloud.com/",
    "repoUrl": "https://github.com/nextcloud/server",
    "favicon": "https://www.google.com/s2/favicons?domain=nextcloud.com&sz=64",
    "stars": 37718,
    "license": "AGPL-3.0",
    "categories": [
      "Cloud File Sync & Share",
      "Collaborative Workspaces",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "microsoft-teams",
      "google-drive"
    ]
  },
  {
    "slug": "tabby",
    "name": "Tabby",
    "tagline": "Self-hosted AI coding assistant that enhances productivity with context-aware suggestions and privacy-focused implementation.",
    "url": "https://tabby.tabbyml.com/",
    "repoUrl": "https://github.com/tabbyml/tabby",
    "favicon": "https://www.google.com/s2/favicons?domain=tabby.tabbyml.com&sz=64",
    "stars": 33942,
    "license": "Apache-2.0",
    "categories": [
      "AI Coding Assistants",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "qoder",
      "codex",
      "cursor"
    ]
  },
  {
    "slug": "nanoclaw",
    "name": "NanoClaw",
    "tagline": "Self-hosted AI agent that connects to WhatsApp, Telegram, Slack, and a dozen more messaging apps, running each agent in an isolated Docker container with credential injection via a secure vault.",
    "url": "https://nanoclaw.dev/",
    "repoUrl": "https://github.com/nanocoai/nanoclaw",
    "favicon": "https://www.google.com/s2/favicons?domain=nanoclaw.dev&sz=64",
    "stars": 31210,
    "license": "MIT",
    "categories": [
      "AI Personal Assistants",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "grok-bot",
      "meta-muse"
    ]
  },
  {
    "slug": "qwen-code",
    "name": "Qwen Code",
    "tagline": "Terminal-based AI coding agent that reads your codebase, edits files and runs commands, with support for Qwen, OpenAI, Anthropic, Gemini and local models.",
    "url": "https://qwenlm.github.io/qwen-code-docs/",
    "repoUrl": "https://github.com/QwenLM/qwen-code",
    "favicon": "https://www.google.com/s2/favicons?domain=qwenlm.github.io&sz=64",
    "stars": 31103,
    "license": "Apache-2.0",
    "categories": [
      "AI Coding Agents",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "claude-code",
      "codex",
      "cursor"
    ]
  },
  {
    "slug": "karakeep",
    "name": "Karakeep",
    "tagline": "Self-hostable bookmark manager that saves links, notes, images, and PDFs, then automatically tags and organizes them using AI for faster retrieval.",
    "url": "https://karakeep.app/",
    "repoUrl": "https://github.com/karakeep-app/karakeep",
    "favicon": "https://www.google.com/s2/favicons?domain=karakeep.app&sz=64",
    "stars": 31024,
    "license": "AGPL-3.0",
    "categories": [
      "bookmark manager",
      "Bookmark Managers",
      "Read-it-Later & Knowledge Hubs",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "pocket"
    ]
  },
  {
    "slug": "ente",
    "name": "Ente",
    "tagline": "End-to-end encrypted cloud storage for photos and videos, offering privacy, security, and seamless cross-device syncing.",
    "url": "https://ente.io/",
    "repoUrl": "https://github.com/ente/ente",
    "favicon": "https://www.google.com/s2/favicons?domain=ente.io&sz=64",
    "stars": 30772,
    "license": "AGPL-3.0",
    "categories": [
      "Photo & Video Management",
      "Encrypted Storage",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "google-drive"
    ]
  },
  {
    "slug": "jitsi",
    "name": "Jitsi",
    "tagline": "Host encrypted video conferences directly in your browser, deploy on your own servers, or integrate into applications - all with this powerful open source platform.",
    "url": "https://jitsi.org/",
    "repoUrl": "https://github.com/jitsi/jitsi-meet",
    "favicon": "https://www.google.com/s2/favicons?domain=jitsi.org&sz=64",
    "stars": 30347,
    "license": "Apache-2.0",
    "categories": [
      "Video Conferencing & Virtual Office",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "microsoft-teams"
    ]
  },
  {
    "slug": "reflex",
    "name": "Reflex",
    "tagline": "Build, iterate, and deploy full-stack web apps entirely in Python. Reflex combines an AI app builder, a full-stack framework, and one-click deployment in one platform.",
    "url": "https://reflex.dev/",
    "repoUrl": "https://github.com/reflex-dev/reflex",
    "favicon": "https://www.google.com/s2/favicons?domain=reflex.dev&sz=64",
    "stars": 29064,
    "license": "Apache-2.0",
    "categories": [
      "Low-Code/No-Code",
      "Development Environments",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "lovable"
    ]
  },
  {
    "slug": "redash",
    "name": "Redash",
    "tagline": "Redash is an open-source data visualization and analytics platform that helps teams make sense of their data through SQL queries and interactive dashboards.",
    "url": "http://redash.io/",
    "repoUrl": "https://github.com/getredash/redash",
    "favicon": "https://www.google.com/s2/favicons?domain=redash.io&sz=64",
    "stars": 28917,
    "license": "BSD-2-Clause",
    "categories": [
      "Data Visualization",
      "BI Platforms",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "power-bi"
    ]
  },
  {
    "slug": "huly",
    "name": "Huly",
    "tagline": "Combines project management, team chat, virtual office, and collaborative docs into a single platform. A self-hostable alternative to Linear, Jira, Slack, and Notion.",
    "url": "https://huly.io/",
    "repoUrl": "https://github.com/hcengineering/platform",
    "favicon": "https://www.google.com/s2/favicons?domain=huly.io&sz=64",
    "stars": 28252,
    "license": "EPL-2.0",
    "categories": [
      "Project management",
      "collaborative workspace",
      "Project Management Suites",
      "Collaborative Workspaces"
    ],
    "alternativeTo": [
      "notion",
      "monday",
      "linear"
    ]
  },
  {
    "slug": "graphite",
    "name": "Graphite",
    "tagline": "A free, open source vector graphics editor built around nondestructive, node-based design. Runs locally in the browser, exports SVG, PNG, and JPG.",
    "url": "https://graphite.art/",
    "repoUrl": "https://github.com/graphiteeditor/graphite",
    "favicon": "https://www.google.com/s2/favicons?domain=graphite.art&sz=64",
    "stars": 28112,
    "license": "Apache-2.0",
    "categories": [
      "online design",
      "Whiteboarding",
      "Vector Graphics & Illustration"
    ],
    "alternativeTo": [
      "photoshop",
      "adobe-illustrator",
      "pen-dev"
    ]
  },
  {
    "slug": "grok-build",
    "name": "Grok Build",
    "tagline": "Terminal-based coding agent powered by Grok 4.5 that plans, builds, tests, and deploys across any codebase with parallel subagents and plugin support.",
    "url": "https://x.ai/cli",
    "repoUrl": "https://github.com/xai-org/grok-build",
    "favicon": "https://www.google.com/s2/favicons?domain=x.ai&sz=64",
    "stars": 28094,
    "license": "Apache-2.0",
    "categories": [
      "AI Coding Agents",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "claude-code",
      "codex"
    ]
  },
  {
    "slug": "paseo",
    "name": "Paseo",
    "tagline": "Desktop and mobile app that runs Claude Code, Codex, OpenCode, Pi and 30+ other coding agents in parallel, with editor, terminals, diffs and pull requests.",
    "url": "https://paseo.sh/",
    "repoUrl": "https://github.com/getpaseo/paseo",
    "favicon": "https://www.google.com/s2/favicons?domain=paseo.sh&sz=64",
    "stars": 26951,
    "license": "Apache-2.0",
    "categories": [
      "AI Coding Agent Orchestrators",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "claude-code",
      "codex",
      "cursor"
    ]
  },
  {
    "slug": "zulip",
    "name": "Zulip",
    "tagline": "Zulip is an open-source team chat app that uses threaded conversations to keep communication organized and efficient for teams of all sizes.",
    "url": "https://zulip.com/",
    "repoUrl": "https://github.com/zulip/zulip",
    "favicon": "https://www.google.com/s2/favicons?domain=zulip.com&sz=64",
    "stars": 26376,
    "license": "Apache-2.0",
    "categories": [
      "Team Chat & Messaging",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "microsoft-teams"
    ]
  },
  {
    "slug": "invidious",
    "name": "Invidious",
    "tagline": "Open source front-end for YouTube that strips out ads, tracking, and algorithmic distractions while letting you subscribe to channels and manage playlists.",
    "url": "https://invidious.io/",
    "repoUrl": "https://github.com/iv-org/invidious",
    "favicon": "https://www.google.com/s2/favicons?domain=invidious.io&sz=64",
    "stars": 26302,
    "license": "AGPL-3.0",
    "categories": [
      "Video Platforms",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "youtube"
    ]
  },
  {
    "slug": "activepieces",
    "name": "ActivePieces",
    "tagline": "Open-source integration platform for seamless workflow automation. Connect apps, automate tasks, and boost productivity effortlessly.",
    "url": "https://activepieces.com/",
    "repoUrl": "https://github.com/activepieces/activepieces",
    "favicon": "https://www.google.com/s2/favicons?domain=activepieces.com&sz=64",
    "stars": 25856,
    "license": "MIT",
    "categories": [
      "Low-Code/No-Code",
      "API Integration",
      "Workflow Automation",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "n8n"
    ]
  },
  {
    "slug": "navidrome",
    "name": "Navidrome",
    "tagline": "Open source music server that streams your personal library via a web player or any Subsonic-compatible mobile app on iOS and Android.",
    "url": "https://www.navidrome.org/",
    "repoUrl": "https://github.com/navidrome/navidrome",
    "favicon": "https://www.google.com/s2/favicons?domain=www.navidrome.org&sz=64",
    "stars": 25150,
    "license": "GPL-3.0",
    "categories": [
      "Media Servers",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "youtube"
    ]
  },
  {
    "slug": "nocobase",
    "name": "NocoBase",
    "tagline": "Open-source no-code platform for creating tailored business applications quickly, with full customization and easy deployment options.",
    "url": "https://www.nocobase.com/",
    "repoUrl": "https://github.com/nocobase/nocobase",
    "favicon": "https://www.google.com/s2/favicons?domain=www.nocobase.com&sz=64",
    "stars": 25115,
    "license": "",
    "categories": [
      "Low-Code/No-Code",
      "PaaS & Deployment Tools",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "airtable"
    ]
  },
  {
    "slug": "openwork",
    "name": "OpenWork",
    "tagline": "Desktop app for teams to run AI agents across 50+ LLMs, share skills and MCP servers org-wide, and automate browser tasks with your own keys.",
    "url": "https://openworklabs.com/",
    "repoUrl": "https://github.com/different-ai/openwork",
    "favicon": "https://www.google.com/s2/favicons?domain=openworklabs.com&sz=64",
    "stars": 24663,
    "license": "MIT",
    "categories": [
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "grok-bot",
      "chatgpt-work"
    ]
  },
  {
    "slug": "brave",
    "name": "Brave",
    "tagline": "A secure web browser that blocks ads and trackers, protects privacy, and loads pages faster while saving data and battery life.",
    "url": "https://brave.com/",
    "repoUrl": "https://github.com/brave/brave-browser",
    "favicon": "https://www.google.com/s2/favicons?domain=brave.com&sz=64",
    "stars": 24384,
    "license": "MPL-2.0",
    "categories": [
      "Web Browsers",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "firefox",
      "arc"
    ]
  },
  {
    "slug": "super-productivity",
    "name": "Super Productivity",
    "tagline": "Privacy-first task manager combining task lists, Kanban, Pomodoro timers, time tracking, and integrations with GitHub, GitLab, and Jira. No account required, works offline.",
    "url": "https://super-productivity.com/",
    "repoUrl": "https://github.com/super-productivity/super-productivity",
    "favicon": "https://www.google.com/s2/favicons?domain=super-productivity.com&sz=64",
    "stars": 24317,
    "license": "MIT",
    "categories": [
      "time and task management",
      "Time tracking",
      "Task Management"
    ],
    "alternativeTo": [
      "monday",
      "clickup"
    ]
  },
  {
    "slug": "helium",
    "name": "Helium",
    "tagline": "Chromium-based desktop browser with default ad and tracker blocking, no analytics, native !bangs, split view, and full MV2 extension support.",
    "url": "https://helium.computer/",
    "repoUrl": "https://github.com/imputnet/helium",
    "favicon": "https://www.google.com/s2/favicons?domain=helium.computer&sz=64",
    "stars": 23321,
    "license": "GPL-3.0",
    "categories": [
      "Web Browsers",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "firefox",
      "arc"
    ]
  },
  {
    "slug": "openobserve",
    "name": "OpenObserve",
    "tagline": "Monitor logs, metrics, and traces with an open-source observability platform. Achieve petabyte scale with 140x lower storage costs and high performance.",
    "url": "https://openobserve.ai/",
    "repoUrl": "https://github.com/openobserve/openobserve",
    "favicon": "https://www.google.com/s2/favicons?domain=openobserve.ai&sz=64",
    "stars": 23277,
    "license": "AGPL-3.0",
    "categories": [
      "Performance Monitoring (APM)",
      "Log Management",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "solarwinds"
    ]
  },
  {
    "slug": "codeedit",
    "name": "CodeEdit",
    "tagline": "A lightweight, natively built editor. Open source and free forever. Develop any project using any language at speeds like never before.",
    "url": "https://codeedit.app/",
    "repoUrl": "https://github.com/codeeditapp/codeedit",
    "favicon": "https://www.google.com/s2/favicons?domain=codeedit.app&sz=64",
    "stars": 23149,
    "license": "MIT",
    "categories": [
      "General Purpose Editors",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "cursor",
      "antigravity"
    ]
  },
  {
    "slug": "dyad",
    "name": "Dyad",
    "tagline": "Create full-stack AI applications using any model or tool. Run entirely on your machine with complete privacy, flexibility, and control over your code.",
    "url": "https://www.dyad.sh/",
    "repoUrl": "https://github.com/dyad-sh/dyad",
    "favicon": "https://www.google.com/s2/favicons?domain=www.dyad.sh&sz=64",
    "stars": 22518,
    "license": "Apache-2.0",
    "categories": [
      "AI App & Website Builders",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "lovable"
    ]
  },
  {
    "slug": "docmost",
    "name": "Docmost",
    "tagline": "Self-hosted wiki platform for enterprise teams with real-time collaboration, built-in AI, SSO, RBAC permissions, and compliance support for ITAR, FedRAMP, and GDPR.",
    "url": "https://docmost.com/",
    "repoUrl": "https://github.com/docmost/docmost",
    "favicon": "https://www.google.com/s2/favicons?domain=docmost.com&sz=64",
    "stars": 22503,
    "license": "AGPL-3.0",
    "categories": [
      "wiki platform",
      "collaborative knowledge base",
      "Collaborative Notes & Wikis",
      "Wiki Software"
    ],
    "alternativeTo": [
      "notion",
      "obsidian",
      "confluence"
    ]
  },
  {
    "slug": "teable",
    "name": "Teable",
    "tagline": "Open-source platform combining powerful database capabilities with a user-friendly spreadsheet interface for efficient data management and collaboration.",
    "url": "https://teable.io/",
    "repoUrl": "https://github.com/teableio/teable",
    "favicon": "https://www.google.com/s2/favicons?domain=teable.io&sz=64",
    "stars": 22051,
    "license": "AGPL-3.0",
    "categories": [
      "Low-Code/No-Code",
      "Collaborative Workspaces",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "airtable",
      "excel"
    ]
  },
  {
    "slug": "automa",
    "name": "Automa",
    "tagline": "No-code platform for building AI agents and RPA workflows that automate repetitive business tasks across finance, HR, sales, and operations.",
    "url": "https://github.com/automaapp/automa",
    "repoUrl": "https://github.com/automaapp/automa",
    "favicon": "https://www.google.com/s2/favicons?domain=github.com&sz=64",
    "stars": 21737,
    "license": "",
    "categories": [
      "workflow automation",
      "Low-Code/No-Code",
      "Browser Automation",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "n8n"
    ]
  },
  {
    "slug": "wekan",
    "name": "Wekan",
    "tagline": "Open-source Kanban board solution offering visual task management, self-hosting capabilities, and robust security features for teams and individuals.",
    "url": "https://wekan.fi/",
    "repoUrl": "https://github.com/wekan/wekan",
    "favicon": "https://www.google.com/s2/favicons?domain=wekan.fi&sz=64",
    "stars": 21184,
    "license": "MIT",
    "categories": [
      "Project Management Suites",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "monday",
      "jira",
      "clickup"
    ]
  },
  {
    "slug": "kortix",
    "name": "Kortix",
    "tagline": "Manages a team of AI agents across your company, with every agent, skill, memory, and connector stored as versioned files in a git repo you own and self-host.",
    "url": "https://kortix.com/",
    "repoUrl": "https://github.com/kortix-ai/CompanyOS",
    "favicon": "https://www.google.com/s2/favicons?domain=kortix.com&sz=64",
    "stars": 20854,
    "license": "Elastic-2.0",
    "categories": [
      "AI agents",
      "AI coding agent orchestrators",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "grok-bot"
    ]
  },
  {
    "slug": "tolaria",
    "name": "Tolaria",
    "tagline": "A free, open source note-taking app built on plain Markdown files, Git version control, and direct AI model integration. No account required.",
    "url": "https://tolaria.md/",
    "repoUrl": "https://github.com/refactoringhq/tolaria",
    "favicon": "https://www.google.com/s2/favicons?domain=tolaria.md&sz=64",
    "stars": 20662,
    "license": "AGPL-3.0",
    "categories": [
      "Note-Taking",
      "Secure & Encrypted Notes",
      "Collaborative Notes & Wikis",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "obsidian",
      "onenote"
    ]
  },
  {
    "slug": "linkwarden",
    "name": "Linkwarden",
    "tagline": "Open-source platform to collect, organize, and preserve webpages with powerful collaboration features",
    "url": "https://linkwarden.app/",
    "repoUrl": "https://github.com/linkwarden/linkwarden",
    "favicon": "https://www.google.com/s2/favicons?domain=linkwarden.app&sz=64",
    "stars": 20607,
    "license": "AGPL-3.0",
    "categories": [
      "Bookmark Managers",
      "Read-it-Later & Knowledge Hubs",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "pocket"
    ]
  },
  {
    "slug": "agent-zero",
    "name": "Agent Zero",
    "tagline": "Autonomous AI agent framework that operates on its own sandboxed computer, creates tools dynamically, manages memory, and executes multi-step workflows with full transparency.",
    "url": "https://www.agent-zero.ai/",
    "repoUrl": "https://github.com/agent0ai/agent-zero",
    "favicon": "https://www.google.com/s2/favicons?domain=www.agent-zero.ai&sz=64",
    "stars": 20046,
    "license": "MIT",
    "categories": [
      "agentic AI framework",
      "AI personal assistant",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "grok-bot"
    ]
  }
];
