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

export const TOTAL_PROPRIETARY_COUNT = 985;
export const TOTAL_OPENSOURCE_COUNT = 818;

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
    "matchedCount": 6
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
    "slug": "n8n",
    "name": "n8n",
    "tagline": "Visual workflow automation platform for building AI agents and business processes, with 500+ integrations, human approval steps, code when needed, and self-hosting.",
    "url": "https://github.com/n8n-io/n8n",
    "repoUrl": "https://github.com/n8n-io/n8n",
    "favicon": "",
    "stars": 213025,
    "license": "",
    "categories": [
      "Low-Code/No-Code",
      "Workflow Automation",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "appian",
      "make",
      "azure-logic-apps"
    ]
  },
  {
    "slug": "ollama",
    "name": "Ollama",
    "tagline": "Runs open-source language models locally with a simple setup, plus optional cloud access for larger models when local hardware isn't enough.",
    "url": "https://ollama.com/",
    "repoUrl": "https://github.com/ollama/ollama",
    "favicon": "",
    "stars": 189006,
    "license": "MIT",
    "categories": [
      "Local Model Runners",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "lm-studio",
      "msty-studio",
      "fireworks-ai"
    ]
  },
  {
    "slug": "dify",
    "name": "Dify",
    "tagline": "Visual platform for building agentic workflows, RAG pipelines, and LLM-powered apps. Supports hundreds of models, MCP integration, and self-hosted deployment.",
    "url": "https://github.com/langgenius/dify",
    "repoUrl": "https://github.com/langgenius/dify",
    "favicon": "",
    "stars": 162374,
    "license": "",
    "categories": [
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "glide",
      "retool",
      "dust"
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
    "slug": "langflow",
    "name": "Langflow",
    "tagline": "Build, deploy, and iterate on AI agents, RAG applications, and MCP servers using a drag-and-drop visual interface backed by Python.",
    "url": "https://www.langflow.org/",
    "repoUrl": "https://github.com/langflow-ai/langflow",
    "favicon": "",
    "stars": 157085,
    "license": "MIT",
    "categories": [
      "RAG applications",
      "AI Agent Platforms",
      "Low-Code/No-Code",
      "LLM Application Frameworks"
    ],
    "alternativeTo": [
      "voiceflow",
      "stackai",
      "gumloop"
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
    "slug": "llama-cpp",
    "name": "llama.cpp",
    "tagline": "C/C++ inference engine for large language models, supporting quantization, multi-GPU, Apple Silicon, and an OpenAI-compatible server across a wide range of hardware.",
    "url": "https://llama.app/",
    "repoUrl": "https://github.com/ggml-org/llama.cpp",
    "favicon": "",
    "stars": 137147,
    "license": "MIT",
    "categories": [
      "Local Model Runners",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "lm-studio",
      "fireworks-ai",
      "router"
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
    "slug": "rustdesk",
    "name": "RustDesk",
    "tagline": "Cross-platform remote desktop software that runs on your own servers, giving you full data control as a direct alternative to TeamViewer and AnyDesk.",
    "url": "https://rustdesk.com/",
    "repoUrl": "https://github.com/rustdesk/rustdesk",
    "favicon": "",
    "stars": 133031,
    "license": "AGPL-3.0",
    "categories": [
      "remote desktop tool",
      "Remote Desktop Software",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "anydesk",
      "teamviewer",
      "splashtop"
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
    "slug": "browser-use",
    "name": "Browser Use",
    "tagline": "Python library that lets AI agents browse the web by giving them real browser control, DOM access, and the ability to interact with any website.",
    "url": "https://browser-use.com/",
    "repoUrl": "https://github.com/browser-use/browser-use",
    "favicon": "",
    "stars": 122689,
    "license": "MIT",
    "categories": [
      "AI-powered automation",
      "Browser Automation for AI",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "anchor-browser",
      "browserbase"
    ]
  },
  {
    "slug": "godot",
    "name": "Godot",
    "tagline": "Build 2D, 3D, and XR games with a full-featured engine that includes its own scripting language, scene editor, and export tools for multiple platforms.",
    "url": "https://godotengine.org/",
    "repoUrl": "https://github.com/godotengine/godot",
    "favicon": "",
    "stars": 121402,
    "license": "MIT",
    "categories": [
      "Game Development Platforms",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "unreal-engine",
      "unity"
    ]
  },
  {
    "slug": "immich",
    "name": "Immich",
    "tagline": "Back up, organize, search, and browse your personal photo and video library on your own server, with no third-party cloud access.",
    "url": "https://immich.app/",
    "repoUrl": "https://github.com/immich-app/immich",
    "favicon": "",
    "stars": 120794,
    "license": "AGPL-3.0",
    "categories": [
      "photo and video management",
      "Photo & Video Management",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "apple-photos",
      "google-photos"
    ]
  },
  {
    "slug": "paperclip",
    "name": "Paperclip",
    "tagline": "Manages teams of AI agents across business functions with org charts, goal alignment, cost tracking, ticket tracing, and board-level governance controls.",
    "url": "https://paperclip.ing/",
    "repoUrl": "https://github.com/paperclipai/paperclip",
    "favicon": "",
    "stars": 119200,
    "license": "MIT",
    "categories": [
      "AI coding agents",
      "AI Agent Platforms",
      "AI Coding Agent Orchestrators"
    ],
    "alternativeTo": [
      "claude-managed-agents",
      "relevance-ai",
      "play"
    ]
  },
  {
    "slug": "supabase",
    "name": "Supabase",
    "tagline": "Provides a full backend stack built on Postgres: authentication, auto-generated APIs, edge functions, realtime subscriptions, file storage, and vector search.",
    "url": "https://supabase.com/",
    "repoUrl": "https://github.com/supabase/supabase",
    "favicon": "",
    "stars": 115825,
    "license": "Apache-2.0",
    "categories": [
      "Backend-as-a-Service (BaaS)",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "appwrite",
      "aws-aurora",
      "firebase"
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
    "slug": "localsend",
    "name": "LocalSend",
    "tagline": "Free, open-source file sharing tool for nearby devices. Cross-platform support with end-to-end encryption, no registration required, automatic device discovery.",
    "url": "https://localsend.org/",
    "repoUrl": "https://github.com/localsend/localsend",
    "favicon": "",
    "stars": 102101,
    "license": "Apache-2.0",
    "categories": [
      "Cloud File Sync & Share",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "apple-airdrop",
      "send-anywhere"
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
    "slug": "vllm",
    "name": "vLLM",
    "tagline": "Inference and serving engine for large language models, built for speed and hardware efficiency with an OpenAI-compatible API and support for a wide range of open models.",
    "url": "https://vllm.ai/",
    "repoUrl": "https://github.com/vllm-project/vllm",
    "favicon": "",
    "stars": 98133,
    "license": "Apache-2.0",
    "categories": [
      "LLM application frameworks",
      "Local Model Runners",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "fireworks-ai",
      "together-ai"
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
    "slug": "uptime-kuma",
    "name": "Uptime Kuma",
    "tagline": "Monitors websites, APIs, and services with real-time alerts, a status page, and support for dozens of notification channels. Self-hosted and Docker-friendly.",
    "url": "https://uptime.kuma.pet/",
    "repoUrl": "https://github.com/louislam/uptime-kuma",
    "favicon": "",
    "stars": 95164,
    "license": "MIT",
    "categories": [
      "uptime monitoring",
      "Infrastructure Monitoring",
      "Status Pages"
    ],
    "alternativeTo": [
      "betterstack",
      "pingdom",
      "uptimerobot"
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
    "slug": "home-assistant",
    "name": "Home Assistant",
    "tagline": "Open source home automation platform supporting 1000+ devices with local control, powerful automations, custom dashboards, and voice assistant. No cloud required.",
    "url": "https://www.home-assistant.io/",
    "repoUrl": "https://github.com/home-assistant/core",
    "favicon": "",
    "stars": 92701,
    "license": "Apache-2.0",
    "categories": [
      "Smart Home Automation",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "homekit",
      "amazon-alexa",
      "google-assistant"
    ]
  },
  {
    "slug": "mermaid",
    "name": "Mermaid",
    "tagline": "Create flowcharts, sequence diagrams, Gantt charts, and more using a simple Markdown-like syntax that renders anywhere.",
    "url": "https://mermaid.ai/open-source/",
    "repoUrl": "https://github.com/mermaid-js/mermaid",
    "favicon": "",
    "stars": 91338,
    "license": "MIT",
    "categories": [
      "Data Visualization",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "microsoft-visio",
      "lucidchart"
    ]
  },
  {
    "slug": "crawl4ai",
    "name": "Crawl4AI",
    "tagline": "Open-source web crawler and scraper that produces clean, structured output optimized for LLMs, RAG pipelines, and AI agents. Supports async crawling, CSS/XPath/LLM extraction, and stealth browser control.",
    "url": "https://crawl4ai.com/",
    "repoUrl": "https://github.com/unclecode/crawl4ai",
    "favicon": "",
    "stars": 88448,
    "license": "Apache-2.0",
    "categories": [
      "AI pipelines and agents",
      "AI search tools",
      "AI coding assistants",
      "Scraping Platforms & SDKs"
    ],
    "alternativeTo": [
      "browserbase",
      "tavily",
      "apify"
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
    "slug": "hoppscotch",
    "name": "Hoppscotch",
    "tagline": "Lightweight, fast, and feature-rich API client for developers. Test, debug, and document APIs with ease in a clean, modern interface.",
    "url": "https://hoppscotch.com/",
    "repoUrl": "https://github.com/hoppscotch/hoppscotch",
    "favicon": "",
    "stars": 81036,
    "license": "MIT",
    "categories": [
      "API Clients",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "postman",
      "apidog",
      "testfully"
    ]
  },
  {
    "slug": "obs-studio",
    "name": "OBS Studio",
    "tagline": "OBS Studio offers high-quality video recording and live streaming capabilities, supporting multiple platforms and providers.",
    "url": "https://obsproject.com/",
    "repoUrl": "https://github.com/obsproject/obs-studio",
    "favicon": "",
    "stars": 80471,
    "license": "GPL-2.0",
    "categories": [
      "Screen Recording",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "loom",
      "bandicam",
      "screen-studio"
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
    "slug": "elasticsearch",
    "name": "Elasticsearch",
    "tagline": "Elasticsearch is an open-source, RESTful search engine designed for scalability, reliability, and easy management.",
    "url": "https://www.elastic.co/elasticsearch",
    "repoUrl": "https://github.com/elastic/elasticsearch",
    "favicon": "",
    "stars": 78938,
    "license": "",
    "categories": [
      "Log Management",
      "Search Engines",
      "NoSQL & Document Databases",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "algolia",
      "aws-kendra",
      "sumo-logic"
    ]
  },
  {
    "slug": "grafana",
    "name": "Grafana",
    "tagline": "Grafana unifies metrics, logs, traces, profiles, and business data into one OpenTelemetry-native platform with AI-assisted root cause analysis and adaptive cost controls.",
    "url": "https://grafana.com/",
    "repoUrl": "https://github.com/grafana/grafana",
    "favicon": "",
    "stars": 78446,
    "license": "AGPL-3.0",
    "categories": [
      "Infrastructure Monitoring",
      "Performance Monitoring (APM)",
      "Data Visualization",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "datadog",
      "splunk",
      "new-relic"
    ]
  },
  {
    "slug": "gpt4all",
    "name": "GPT4All",
    "tagline": "GPT4All runs open-source language models locally on Windows, macOS, and Linux with no cloud dependency, keeping your data on your machine.",
    "url": "https://www.nomic.ai/gpt4all",
    "repoUrl": "https://github.com/nomic-ai/gpt4all",
    "favicon": "",
    "stars": 77332,
    "license": "MIT",
    "categories": [
      "Local Model Runners",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "lm-studio",
      "msty-studio"
    ]
  },
  {
    "slug": "mole",
    "name": "Mole",
    "tagline": "Native macOS app that cleans caches, uninstalls apps with leftovers, maps disk usage, and shows live system metrics. One-time purchase, lifetime updates.",
    "url": "https://github.com/tw93/Mole",
    "repoUrl": "https://github.com/tw93/Mole",
    "favicon": "",
    "stars": 77079,
    "license": "GPL-3.0",
    "categories": [
      "System Cleanup & Optimization",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "ccleaner",
      "cleanmymac",
      "appcleaner"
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
    "slug": "strapi",
    "name": "Strapi",
    "tagline": "TypeScript headless CMS that generates REST and GraphQL APIs from your content model, with a no-code builder, plugin system, and full self-hosting support.",
    "url": "https://strapi.io/",
    "repoUrl": "https://github.com/strapi/strapi",
    "favicon": "",
    "stars": 73649,
    "license": "MIT",
    "categories": [
      "Headless CMS",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "storyblok",
      "sanity",
      "contentful"
    ]
  },
  {
    "slug": "vaultwarden",
    "name": "Vaultwarden",
    "tagline": "Unofficial Bitwarden-compatible server written in Rust, built for self-hosting on low-resource hardware without sacrificing client compatibility.",
    "url": "https://github.com/dani-garcia/vaultwarden",
    "repoUrl": "https://github.com/dani-garcia/vaultwarden",
    "favicon": "",
    "stars": 72060,
    "license": "AGPL-3.0",
    "categories": [
      "Password Managers",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "1password",
      "proton-pass",
      "lastpass"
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
    "slug": "mem0",
    "name": "Mem0",
    "tagline": "Adds persistent, searchable memory to AI agents and apps, so they remember user preferences and past interactions across sessions without pipeline changes.",
    "url": "https://mem0.ai/",
    "repoUrl": "https://github.com/mem0ai/mem0",
    "favicon": "",
    "stars": 70007,
    "license": "Apache-2.0",
    "categories": [
      "AI Memory & Context",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "pinecone",
      "supermemory",
      "langchain"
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
    "slug": "coolify",
    "name": "Coolify",
    "tagline": "Self-hostable deployment platform that lets you deploy apps, databases, and 280+ one-click services to any server via SSH, with Git integration and automatic SSL.",
    "url": "https://coolify.io/",
    "repoUrl": "https://github.com/coollabsio/coolify",
    "favicon": "",
    "stars": 67612,
    "license": "Apache-2.0",
    "categories": [
      "PaaS & Deployment Tools",
      "Control Panels",
      "Cloud Infrastructure Management",
      "AI Agent Platforms"
    ],
    "alternativeTo": [
      "vercel",
      "netlify",
      "cloudron"
    ]
  },
  {
    "slug": "alacritty",
    "name": "Alacritty",
    "tagline": "Modern cross-platform terminal emulator with OpenGL acceleration, extensive configuration options, and vi mode support for enhanced productivity.",
    "url": "https://alacritty.org/",
    "repoUrl": "https://github.com/alacritty/alacritty",
    "favicon": "",
    "stars": 66464,
    "license": "Apache-2.0",
    "categories": [
      "Terminal Emulators",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "terminal",
      "warp"
    ]
  },
  {
    "slug": "warp",
    "name": "Warp",
    "tagline": "Terminal built for running AI coding agents like Claude Code, Codex, and Gemini CLI, with shared context, interactive code review, and multi-session management.",
    "url": "https://www.warp.dev/terminal",
    "repoUrl": "https://github.com/warpdotdev/warp",
    "favicon": "",
    "stars": 66212,
    "license": "AGPL-3.0",
    "categories": [
      "AI terminals",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "terminal"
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
    "slug": "ghostty",
    "name": "Ghostty",
    "tagline": "Experience blazing-fast terminal performance with GPU acceleration and platform-native UI. Cross-platform compatibility meets modern design.",
    "url": "https://ghostty.org/",
    "repoUrl": "https://github.com/ghostty-org/ghostty",
    "favicon": "",
    "stars": 64798,
    "license": "MIT",
    "categories": [
      "Terminal Emulators",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "terminal",
      "warp"
    ]
  },
  {
    "slug": "litellm",
    "name": "LiteLLM",
    "tagline": "Acts as a unified proxy across 100+ LLMs, normalizing them to the OpenAI format while handling virtual keys, budgets, rate limits, fallbacks, and cost tracking.",
    "url": "https://www.litellm.ai/",
    "repoUrl": "https://github.com/berriai/litellm",
    "favicon": "",
    "stars": 64428,
    "license": "",
    "categories": [
      "AI Gateways",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "openrouter",
      "eden-ai",
      "requesty"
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
    "slug": "twenty",
    "name": "Twenty",
    "tagline": "Self-hostable CRM built for technical teams who need a fully customizable, extensible platform without vendor lock-in or proprietary tooling.",
    "url": "https://twenty.com/",
    "repoUrl": "https://github.com/twentyhq/twenty",
    "favicon": "",
    "stars": 61860,
    "license": "AGPL-3.0",
    "categories": [
      "other open source CRM options",
      "CRM Systems",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms"
    ],
    "alternativeTo": [
      "attio",
      "salesforce",
      "hubspot"
    ]
  },
  {
    "slug": "pocketbase",
    "name": "PocketBase",
    "tagline": "A lightweight, self-hosted backend solution with real-time database, authentication, and file storage capabilities.",
    "url": "https://pocketbase.io/",
    "repoUrl": "https://github.com/pocketbase/pocketbase",
    "favicon": "",
    "stars": 61630,
    "license": "MIT",
    "categories": [
      "Backend-as-a-Service (BaaS)",
      "AI Agent Platforms",
      "Low-Code/No-Code Platforms",
      "AI Personal Assistants"
    ],
    "alternativeTo": [
      "supabase",
      "appwrite",
      "firebase"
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
  }
];
