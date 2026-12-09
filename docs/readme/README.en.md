<div align="center">

<img src="../loja/bloco-letreiro-1400x560.png" alt="QA Scout" width="100%">

# QA Scout

### Explore with a mission. Come back with evidence.

**Chrome extension and MCP server for session-based exploratory testing (SBTM).<br>You explore; it records everything and hands you the report and the bug, ready for the team.**

[![Chrome Web Store](https://img.shields.io/badge/Install-Chrome%20Web%20Store-3DF5A7?style=for-the-badge&logo=googlechrome&logoColor=1C1C1C&labelColor=1C1C1C)](https://chromewebstore.google.com/detail/qa-scout/goffncpkhonlejcokjgiobomlpiefpin)
[![Demo](https://img.shields.io/badge/Try%20the%20demo-heuristics-296F82?style=for-the-badge&logo=githubpages&logoColor=white&labelColor=1C1C1C)](https://azevedothamirest.github.io/qa-scout/)

[![Tests](https://github.com/azevedothamirest/qa-scout/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/azevedothamirest/qa-scout/actions/workflows/ci.yml?query=event%3Apull_request)
![Version](https://img.shields.io/badge/version-1.2.5-3DF5A7)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-Claude-D97757?logo=anthropic&logoColor=white)
![Languages](https://img.shields.io/badge/languages-4-296F82)
[![MIT License](https://img.shields.io/badge/license-MIT-yellow)](../../LICENSE)

[🇧🇷 Português (Brasil)](../../README.md) · [🇵🇹 Português (Portugal)](README.pt-PT.md) · 🇺🇸 English · [🇪🇸 Español](README.es.md)

[Why it exists](#-why-it-exists) ·
[What it does](#-what-it-does) ·
[How to use it](#-how-to-use-it) ·
[Privacy](#-privacy) ·
[Feedback](#-ideas-and-feedback)

</div>

---

> [!TIP]
> **First time?** Follow the [tutorial](../tutorial.md) — about 10 minutes (in Portuguese).
> **Tried it?** [Tell us how it went](https://github.com/azevedothamirest/qa-scout/issues/new/choose): bugs, ideas and criticism are very welcome.

## 💡 Why it exists

Exploratory testing is often invisible work: it finds the most interesting bugs but leaves little trace.

QA Scout gives it **structure without turning it into a script** and turns the session into **evidence that Product and Dev can read**.

## ✨ What it does

<table>
<tr>
<td width="50%" valign="top">

### 🧭 Organizes the session
- **Charter** and **timer**
- Typed notes: bug, question, idea, risk, observation
- Keyboard shortcuts and screenshots

</td>
<td width="50%" valign="top">

### 🎥 Captures on its own
- Clicks, fields and visited pages
- **Console** errors and **network** failures
- **Steps to reproduce** built automatically

</td>
</tr>
<tr>
<td valign="top">

### 📄 Delivers it ready
- Report in **Markdown** or **PDF**
- Bug ready for **Jira** or **GitHub**

</td>
<td valign="top">

### 🌍 For any team
- Portuguese (BR and PT), English and Spanish
- [PDF presentation](../apresentacao/) to show your team

</td>
</tr>
</table>

👉 Full list in [features](../funcionalidades.md) (in Portuguese).

## 📸 Inside

| Session | Report | Heuristics |
|:---:|:---:|:---:|
| <img src="../loja/captura-1-sessao.png" alt="Session in progress"> | <img src="../loja/captura-2-relatorio.png" alt="Session report"> | <img src="../loja/captura-3-heuristicas.png" alt="Testing heuristics"> |

## ⚙️ How it works

```mermaid
flowchart LR
    A["🎯 Charter<br/>session mission"] --> B["⏱️ Exploration<br/>with timer"]
    B --> C["🎥 Automatic capture<br/>clicks · console · network · screenshots"]
    C --> D["📝 Review<br/>your notes + evidence"]
    D --> E["📄 Report<br/>Markdown · PDF"]
    D --> F["🐞 Ready-made bug<br/>Jira · GitHub"]
```

## 🚀 How to use it

| | Way | For | Guide |
|---|---|---|---|
| 🧩 | **Chrome extension** | Everyday use, in the side panel | [extension](../extensao.md) |
| 🧪 | **Test browser** | One command, without touching your Chrome | [browser](../navegador.md) |
| 🤖 | **With Claude (MCP)** | Claude runs the session with you | [MCP](../mcp.md) |
| 🌐 | **Website** | Learn about it, try the demo and the heuristics | [open](https://azevedothamirest.github.io/qa-scout/) |

<sub>The guides are in Portuguese.</sub>

## 🔒 Privacy

| | |
|---|---|
| 💾 **All local** | Data stays in the user's browser |
| 🚫 **No server** | No account, no login, no data sent |
| 📜 **Documented** | [Privacy policy](../../site/privacidade.en.html) · [Terms of use](../../site/termos.en.html) |
| 🏢 **For your company** | [Security and compliance](../seguranca.md) for your security team to review (in Portuguese) |

## 🛠️ For developers

[Development guide](../desenvolvimento.md) · [Scope](../escopo.md) · [Changelog](../../CHANGELOG.md) · [Contributing](../../CONTRIBUTING.md)

## 💬 Ideas and feedback

Bugs, ideas and criticism: [open an issue](https://github.com/azevedothamirest/qa-scout/issues/new/choose) or see [how to send them](../../CONTRIBUTING.md).

---

<div align="center">

Made by [Thamires Azevedo](https://azevedothamirest.github.io) · Senior QA · [@qa.thami](https://www.instagram.com/qa.thami/)

<sub>[MIT](../../LICENSE) License</sub>

</div>
