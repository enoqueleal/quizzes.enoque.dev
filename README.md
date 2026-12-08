# quizzes.enoque.dev

Quizzes de programação do [enoque.dev](https://enoque.dev/), publicados em <https://quizzes.enoque.dev/>.

| Endereço | Pasta | O que é |
|---|---|---|
| `/` | `index.html` | Catálogo: lista todos os quizzes |
| `/design-patterns/` | `design-patterns/` | Design Patterns Quiz |
| `/aws/` | `aws/` | AWS Quiz: os principais serviços da AWS |
| `/shared/` | `shared/` | Estilos e scripts comuns |

Tudo é HTML, CSS e JavaScript estáticos, sem build e sem dependências.

## Rodar localmente

```sh
python3 -m http.server 8767
```

Abra <http://localhost:8767/>. Os caminhos são absolutos (`/shared/...`), então sirva a raiz do repositório, e não uma subpasta.

## Organização

```
index.html            catálogo
shared/
  base.css            paleta, fontes, temas claro/escuro, cabeçalho, cartão e botões
  catalog.css         estilos do catálogo
  catalog.js          lista de quizzes (a única a editar para publicar um quiz)
  catalog-page.js     monta o catálogo e o seletor de idioma
  prefs.js            contrato de preferências (ver abaixo)
  quiz.js             motor dos quizzes: telas, pontuação, feedback, revisão e teclado
  quiz.css            estilos dos quizzes
  quiz-i18n.js        textos de interface (PT/EN) e escolha do idioma
design-patterns/      um quiz por pasta, só com o conteúdo dele
  index.html          igual ao dos outros quizzes, exceto <title> e description
  content.js          textos do quiz: título, descrição, tela inicial e link do blog
  questions.js        perguntas, alternativas, resposta certa e explicações
aws/
  index.html  content.js  questions.js
```

Cada quiz carrega `/shared/base.css`, `/shared/prefs.js` e o motor (`/shared/quiz.*`), e tem no cabeçalho o link "← Quizzes", que leva ao catálogo. O catálogo tem o link "← enoque.dev".

## Adicionar um quiz

1. Crie a pasta na raiz, por exemplo `java/`, copiando `index.html`, `content.js` e `questions.js` de um quiz existente.
2. No `index.html`, troque só o `<title>` e a `description`. Em `content.js`, escreva os textos do quiz em PT e EN e os links do blog. Em `questions.js`, as perguntas: a resposta certa (`answer`) fica fora dos idiomas, e as alternativas precisam estar na mesma ordem em `pt` e `en`.
3. Adicione a entrada em `shared/catalog.js`, com `id` igual ao nome da pasta, o número de perguntas e os textos do cartão em PT e EN.
4. Acrescente a pasta na linha `cp -R` de `.github/workflows/deploy.yml`.

O motor, o catálogo e os outros quizzes não mudam. Os testes e2e percorrem o `catalog.js`, então o quiz novo já é testado.

## Idioma, tema e preferências

O idioma (`preferredLanguage`: `pt` | `en`) e o tema (`preferredTheme`: `auto` | `light` | `dark`) são compartilhados com <https://enoque.dev/> e <https://blog.enoque.dev/>:

- gravados num cookie com `Domain=enoque.dev`, válido em todos os subdomínios, e no `localStorage`, como reserva;
- lidos primeiro do cookie, depois do `localStorage`;
- o tema é escolhido no blog e aplicado aqui antes do primeiro paint.

O contrato está em `shared/prefs.js`, que é **cópia idêntica** de `js/prefs.js` em [enoqueleal.github.io](https://github.com/enoqueleal/enoqueleal.github.io) e de `assets/prefs.js` em [blog.enoque.dev](https://github.com/enoqueleal/blog.enoque.dev). Ao mudar um, mude os três.

## Deploy

Todo push na `master` roda `.github/workflows/deploy.yml`, que copia `index.html`, `shared/` e as pastas de quiz para `_site/` e publica no GitHub Pages. Arquivos internos (`e2e/`, `openspec/`, `README.md`) não são publicados.

O deploy também pode ser disparado à mão, em Actions → Deploy quizzes → Run workflow, por exemplo para republicar sem um commit novo.

Configuração do repositório: Settings → Pages → Source = "GitHub Actions" e Custom domain = `quizzes.enoque.dev`, com "Enforce HTTPS". No Cloudflare, `CNAME quizzes → enoqueleal.github.io`, em "DNS only".

## Métricas

O catálogo e os quizzes enviam dados para a propriedade GA4 dos quizzes, `G-XL3ZNVC2SJ` (o snippet do `gtag.js` fica no `<head>` de cada `index.html`). Além das visualizações de página, o motor (`shared/quiz.js`) envia eventos, todos com `quiz_id` (nome da pasta) e `language` (`pt` | `en`):

| Evento | Quando | Parâmetros extras |
|---|---|---|
| `quiz_start` | ao começar ou recomeçar | `restart` |
| `quiz_answer` | a cada resposta | `question_id`, `question_number`, `correct` |
| `quiz_complete` | ao chegar ao resultado | `score`, `total`, `percent`, `tier` |

Para usar os parâmetros nos relatórios, registre-os no GA em Admin → Definições personalizadas (dimensões: `quiz_id`, `language`, `question_id`, `tier`; métricas: `score`, `percent`).
