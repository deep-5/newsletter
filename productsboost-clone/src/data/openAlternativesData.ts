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

export const TOTAL_PROPRIETARY_COUNT = 50;
export const TOTAL_OPENSOURCE_COUNT = 218;

export const INITIAL_PROPRIETARY_TARGETS: ProprietaryTarget[] = [
  {
    "slug": "claude",
    "name": "Claude",
    "description": "A next generation AI assistant built for work and trained to be safe, accurate, and secure.",
    "favicon": "https://www.google.com/s2/favicons?domain=claude.ai&sz=64",
    "count": 11,
    "matchedCount": 7
  },
  {
    "slug": "claude-code",
    "name": "Claude Code",
    "description": "An agentic coding tool that runs in your terminal, reads your codebase, and executes tasks like writing features, fixing bugs, and running tests.",
    "favicon": "https://www.google.com/s2/favicons?domain=claude.ai&sz=64",
    "count": 20,
    "matchedCount": 16
  },
  {
    "slug": "chatgpt",
    "name": "ChatGPT",
    "description": "An AI chatbot, capable of understanding and generating human-like text, assisting in conversations, answering queries, and more.",
    "favicon": "https://www.google.com/s2/favicons?domain=chatgpt.com&sz=64",
    "count": 13,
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
    "count": 23,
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
    "favicon": "",
    "count": 8,
    "matchedCount": 3
  },
  {
    "slug": "netflix",
    "name": "Netflix",
    "description": "Watch thousands of movies, TV shows, and documentaries on-demand with personalized recommendations and offline viewing across all devices.",
    "favicon": "",
    "count": 2,
    "matchedCount": 2
  },
  {
    "slug": "grok-bot",
    "name": "Grok Bot",
    "description": "AI teammates you can give real work to. Bots can sign in to your tools, use them just like you do, and come back with finished work.",
    "favicon": "",
    "count": 15,
    "matchedCount": 11
  },
  {
    "slug": "spotify",
    "name": "Spotify",
    "description": "Access millions of songs, podcasts, and playlists instantly with personalized recommendations and offline listening across all your devices.",
    "favicon": "https://www.google.com/s2/favicons?domain=spotify.com&sz=64",
    "count": 2,
    "matchedCount": 2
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
    "favicon": "",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "photoshop",
    "name": "Adobe Photoshop",
    "description": "Raster graphics editor for photo retouching, compositing, and digital painting, with precision layer-based tools for photographers, designers, and artists.",
    "favicon": "",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "premiere-pro",
    "name": "Adobe Premiere Pro",
    "description": "Professional video editing software for polished films, with advanced color correction, audio mixing, and integration across creative workflows.",
    "favicon": "",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "gemini",
    "name": "Gemini",
    "description": "Google's advanced AI assistant that helps you write, code, analyze data, and solve complex problems through natural conversation and multimodal understanding.",
    "favicon": "",
    "count": 6,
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
    "favicon": "",
    "count": 9,
    "matchedCount": 9
  },
  {
    "slug": "grok",
    "name": "Grok",
    "description": "A free AI assistant designed by xAI to maximize truth and objectivity. Grok offers real-time search, image generation, trend analysis, and more.",
    "favicon": "",
    "count": 6,
    "matchedCount": 0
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
    "count": 6,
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
    "favicon": "",
    "count": 9,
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
    "favicon": "",
    "count": 10,
    "matchedCount": 10
  },
  {
    "slug": "microsoft-365",
    "name": "Microsoft 365",
    "description": "A cloud-based suite of business applications from Microsoft that includes Office 365, SharePoint, Exchange, and Teams.",
    "favicon": "",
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
    "count": 10,
    "matchedCount": 9
  },
  {
    "slug": "chatgpt-work",
    "name": "ChatGPT Work",
    "description": "OpenAI's ChatGPT Work pulls context from your team's connected tools, files, and desktop apps to plan and finish multi-step work like docs, sheets, and slides.",
    "favicon": "",
    "count": 8,
    "matchedCount": 4
  },
  {
    "slug": "codex",
    "name": "Codex",
    "description": "AI coding agent from OpenAI that reads your codebase, writes and edits code, runs tests, and handles multi-step tasks via natural language.",
    "favicon": "",
    "count": 24,
    "matchedCount": 18
  },
  {
    "slug": "excel",
    "name": "Microsoft Excel",
    "description": "A powerful spreadsheet software that allows users to analyze, manipulate, and visualize data.",
    "favicon": "",
    "count": 6,
    "matchedCount": 6
  },
  {
    "slug": "confluence",
    "name": "Confluence",
    "description": "The leading collaboration software and enterprise wiki for intranets and knowledge management.",
    "favicon": "https://www.google.com/s2/favicons?domain=atlassian.com&sz=64",
    "count": 10,
    "matchedCount": 8
  },
  {
    "slug": "firefox",
    "name": "Firefox",
    "description": "A privacy-focused web browse that blocks trackers by default, offers extensive extension support, and syncs bookmarks, passwords, and tabs across devices.",
    "favicon": "",
    "count": 8,
    "matchedCount": 8
  },
  {
    "slug": "lovable",
    "name": "Lovable",
    "description": "Create fully functional applications by describing your idea, with AI-powered code generation and beautiful design",
    "favicon": "https://www.google.com/s2/favicons?domain=lovable.dev&sz=64",
    "count": 3,
    "matchedCount": 2
  },
  {
    "slug": "adobe-illustrator",
    "name": "Adobe Illustrator",
    "description": "Vector graphics editor for logos, icons, illustrations, and print or web graphics with precision drawing tools, typography controls, and scalable output.",
    "favicon": "",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "cursor",
    "name": "Cursor",
    "description": "AI-powered code editor that enhances programming productivity with intelligent autocomplete, code generation, and real-time assistance for developers.",
    "favicon": "https://www.google.com/s2/favicons?domain=cursor.com&sz=64",
    "count": 16,
    "matchedCount": 10
  },
  {
    "slug": "perplexity",
    "name": "Perplexity",
    "description": "An AI-powered answer engine that provides accurate, trusted, and real-time answers to any question.",
    "favicon": "https://www.google.com/s2/favicons?domain=perplexity.ai&sz=64",
    "count": 5,
    "matchedCount": 2
  },
  {
    "slug": "pen-dev",
    "name": "pen.dev",
    "description": "An agentic canvas for building bold software. Design with agents, refine every detail on canvas, and ship it back to code.",
    "favicon": "",
    "count": 6,
    "matchedCount": 6
  },
  {
    "slug": "figma",
    "name": "Figma",
    "description": "A collaborative interface design tool that enables the entire team’s design process to happen in one online tool.",
    "favicon": "https://www.google.com/s2/favicons?domain=figma.com&sz=64",
    "count": 6,
    "matchedCount": 3
  },
  {
    "slug": "amazon-s3",
    "name": "Amazon S3",
    "description": "A highly durable, secure, and scalable object storage service that allows you to store and retrieve any amount of data from anywhere on the web.",
    "favicon": "",
    "count": 6,
    "matchedCount": 6
  },
  {
    "slug": "clickup",
    "name": "ClickUp",
    "description": "An all-in-one project management tool suitable for various company sizes.",
    "favicon": "https://www.google.com/s2/favicons?domain=clickup.com&sz=64",
    "count": 25,
    "matchedCount": 15
  },
  {
    "slug": "antigravity",
    "name": "Antigravity",
    "description": "Google agent-first development platform where AI agents work across the editor, terminal, and browser to plan, write, and verify code.",
    "favicon": "",
    "count": 9,
    "matchedCount": 6
  },
  {
    "slug": "davinci-resolve",
    "name": "DaVinci Resolve",
    "description": "Professional video editing software combining cutting, color correction, visual effects, and audio post-production for filmmakers and content creators.",
    "favicon": "",
    "count": 5,
    "matchedCount": 5
  },
  {
    "slug": "amazon-prime",
    "name": "Amazon Prime",
    "description": "Subscription service offering free shipping on Amazon orders, streaming video and music, exclusive deals, and access to Prime Reading and Prime Gaming.",
    "favicon": "",
    "count": 2,
    "matchedCount": 2
  },
  {
    "slug": "arc",
    "name": "Arc",
    "description": "Experience a calmer, more personal internet in this browser designed for you. Let go of the clicks, the clutter, the distractions with the Arc browser.",
    "favicon": "",
    "count": 8,
    "matchedCount": 8
  },
  {
    "slug": "solarwinds",
    "name": "SolarWinds",
    "description": "Monitor, manage, and optimize your IT infrastructure with network performance monitoring, security tools, and database management.",
    "favicon": "",
    "count": 8,
    "matchedCount": 8
  },
  {
    "slug": "filmora",
    "name": "Filmora",
    "description": "Create professional-quality videos with intuitive drag-and-drop editing, built-in effects, and AI-powered tools for content creators of all skill levels.",
    "favicon": "",
    "count": 5,
    "matchedCount": 0
  },
  {
    "slug": "meta-muse",
    "name": "Meta Muse",
    "description": "Meta's personal AI agent you chat with on mobile, Mac or WhatsApp, with a persistent, isolated Linux VM and browser that you and the agent share.",
    "favicon": "",
    "count": 6,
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
    "favicon": "",
    "stars": 395623,
    "license": "MIT",
    "categories": [
      "AI Personal Assistants",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "grok-bot",
      "meta-muse",
      "openai-dots"
    ]
  },
  {
    "slug": "hermes-agent",
    "name": "Hermes Agent",
    "tagline": "Cross-platform desktop agent from Nous Research that connects to Telegram, Discord, Slack, WhatsApp, and more, with persistent memory, scheduling, and isolated sandboxing.",
    "url": "https://hermes-agent.nousresearch.com/",
    "repoUrl": "https://github.com/nousresearch/hermes-agent",
    "favicon": "",
    "stars": 268045,
    "license": "MIT",
    "categories": [
      "AI Agent Platforms",
      "AI Personal Assistants",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "grok-bot",
      "meta-muse",
      "openai-dots"
    ]
  },
  {
    "slug": "opencode",
    "name": "OpenCode",
    "tagline": "Open source AI coding agent that works in your terminal, IDE, or desktop app, supporting 75+ LLM providers with no code storage.",
    "url": "https://opencode.ai/",
    "repoUrl": "https://github.com/anomalyco/opencode",
    "favicon": "",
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
    "favicon": "",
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
    "favicon": "",
    "stars": 153989,
    "license": "MIT",
    "categories": [
      "AI coding agents",
      "AI Coding Agent Orchestrators",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "codex",
      "conductor",
      "kiro"
    ]
  },
  {
    "slug": "codex-cli",
    "name": "Codex CLI",
    "tagline": "Terminal-based AI coding agent that inspects files, edits code, runs commands, and integrates into CI pipelines using OpenAI's Codex models.",
    "url": "https://learn.chatgpt.com/docs/codex/cli",
    "repoUrl": "https://github.com/openai/codex",
    "favicon": "",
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
      "cursor",
      "github-copilot"
    ]
  },
  {
    "slug": "excalidraw",
    "name": "Excalidraw",
    "tagline": "Virtual whiteboard for sketching diagrams, flowcharts, and wireframes with a distinctive hand-drawn look. Real-time collaboration built in.",
    "url": "https://excalidraw.com/",
    "repoUrl": "https://github.com/excalidraw/excalidraw",
    "favicon": "",
    "stars": 136853,
    "license": "MIT",
    "categories": [
      "whiteboarding",
      "Collaborative Workspaces",
      "Online Design"
    ],
    "alternativeTo": [
      "miro",
      "microsoft-visio",
      "lucidchart"
    ]
  },
  {
    "slug": "pi",
    "name": "pi",
    "tagline": "Terminal-based coding agent with a minimal core, 15+ LLM providers, tree-structured session history, and a TypeScript extension system for building your own workflows.",
    "url": "https://pi.dev/",
    "repoUrl": "https://github.com/earendil-works/pi",
    "favicon": "",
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
    "favicon": "",
    "stars": 104177,
    "license": "",
    "categories": [
      "General Purpose Editors",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "cursor",
      "jetbrains",
      "visual-studio-code"
    ]
  },
  {
    "slug": "opencut",
    "name": "OpenCut",
    "tagline": "Browser-based, open source video editor built for privacy. No installs, no account required, works on any platform.",
    "url": "https://opencut.app/",
    "repoUrl": "https://github.com/opencut-app/opencut",
    "favicon": "",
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
    "favicon": "",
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
    "favicon": "",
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
    "favicon": "",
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
      "codex",
      "conductor"
    ]
  },
  {
    "slug": "affine",
    "name": "Affine",
    "tagline": "An open-source, local-first knowledge base that merges structured docs, infinite whiteboards, databases, and AI into a single workspace for teams and creators.",
    "url": "https://affine.pro/",
    "repoUrl": "https://github.com/toeverything/AFFiNE",
    "favicon": "",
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
    "favicon": "",
    "stars": 81768,
    "license": "GPL-3.0",
    "categories": [
      "Infrastructure Monitoring",
      "Performance Monitoring (APM)",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "solarwinds",
      "datadog",
      "appdynamics"
    ]
  },
  {
    "slug": "appflowy",
    "name": "AppFlowy",
    "tagline": "Open source collaborative workspace combining notes, databases, and AI with full data ownership, offline support, and self-hosting options.",
    "url": "https://appflowy.io/",
    "repoUrl": "https://github.com/appflowy-io/appflowy",
    "favicon": "",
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
    "favicon": "",
    "stars": 76018,
    "license": "AGPL-3.0",
    "categories": [
      "BI Platforms",
      "Financial Data",
      "Financial Planning & Analysis (FP&A)",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "power-bi",
      "bloomberg-terminal",
      "tableau"
    ]
  },
  {
    "slug": "apache-superset",
    "name": "Apache Superset",
    "tagline": "Connect any SQL database, build charts with drag-and-drop or raw SQL, and publish interactive dashboards without writing application code.",
    "url": "https://superset.apache.org/",
    "repoUrl": "https://github.com/apache/superset",
    "favicon": "",
    "stars": 75785,
    "license": "Apache-2.0",
    "categories": [
      "Data Visualization",
      "BI Platforms",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "power-bi",
      "splunk",
      "tableau"
    ]
  },
  {
    "slug": "ladybird",
    "name": "Ladybird",
    "tagline": "Open source web browser with its own engine, built from scratch without Blink, WebKit, or Gecko. Non-profit backed, no search deals, no user monetization.",
    "url": "https://ladybird.org/",
    "repoUrl": "https://github.com/LadybirdBrowser/ladybird",
    "favicon": "",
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
      "arc",
      "dia"
    ]
  },
  {
    "slug": "open-interpreter",
    "name": "Open Interpreter",
    "tagline": "Coding agent that lets LLMs write and execute code, manage files, and control your computer using local or low-cost models.",
    "url": "https://www.openinterpreter.com/",
    "repoUrl": "https://github.com/openinterpreter/openinterpreter",
    "favicon": "",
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
      "codex",
      "devin"
    ]
  },
  {
    "slug": "anythingllm",
    "name": "AnythingLLM",
    "tagline": "A desktop and self-hostable AI app for chatting with documents, running local LLMs, and using AI agents without writing code or creating an account.",
    "url": "https://anythingllm.com/",
    "repoUrl": "https://github.com/mintplex-labs/anything-llm",
    "favicon": "",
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
      "chatgpt",
      "typingmind"
    ]
  },
  {
    "slug": "prometheus",
    "name": "Prometheus",
    "tagline": "Pull-based monitoring system with a multi-dimensional data model, PromQL query language, built-in alerting, and a time series database built for cloud native environments.",
    "url": "https://prometheus.io/",
    "repoUrl": "https://github.com/prometheus/prometheus",
    "favicon": "",
    "stars": 68147,
    "license": "Apache-2.0",
    "categories": [
      "Infrastructure Monitoring",
      "Time Series Databases",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "solarwinds",
      "datadog",
      "splunk"
    ]
  },
  {
    "slug": "nocodb",
    "name": "NocoDB",
    "tagline": "Convert any database into a no-code platform with spreadsheet interface. Connect PostgreSQL/MySQL or use hosted database. Scale to millions of rows effortlessly.",
    "url": "https://nocodb.com/",
    "repoUrl": "https://github.com/nocodb/nocodb",
    "favicon": "",
    "stars": 65681,
    "license": "AGPL-3.0",
    "categories": [
      "Low-Code/No-Code",
      "Database Tools & GUIs",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "airtable",
      "google-sheets",
      "airplane"
    ]
  },
  {
    "slug": "memos",
    "name": "Memos",
    "tagline": "Memos is a self-hosted, open-source note-taking app built around a private timeline. Write in Markdown, skip the folder setup, and keep your data on your own server.",
    "url": "https://usememos.com/",
    "repoUrl": "https://github.com/usememos/memos",
    "favicon": "",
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
    "favicon": "",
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
    "favicon": "",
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
    "favicon": "",
    "stars": 61305,
    "license": "AGPL-3.0",
    "categories": [
      "Object Storage",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "amazon-s3",
      "azure-blob-storage",
      "cloudflare-r2"
    ]
  },
  {
    "slug": "jellyfin",
    "name": "Jellyfin",
    "tagline": "Free, open source media server that lets you collect, manage, and stream your personal library to any device, with no fees, tracking, or vendor lock-in.",
    "url": "https://jellyfin.org/",
    "repoUrl": "https://github.com/jellyfin/jellyfin",
    "favicon": "",
    "stars": 60031,
    "license": "GPL-2.0",
    "categories": [
      "Media Servers",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "netflix",
      "amazon-prime",
      "stremio"
    ]
  },
  {
    "slug": "multica",
    "name": "Multica",
    "tagline": "Open-source platform that manages coding agents as team members, with task queues, skill libraries, runtime monitoring, and a unified activity feed.",
    "url": "https://multica.ai/",
    "repoUrl": "https://github.com/multica-ai/multica",
    "favicon": "",
    "stars": 59001,
    "license": "",
    "categories": [
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "linear",
      "claude-managed-agents",
      "play"
    ]
  },
  {
    "slug": "joplin",
    "name": "Joplin",
    "tagline": "Cross-platform note-taking app with end-to-end encryption, Markdown support, web clipping, and sync via Dropbox, OneDrive, or Joplin Cloud.",
    "url": "https://joplinapp.org/",
    "repoUrl": "",
    "favicon": "",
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
      "onenote",
      "apple-notes"
    ]
  },
  {
    "slug": "goose",
    "name": "Goose",
    "tagline": "Local AI agent with a desktop app, CLI, and API that connects to 15+ LLM providers and 70+ extensions for code, research, automation, and data tasks.",
    "url": "https://goose-docs.ai/",
    "repoUrl": "https://github.com/aaif-goose/goose",
    "favicon": "",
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
    "favicon": "",
    "stars": 55610,
    "license": "Apache-2.0",
    "categories": [
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "n8n",
      "make",
      "power-apps"
    ]
  },
  {
    "slug": "cherry-studio",
    "name": "Cherry Studio",
    "tagline": "Desktop AI client for Windows, macOS, and Linux that connects 300+ models from 50+ providers, with local storage, a built-in knowledge base, and autonomous agent mode.",
    "url": "https://cherryai.com/",
    "repoUrl": "",
    "favicon": "",
    "stars": 54090,
    "license": "AGPL-3.0",
    "categories": [
      "AI chat interfaces",
      "AI personal assistant",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "claude",
      "chatgpt",
      "typingmind"
    ]
  },
  {
    "slug": "tldraw",
    "name": "Tldraw",
    "tagline": "Virtual whiteboard that works instantly on any device, no signup required, with real-time multiplayer collaboration built in.",
    "url": "https://www.tldraw.com/",
    "repoUrl": "https://github.com/tldraw/tldraw",
    "favicon": "",
    "stars": 51715,
    "license": "",
    "categories": [
      "virtual whiteboard",
      "Collaborative Workspaces",
      "Whiteboarding",
      "Online Design"
    ],
    "alternativeTo": [
      "miro",
      "microsoft-visio",
      "lucidchart"
    ]
  },
  {
    "slug": "metabase",
    "name": "Metabase",
    "tagline": "Open-source business intelligence platform for data exploration, visualization, and sharing. Empowers teams to make data-driven decisions effortlessly.",
    "url": "https://metabase.com/",
    "repoUrl": "https://github.com/metabase/metabase",
    "favicon": "",
    "stars": 50780,
    "license": "",
    "categories": [
      "Data Visualization",
      "BI Platforms",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "power-bi",
      "tableau",
      "looker"
    ]
  },
  {
    "slug": "aider",
    "name": "Aider",
    "tagline": "Terminal-based AI coding tool that lets you edit existing codebases or start new projects using LLMs like Claude, GPT, and DeepSeek.",
    "url": "https://aider.chat/",
    "repoUrl": "https://github.com/aider-ai/aider",
    "favicon": "",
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
    "favicon": "",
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
    "favicon": "",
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
    "favicon": "",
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
      "discord",
      "slack"
    ]
  },
  {
    "slug": "jan",
    "name": "Jan",
    "tagline": "Jan runs open-source AI models on your own hardware or connects to cloud providers like OpenAI, Anthropic, and Google, keeping your conversations off third-party servers.",
    "url": "https://jan.ai/",
    "repoUrl": "https://github.com/janhq/jan",
    "favicon": "",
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
    "favicon": "",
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
      "arc",
      "dia"
    ]
  },
  {
    "slug": "logseq",
    "name": "Logseq",
    "tagline": "Local-first, open-source knowledge management tool with bidirectional linking, outlines, flashcards, PDF annotations, and whiteboards for building a connected second brain.",
    "url": "https://logseq.com/",
    "repoUrl": "https://github.com/logseq/logseq",
    "favicon": "",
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
      "obsidian",
      "google-keep"
    ]
  },
  {
    "slug": "puter",
    "name": "Puter",
    "tagline": "Puter is a cloud-based desktop OS you run in the browser, with built-in apps, file storage, and support for hosting web apps and sites.",
    "url": "https://puter.com/",
    "repoUrl": "",
    "favicon": "",
    "stars": 44320,
    "license": "AGPL-3.0",
    "categories": [
      "Cloud File Sync & Share",
      "Encrypted Storage",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "google-drive",
      "dropbox",
      "microsoft-onedrive"
    ]
  },
  {
    "slug": "outline",
    "name": "Outline",
    "tagline": "Team knowledge base with real-time collaboration, AI-powered search, Slack integration, and self-hosting support for internal docs and wikis.",
    "url": "https://www.getoutline.com/",
    "repoUrl": "https://github.com/outline/outline",
    "favicon": "",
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
      "confluence",
      "craft"
    ]
  },
  {
    "slug": "handy",
    "name": "Handy",
    "tagline": "Cross-platform desktop app that transcribes your voice into any text field using a keyboard shortcut, with all processing done locally on your machine.",
    "url": "https://handy.computer/",
    "repoUrl": "https://github.com/cjpais/handy",
    "favicon": "",
    "stars": 41309,
    "license": "MIT",
    "categories": [
      "Voice Dictation",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "wisprflow",
      "aqua-voice",
      "audiopen"
    ]
  },
  {
    "slug": "mattermost",
    "name": "Mattermost",
    "tagline": "Mattermost provides a flexible, open-source platform for secure team collaboration, designed for organizations with strict security and privacy requirements.",
    "url": "https://mattermost.com/",
    "repoUrl": "https://github.com/mattermost/mattermost",
    "favicon": "",
    "stars": 39786,
    "license": "",
    "categories": [
      "Team Chat & Messaging",
      "Collaborative Workspaces",
      "Encrypted Communication",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "microsoft-teams",
      "slack",
      "twist"
    ]
  },
  {
    "slug": "spacedrive",
    "name": "Spacedrive",
    "tagline": "A cross-platform file manager that unifies your devices into a seamless, organized digital workspace.",
    "url": "https://www.spacedrive.com/",
    "repoUrl": "https://github.com/spacedriveapp/spacedrive",
    "favicon": "",
    "stars": 39683,
    "license": "Apache-2.0",
    "categories": [
      "Cloud File Sync & Share",
      "File Management",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "google-drive",
      "dropbox",
      "microsoft-onedrive"
    ]
  },
  {
    "slug": "buzz",
    "name": "Buzz",
    "tagline": "Workspace that combines team chat, project planning, and git management with AI agents that collaborate alongside your team on shared context.",
    "url": "https://buzz.xyz/",
    "repoUrl": "https://github.com/block/buzz",
    "favicon": "",
    "stars": 37909,
    "license": "Apache-2.0",
    "categories": [
      "Team Chat & Messaging",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "microsoft-teams",
      "slack",
      "chanty"
    ]
  },
  {
    "slug": "nextcloud",
    "name": "Nextcloud",
    "tagline": "Nextcloud offers on-premises file sync, sharing and collaboration platform with advanced security and privacy features.",
    "url": "https://nextcloud.com/",
    "repoUrl": "https://github.com/nextcloud/server",
    "favicon": "",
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
      "google-drive",
      "proton-drive"
    ]
  },
  {
    "slug": "tabby",
    "name": "Tabby",
    "tagline": "Self-hosted AI coding assistant that enhances productivity with context-aware suggestions and privacy-focused implementation.",
    "url": "https://tabby.tabbyml.com/",
    "repoUrl": "https://github.com/tabbyml/tabby",
    "favicon": "",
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
    "favicon": "",
    "stars": 31210,
    "license": "MIT",
    "categories": [
      "AI Personal Assistants",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "grok-bot",
      "meta-muse",
      "openai-dots"
    ]
  },
  {
    "slug": "qwen-code",
    "name": "Qwen Code",
    "tagline": "Terminal-based AI coding agent that reads your codebase, edits files and runs commands, with support for Qwen, OpenAI, Anthropic, Gemini and local models.",
    "url": "https://qwenlm.github.io/qwen-code-docs/",
    "repoUrl": "https://github.com/QwenLM/qwen-code",
    "favicon": "",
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
    "favicon": "",
    "stars": 31024,
    "license": "AGPL-3.0",
    "categories": [
      "bookmark manager",
      "Bookmark Managers",
      "Read-it-Later & Knowledge Hubs",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "pocket",
      "raindrop",
      "readwise-reader"
    ]
  },
  {
    "slug": "ente",
    "name": "Ente",
    "tagline": "End-to-end encrypted cloud storage for photos and videos, offering privacy, security, and seamless cross-device syncing.",
    "url": "https://ente.io/",
    "repoUrl": "https://github.com/ente/ente",
    "favicon": "",
    "stars": 30772,
    "license": "AGPL-3.0",
    "categories": [
      "Photo & Video Management",
      "Encrypted Storage",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "google-drive",
      "dropbox",
      "microsoft-onedrive"
    ]
  },
  {
    "slug": "jitsi",
    "name": "Jitsi",
    "tagline": "Host encrypted video conferences directly in your browser, deploy on your own servers, or integrate into applications - all with this powerful open source platform.",
    "url": "https://jitsi.org/",
    "repoUrl": "https://github.com/jitsi/jitsi-meet",
    "favicon": "",
    "stars": 30347,
    "license": "Apache-2.0",
    "categories": [
      "Video Conferencing & Virtual Office",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "microsoft-teams",
      "zoom",
      "google-meet"
    ]
  },
  {
    "slug": "reflex",
    "name": "Reflex",
    "tagline": "Build, iterate, and deploy full-stack web apps entirely in Python. Reflex combines an AI app builder, a full-stack framework, and one-click deployment in one platform.",
    "url": "https://reflex.dev/",
    "repoUrl": "https://github.com/reflex-dev/reflex",
    "favicon": "",
    "stars": 29064,
    "license": "Apache-2.0",
    "categories": [
      "Low-Code/No-Code",
      "Development Environments",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "lovable",
      "base44",
      "v0"
    ]
  },
  {
    "slug": "redash",
    "name": "Redash",
    "tagline": "Redash is an open-source data visualization and analytics platform that helps teams make sense of their data through SQL queries and interactive dashboards.",
    "url": "http://redash.io/",
    "repoUrl": "https://github.com/getredash/redash",
    "favicon": "",
    "stars": 28917,
    "license": "BSD-2-Clause",
    "categories": [
      "Data Visualization",
      "BI Platforms",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "power-bi",
      "splunk",
      "tableau"
    ]
  },
  {
    "slug": "huly",
    "name": "Huly",
    "tagline": "Combines project management, team chat, virtual office, and collaborative docs into a single platform. A self-hostable alternative to Linear, Jira, Slack, and Notion.",
    "url": "https://huly.io/",
    "repoUrl": "https://github.com/hcengineering/platform",
    "favicon": "",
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
    "favicon": "",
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
    "favicon": "",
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
      "codex",
      "warp"
    ]
  }
];
