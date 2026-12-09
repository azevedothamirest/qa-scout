<div align="center">

<img src="../loja/bloco-letreiro-1400x560.png" alt="QA Scout" width="100%">

# QA Scout

### Explora con una misión. Vuelve con evidencia.

**Extensión de Chrome y servidor MCP para pruebas exploratorias basadas en sesiones (SBTM).<br>Tú exploras; él lo registra todo y te entrega el informe y el bug listos para el equipo.**

[![Chrome Web Store](https://img.shields.io/badge/Instalar-Chrome%20Web%20Store-3DF5A7?style=for-the-badge&logo=googlechrome&logoColor=1C1C1C&labelColor=1C1C1C)](https://chromewebstore.google.com/detail/qa-scout/goffncpkhonlejcokjgiobomlpiefpin)
[![Demo](https://img.shields.io/badge/Ver%20la%20demo-heur%C3%ADsticas-296F82?style=for-the-badge&logo=githubpages&logoColor=white&labelColor=1C1C1C)](https://azevedothamirest.github.io/qa-scout/)

[![Tests](https://github.com/azevedothamirest/qa-scout/actions/workflows/ci.yml/badge.svg?event=pull_request)](https://github.com/azevedothamirest/qa-scout/actions/workflows/ci.yml?query=event%3Apull_request)
![Versión](https://img.shields.io/badge/versi%C3%B3n-1.2.5-3DF5A7)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white)
![MCP](https://img.shields.io/badge/MCP-Claude-D97757?logo=anthropic&logoColor=white)
![Idiomas](https://img.shields.io/badge/idiomas-4-296F82)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-yellow)](../../LICENSE)

[🇧🇷 Português (Brasil)](../../README.md) · [🇵🇹 Português (Portugal)](README.pt-PT.md) · [🇺🇸 English](README.en.md) · 🇪🇸 Español

[Por qué existe](#-por-qué-existe) ·
[Qué hace](#-qué-hace) ·
[Cómo usarlo](#-cómo-usarlo) ·
[Privacidad](#-privacidad) ·
[Comentarios](#-ideas-y-comentarios)

</div>

---

> [!TIP]
> **¿Primera vez?** Sigue el [tutorial](../tutorial.md) — unos 10 minutos (en portugués).
> **¿Ya lo usaste?** [Cuéntanos qué tal](https://github.com/azevedothamirest/qa-scout/issues/new/choose): bugs, ideas y críticas son muy bienvenidos.

## 💡 Por qué existe

La prueba exploratoria suele ser un trabajo invisible: encuentra los bugs más interesantes, pero deja poco rastro.

QA Scout le da **estructura sin convertirla en un guion** y transforma la sesión en **evidencia que Producto y Desarrollo pueden leer**.

## ✨ Qué hace

<table>
<tr>
<td width="50%" valign="top">

### 🧭 Organiza la sesión
- **Charter** y **cronómetro**
- Notas por tipo: bug, duda, idea, riesgo, observación
- Atajos de teclado y capturas de pantalla

</td>
<td width="50%" valign="top">

### 🎥 Captura por sí solo
- Clics, campos y páginas visitadas
- Errores de **consola** y fallos de **red**
- **Pasos para reproducir** generados automáticamente

</td>
</tr>
<tr>
<td valign="top">

### 📄 Lo entrega listo
- Informe en **Markdown** o **PDF**
- Bug listo para **Jira** o **GitHub**

</td>
<td valign="top">

### 🌍 Para cualquier equipo
- Portugués (BR y PT), inglés y español
- [Presentación en PDF](../apresentacao/) para mostrar a tu equipo

</td>
</tr>
</table>

👉 Lista completa en [funcionalidades](../funcionalidades.md) (en portugués).

## 📸 Por dentro

| Sesión | Informe | Heurísticas |
|:---:|:---:|:---:|
| <img src="../loja/captura-1-sessao.png" alt="Sesión en curso"> | <img src="../loja/captura-2-relatorio.png" alt="Informe de la sesión"> | <img src="../loja/captura-3-heuristicas.png" alt="Heurísticas de prueba"> |

## ⚙️ Cómo funciona

```mermaid
flowchart LR
    A["🎯 Charter<br/>misión de la sesión"] --> B["⏱️ Exploración<br/>con cronómetro"]
    B --> C["🎥 Captura automática<br/>clics · consola · red · capturas"]
    C --> D["📝 Revisión<br/>tus notas + evidencias"]
    D --> E["📄 Informe<br/>Markdown · PDF"]
    D --> F["🐞 Bug listo<br/>Jira · GitHub"]
```

## 🚀 Cómo usarlo

| | Forma | Para quién | Guía |
|---|---|---|---|
| 🧩 | **Extensión de Chrome** | El día a día, en el panel lateral | [extensión](../extensao.md) |
| 🧪 | **Navegador de pruebas** | Un comando, sin tocar tu Chrome | [navegador](../navegador.md) |
| 🤖 | **Con Claude (MCP)** | Claude conduce la sesión contigo | [MCP](../mcp.md) |
| 🌐 | **Sitio web** | Conocerlo, ver la demo y las heurísticas | [abrir](https://azevedothamirest.github.io/qa-scout/) |

<sub>Las guías están en portugués.</sub>

## 🔒 Privacidad

| | |
|---|---|
| 💾 **Todo local** | Los datos quedan en el navegador de quien lo usa |
| 🚫 **Sin servidor** | Sin cuenta, sin login, sin envío de datos |
| 📜 **Documentado** | [Política de privacidad](../../site/privacidade.es.html) · [Términos de uso](../../site/termos.es.html) |
| 🏢 **Para tu empresa** | [Seguridad y cumplimiento](../seguranca.md), para que lo evalúe tu equipo de seguridad (en portugués) |

## 🛠️ Para quien quiera tocar el código

[Guía de desarrollo](../desenvolvimento.md) · [Alcance](../escopo.md) · [Changelog](../../CHANGELOG.md) · [Cómo contribuir](../../CONTRIBUTING.md)

## 💬 Ideas y comentarios

Bugs, ideas y críticas: [abre una issue](https://github.com/azevedothamirest/qa-scout/issues/new/choose) o consulta [cómo enviarlos](../../CONTRIBUTING.md).

---

<div align="center">

Hecho por [Thamires Azevedo](https://azevedothamirest.github.io) · QA Senior · [@qa.thami](https://www.instagram.com/qa.thami/)

<sub>Licencia [MIT](../../LICENSE)</sub>

</div>
