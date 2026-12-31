# 🤖 AI WordPress Chatbot Plugin

![AI](https://img.shields.io/badge/AI-6A1B9A?style=for-the-badge) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black) ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) ![Experience](https://img.shields.io/badge/Experience-22%2B_Years-orange?style=for-the-badge) ![Projects](https://img.shields.io/badge/Projects-250%2B-blue?style=for-the-badge)

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Open_Now-success?style=for-the-badge)](https://raw.githack.com/sameerjeez88-max/whatsapp-chat-button/main/ai-wordpress-chatbot-plugin/demo/index.html)

**▶ [Open the live demo](https://raw.githack.com/sameerjeez88-max/whatsapp-chat-button/main/ai-wordpress-chatbot-plugin/demo/index.html)** — mobile-first interactive preview with demo data, no setup needed.


> WordPress AI chat plugin sample: settings, shortcode rendering and lead capture hooks.

Built by **Rana Yasir** — Senior Full-Stack Developer & UI/UX Lead, Founder of **FastekDot** (16-member team). Verified track record: FastekDot agency on Upwork since 2011, $30K+ earnings, 228 completed jobs, 250+ projects overall.

## ✨ Features
- ✅ Plugin settings
- ✅ Shortcode
- ✅ Lead capture
- ✅ Rate limits

## 🏗️ Architecture
```text
ai-wordpress-chatbot-plugin/
├── README.md          # This document
├── src/
│   ├── index.js       # Core AI workflow logic (tested)
│   └── index.test.js  # Node test suite
└── ai-chatbot.php  # Stack-specific sample
```
The core logic is provider-agnostic: plug in OpenAI, Claude, Gemini or any LLM API behind the same tested rules, so prompts, scoring and guardrails stay deterministic and unit-testable.

## 🛠️ Tech Stack
| Area | Technology |
|---|---|
| Category | AI Integration |
| Core logic | JavaScript (Node.js, zero dependencies) |
| Sample | `ai-chatbot.php` |
| Testing | Node built-in test runner |
| LLM layer | Provider-agnostic (bring your own API key) |

## 🚀 Setup
```bash
git clone https://github.com/sameerjeez88-max/whatsapp-chat-button.git
cd whatsapp-chat-button/ai-wordpress-chatbot-plugin
node --test src/index.test.js
```

## 💡 Usage
```js
const { shouldShowChat } = require('./src/index.js');
// see src/index.test.js for worked examples
```

## 🧪 Testing
```bash
node --test src/index.test.js
```

## 🗺️ Roadmap
- [ ] Live demo with a real LLM provider
- [ ] Expanded evaluation dataset
- [ ] Admin analytics dashboard

## 👨‍💻 Author
**Rana Yasir Mahy Ud Din** — Senior Full-Stack Developer & UI/UX Lead, Founder of FastekDot.
🌐 Portfolio: https://ranayasir.unaux.com · 💼 LinkedIn: https://www.linkedin.com/in/rana-yasir-mahy-ud-din/

[![Upwork](https://img.shields.io/badge/Upwork-Hire_Me-14a800?style=for-the-badge&logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/~01dec974b9b3b9f5b8) [![Portfolio](https://img.shields.io/badge/Portfolio-ranayasir.unaux.com-blue?style=for-the-badge)](https://ranayasir.unaux.com)
