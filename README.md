<div align="center">

<img src="docs/loja/bloco-letreiro-1400x560.png" alt="QA Scout" width="100%">

# QA Scout

### Explore com missão. Volte com evidência.

**Extensão do Chrome e servidor MCP para teste exploratório baseado em sessões (SBTM).<br>Você explora; ele registra tudo e entrega o relatório e o bug prontos para o time.**

[![Chrome Web Store](https://img.shields.io/badge/Instalar-Chrome%20Web%20Store-3DF5A7?style=for-the-badge&logo=googlechrome&logoColor=1C1C1C&labelColor=1C1C1C)](https://chromewebstore.google.com/detail/qa-scout/goffncpkhonlejcokjgiobomlpiefpin)
[![Demo](https://img.shields.io/badge/Ver%20a%20demo-heur%C3%ADsticas-296F82?style=for-the-badge&logo=githubpages&logoColor=white&labelColor=1C1C1C)](https://azevedothamirest.github.io/qa-scout/)

[![Testes](https://github.com/azevedothamirest/qa-scout/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/azevedothamirest/qa-scout/actions/workflows/ci.yml?query=event%3Apull_request)
![Versão](https://img.shields.io/badge/vers%C3%A3o-1.2.5-3DF5A7)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-Claude-D97757?logo=anthropic&logoColor=white)
![Idiomas](https://img.shields.io/badge/idiomas-4-296F82)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-yellow)](LICENSE)

🇧🇷 Português (Brasil) · [🇵🇹 Português (Portugal)](docs/readme/README.pt-PT.md) · [🇺🇸 English](docs/readme/README.en.md) · [🇪🇸 Español](docs/readme/README.es.md)

[Por que existe](#-por-que-existe) ·
[O que faz](#-o-que-faz) ·
[Como usar](#-como-usar) ·
[Privacidade](#-privacidade) ·
[Feedback](#-ideias-e-feedback)

</div>

---

> [!TIP]
> **Primeira vez?** Siga o [tutorial](docs/tutorial.md) — uns 10 minutos.
> **Já usou?** [Conte como foi](https://github.com/azevedothamirest/qa-scout/issues/new/choose): bugs, ideias e críticas são muito bem-vindos.

## 💡 Por que existe

Teste exploratório costuma ser um trabalho invisível: encontra os bugs mais interessantes, mas deixa pouco rastro.

O QA Scout dá **estrutura sem virar roteiro** e transforma a sessão em **evidência que Produto e Dev conseguem ler**.

## ✨ O que faz

<table>
<tr>
<td width="50%" valign="top">

### 🧭 Organiza a sessão
- **Charter** e **cronômetro**
- Notas por tipo: bug, dúvida, ideia, risco, observação
- Atalhos de teclado e prints

</td>
<td width="50%" valign="top">

### 🎥 Captura sozinho
- Cliques, campos e páginas visitadas
- Erros de **console** e falhas de **rede**
- **Passos para reproduzir** montados automaticamente

</td>
</tr>
<tr>
<td valign="top">

### 📄 Entrega pronto
- Relatório em **Markdown** ou **PDF**
- Bug pronto para o **Jira** ou **GitHub**

</td>
<td valign="top">

### 🌍 Para qualquer time
- Português (BR e PT), inglês e espanhol
- [Apresentação em PDF](docs/apresentacao/) para levar ao time

</td>
</tr>
</table>

👉 Lista completa em [funcionalidades](docs/funcionalidades.md).

## 📸 Por dentro

| Sessão | Relatório | Heurísticas |
|:---:|:---:|:---:|
| <img src="docs/loja/captura-1-sessao.png" alt="Sessão em andamento"> | <img src="docs/loja/captura-2-relatorio.png" alt="Relatório da sessão"> | <img src="docs/loja/captura-3-heuristicas.png" alt="Heurísticas de teste"> |

## ⚙️ Como funciona

```mermaid
flowchart LR
    A["🎯 Charter<br/>missão da sessão"] --> B["⏱️ Exploração<br/>com cronômetro"]
    B --> C["🎥 Captura automática<br/>cliques · console · rede · prints"]
    C --> D["📝 Revisão<br/>suas notas + evidências"]
    D --> E["📄 Relatório<br/>Markdown · PDF"]
    D --> F["🐞 Bug pronto<br/>Jira · GitHub"]
```

## 🚀 Como usar

| | Jeito | Para quem | Guia |
|---|---|---|---|
| 🧩 | **Extensão do Chrome** | O dia a dia, no painel lateral | [extensão](docs/extensao.md) |
| 🧪 | **Navegador de teste** | Um comando, sem mexer no seu Chrome | [navegador](docs/navegador.md) |
| 🤖 | **Com o Claude (MCP)** | O Claude conduz a sessão com você | [MCP](docs/mcp.md) |
| 🌐 | **Site** | Conhecer, ver a demo e as heurísticas | [abrir](https://azevedothamirest.github.io/qa-scout/) |

## 🔒 Privacidade

| | |
|---|---|
| 💾 **Tudo local** | Os dados ficam no navegador de quem usa |
| 🚫 **Sem servidor** | Sem conta, sem login, sem envio de dados |
| 📜 **Documentado** | [Política de privacidade](site/privacidade.html) · [Termos de uso](site/termos.html) |
| 🏢 **Para a sua empresa** | [Segurança e compliance](docs/seguranca.md), para o time de segurança avaliar |

## 🛠️ Para quem quer mexer no código

[Guia de desenvolvimento](docs/desenvolvimento.md) · [Escopo](docs/escopo.md) · [Changelog](CHANGELOG.md) · [Como contribuir](CONTRIBUTING.md)

## 💬 Ideias e feedback

Bugs, ideias e críticas: [abra uma issue](https://github.com/azevedothamirest/qa-scout/issues/new/choose) ou veja [como me mandar](CONTRIBUTING.md).

---

<div align="center">

Feito por [Thamires Azevedo](https://azevedothamirest.github.io) · QA Sênior · [@qa.thami](https://www.instagram.com/qa.thami/)

<sub>Licença [MIT](LICENSE)</sub>

</div>
