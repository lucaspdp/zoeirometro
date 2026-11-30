<div align="center">

**Português** · [English](README.en.md) · [Español](README.es.md)

# Zoeirômetro

**O cartório que reconhece a firma do seu GitHub.**

Um analisador de perfil com senso de humor: dá nota, zoa o que encontra e ainda diz o que consertar.

![HTML, CSS e JS](https://img.shields.io/badge/HTML%20%C2%B7%20CSS%20%C2%B7%20JS-sem%20build-1d5a4c?style=flat-square)
![Idiomas](https://img.shields.io/badge/idiomas-pt%20%7C%20en%20%7C%20es-c9a544?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/roda%20em-GitHub%20Pages-b81f47?style=flat-square)
[![Estrelas](https://img.shields.io/github/stars/lucaspdp/zoeirometro?style=flat-square&color=c9a544)](https://github.com/lucaspdp/zoeirometro/stargazers)

**[Abrir o Zoeirômetro](https://lucaspdp.github.io/zoeirometro/)**

<img src="docs/inicio.png" alt="Tela inicial do Zoeirômetro" width="820">

</div>

## O que ele faz

Você digita um usuário do GitHub e recebe um laudo: uma nota de 0 a 100, um título, um carimbo e uma frase atravessada para cada um dos oito exames. Embaixo vem a lista do que fazer para melhorar, em ordem de quanto cada item rende na nota.

<div align="center">
<img src="docs/laudo.png" alt="Exemplo de laudo" width="640">
</div>

O resultado não tem nada de aleatório. As frases são escolhidas a partir do nome do usuário e da faixa de cada exame, então o mesmo perfil com os mesmos dados sempre gera o mesmo laudo. A conta inteira fica visível na seção "Como a nota foi calculada".

## Os oito exames

| Exame | Peso | O que olha |
| --- | :---: | --- |
| Vitrine | 15 | Nome, bio, local, site, contato e README de perfil |
| Capricho | 15 | Descrição, licença, tópicos e site dos repositórios |
| Pulso | 15 | Quão recente foi o último push e quantos projetos se mexeram no ano |
| Fama | 15 | Estrelas e seguidores, em escala logarítmica |
| Zeladoria | 10 | Repositórios parados há mais de 2 anos sem arquivar |
| Autoria | 10 | Projetos próprios contra forks |
| Repertório | 10 | Quantidade de linguagens diferentes |
| Tração | 10 | Índice h de estrelas e forks recebidos |

## Widgets para o README

Depois do laudo dá para baixar três imagens (SVG ou PNG) e copiar o Markdown pronto.

<div align="center">

<img src="docs/carteirinha.svg" alt="Widget carteirinha" width="520">

<img src="docs/radar.svg" alt="Widget radar" width="380">

<img src="docs/selo.svg" alt="Widget selo" width="340">

</div>

As imagens acima são de um perfil fictício.

### Widgets sempre atualizados

Os arquivos baixados pelo site são estáticos. Para não precisar gerar de novo na mão, o projeto tem uma GitHub Action que refaz os três widgets e faz o commit só quando algo mudou.

No repositório do seu perfil (aquele com o seu nome de usuário), crie `.github/workflows/zoeirometro.yml`:

```yaml
name: Zoeirômetro

on:
  schedule:
    - cron: '0 6 * * 1' # toda segunda, 06:00 UTC
  workflow_dispatch:

permissions:
  contents: write

jobs:
  widgets:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: lucaspdp/zoeirometro@main
        with:
          lang: pt
```

Depois é só referenciar os arquivos no README do perfil:

```markdown
[![Meu laudo no Zoeirômetro](./zoeirometro-carteirinha.svg)](https://lucaspdp.github.io/zoeirometro/?u=SEU-USUARIO)
```

| Opção | Padrão | Para que serve |
| --- | --- | --- |
| `username` | dono do repositório | Usuário a analisar |
| `lang` | `pt` | Idioma dos widgets: `pt`, `en` ou `es` |
| `output-dir` | `.` | Pasta onde os SVGs são gravados |
| `commit` | `true` | Faz commit e push quando algum widget muda |
| `commit-message` | `Atualiza widgets do Zoeirômetro` | Mensagem do commit |

Os arquivos gerados são `zoeirometro-carteirinha.svg`, `zoeirometro-radar.svg` e `zoeirometro-selo.svg`. Dá para rodar o mesmo gerador na sua máquina:

```
node scripts/gerar-widgets.js seu-usuario pt pasta-de-saida
```

## Idiomas

Português, inglês e espanhol, cada um com a sua própria página: `/pt/`, `/en/` e `/es/`. A raiz do site só detecta o idioma do navegador e redireciona; quem troca pelo seletor no canto da página tem a escolha lembrada na próxima visita.

```
/?u=usuario           abre no idioma do visitante
/en/?u=usuario        abre direto em inglês
```

A nota é a mesma nos três; só os textos mudam.

## SEO

Cada página de idioma já sai com título e descrição próprios, `canonical`, `hreflang` apontando para as outras duas, Open Graph, Twitter Card e dados estruturados. Há também um `sitemap.xml`.

Os endereços nas tags apontam para `lucaspdp.github.io/zoeirometro`. Se o site mudar de lugar, troque esse trecho nos arquivos `.html` e no `sitemap.xml`. Depois de publicado, vale cadastrar o site no Google Search Console e enviar o `sitemap.xml`.

## Rodando

Não tem dependência nem build. Abra o `index.html` direto no navegador ou suba um servidor qualquer:

```
python3 -m http.server 8000
```

Para publicar, ative o GitHub Pages no repositório (Settings, Pages, branch `main`, pasta raiz).

## Por dentro

```
index.html        detecta o idioma e redireciona
pt/ en/ es/       a página de cada idioma
css/style.css
js/engine.js      métricas, pesos e recomendações
js/i18n/          textos e piadas de cada idioma
js/widgets.js     rosácea e widgets em SVG
js/app.js         API do GitHub, tela e downloads
scripts/          gerador de widgets para rodar fora do navegador
action.yml        a GitHub Action
img/              imagens de compartilhamento
sitemap.xml
```

Para adicionar um idioma, copie uma das pastas de página e o arquivo correspondente em `js/i18n/`, traduza os dois e inclua o novo código na lista do `index.html` da raiz, nos links do seletor e no `sitemap.xml`.

## Limites

- Tudo roda no navegador de quem acessa, usando só dados públicos. Nada é enviado para servidor próprio.
- Sem token, a API do GitHub libera 60 requisições por hora por IP. Cada análise usa de 2 a 6 e fica em cache por 15 minutos.
- Perfis com mais de 500 repositórios são analisados pelos 500 primeiros.
- O contador de laudos usa um serviço gratuito de terceiros (Abacus). Ele só recebe um +1 por análise, sem o nome do usuário. Se o serviço sair do ar, o contador some e o resto continua funcionando.

## Autor

Feito por [@lucaspdp](https://github.com/lucaspdp). Se o laudo te fez rir, deixe uma [estrela](https://github.com/lucaspdp/zoeirometro). Achou um problema ou tem uma piada melhor? Abra uma [issue](https://github.com/lucaspdp/zoeirometro/issues).
