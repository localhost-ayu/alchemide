<div align="center">

<img src="src-tauri/icons/icon.svg" width="128" height="128" alt="Ícone do Alchemide: um frasco com uma poção verde e bolhas flutuando" />

# Alchemide

**Um editor de código leve que fica do seu jeito: temas por humor, um editor de temas ao vivo e tudo que o dia a dia de desenvolvimento web pede.**

[![CI](https://github.com/localhost-ayu/alchemide/actions/workflows/ci.yml/badge.svg)](https://github.com/localhost-ayu/alchemide/actions/workflows/ci.yml)
[![Última versão](https://img.shields.io/github/v/release/localhost-ayu/alchemide?color=b6f24a&label=vers%C3%A3o)](https://github.com/localhost-ayu/alchemide/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/localhost-ayu/alchemide/total?color=ff7ac6)](https://github.com/localhost-ayu/alchemide/releases)
[![Licença: GPL v3](https://img.shields.io/badge/licen%C3%A7a-GPL--3.0-8E7CC3)](LICENSE)
![Plataformas](https://img.shields.io/badge/plataformas-Windows%20%7C%20Linux%20%7C%20WSL-ffc857)
[![Feito com Tauri](https://img.shields.io/badge/feito%20com-Tauri%202-24C8DB)](https://v2.tauri.app)
[![CodeMirror 6](https://img.shields.io/badge/editor-CodeMirror%206-d30707)](https://codemirror.net)

[English](README.md) · Português

<img src=".github/assets/screenshot-editor.png" width="900" alt="Alchemide editando um componente React, com o explorador à esquerda, o blame na linha do cursor e o minimapa à direita" />

</div>

---

## O que é

O Alchemide é um editor de código para Windows e Linux (incluindo WSL). Abre rápido, é leve e cobre o dia a dia: editor com servidores de linguagem, Git, terminal e Docker na mesma janela.

O diferencial é o quanto dá para mudar sem mexer em arquivo CSS. Escolha um tema pelo humor e ajuste cores, painéis de vidro, papel de parede ou vídeo, mascote, cantos e fontes num editor ao vivo.

## Recursos

### Edição

- **Realce de sintaxe** para PHP, JavaScript, TypeScript, JSX/TSX, SQL, Markdown, HTML, CSS, JSON, Rust, Python e Go
- **Servidores de linguagem que você instala:** autocompletar, hover, erros na linha e ir para a definição (`F12`) com Intelephense (PHP), `typescript-language-server` (JS/TS/React) e `sqls` (SQL)
- **Snippets** no formato do VS Code: seus próprios arquivos, importação do VS Code e pacotes prontos para PHP, Laravel, CodeIgniter 3 e 4, JS/TS, Node.js, React, Next.js, Rust, Python, Go, SQL e SQL Server ([docs/snippets.md](docs/snippets.md))
- **Minimapa** flutuando sobre o código, com tamanho, posição e opacidade ajustáveis
- **Prévia de Markdown**, blame na linha do cursor e abas que mostram a pasta quando os nomes se repetem

### Projeto e ferramentas

- **Explorador:** criar, renomear e apagar para a lixeira; arquivos ignorados pelo git (como `.env`) esmaecidos, agrupados ou ocultos; projetos recentes (`Ctrl+Alt+O`)
- **Git:** painel com alterações, stage e commit, histórico com marcação de local/enviado, seletor de branch com busca e criação, e uma aba de alterações não commitadas com diff lado a lado
- **Terminal** com perfis automáticos de Windows, Linux e WSL, paletas, fonte e cursor próprios
- **Painel Docker:** containers rodando e parados, iniciar, parar, reiniciar e logs sem abrir o Docker Desktop ([docs/docker.md](docs/docker.md))
- **Paleta de comandos** (`Ctrl+Shift+P`), abertura rápida (`Ctrl+P`) e busca e substituição no projeto (`Ctrl+Shift+F`)

### Do seu jeito

<div align="center">
<img src=".github/assets/screenshot-themes.png" width="900" alt="O editor de temas aberto ao lado do código: forma, fonte da interface, vidro, fundo e mascote" />
</div>

- **Temas por humor** (`Ctrl+K M`) e um **editor de temas ao vivo** (`Ctrl+K E`): cores com dicas de contraste, painéis de vidro, papéis de parede e vídeos, um mascote arrastável (PNG, WebP ou GIF), cantos e fonte da interface ([docs/themes.md](docs/themes.md))
- **Importação de temas de cores do VS Code**, das extensões instaladas ou de um arquivo `.json`
- **Layout:** barra de atividades, barra lateral e terminal redimensionáveis, barra de menus que se esconde, barra de status e abas ocultáveis, e modo zen ([docs/layout.md](docs/layout.md))
- **Conforto:** seis fontes de código incluídas ou qualquer fonte instalada, tamanhos separados para editor e terminal, altura de linha, ligaduras, zoom da interface (`Ctrl+=`, `Ctrl+-`, `Ctrl+0`), atalhos editáveis e configurações com busca
- **Interface em português do Brasil ou inglês**, seguindo o sistema por padrão

## Instalação

Baixe o instalador do seu sistema na [última versão](https://github.com/localhost-ayu/alchemide/releases/latest).

| Sistema | Arquivo                            | Observações                                                                                               |
| ------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------- |
| Windows | `Alchemide_<versão>_x64_en-US.msi` | Instala para todos os usuários em `Program Files` (precisa de admin). Recomendado em máquinas de trabalho |
| Windows | `Alchemide_<versão>_x64-setup.exe` | Instala só para você em `%LOCALAPPDATA%`, sem admin                                                       |
| Linux   | `.deb`, `.rpm` ou `.AppImage`      | O AppImage pode precisar de `libfuse2`                                                                    |

O Alchemide se atualiza sozinho ao abrir (dá para desligar nas Configurações); o `.deb` e o `.rpm` são atualizados instalando o pacote novo.

Os builds de Windows ainda não são assinados, então o SmartScreen mostra um aviso na primeira instalação: escolha "Mais informações" → "Executar assim mesmo". Antivírus corporativos como o SentinelOne podem bloquear o app até o time de TI liberar.

## Status

O Alchemide está em desenvolvimento ativo (`0.x`). Espere mudanças entre versões até a `1.0`; o [CHANGELOG](CHANGELOG.md) lista todas.

## Compilando o código

Requisitos:

- Node.js LTS e pnpm (`corepack enable`)
- Rust stable
- Os [pré-requisitos do Tauri 2](https://v2.tauri.app/start/prerequisites/) para o seu sistema

```sh
pnpm install
pnpm dev          # app desktop com hot reload
pnpm dev:web      # só a interface, no navegador, com backend simulado
pnpm tauri build  # instaladores em src-tauri/target/release/bundle
```

Verificações:

```sh
pnpm check        # lint, typecheck, Vitest e cargo test
pnpm test:e2e     # Playwright sobre o pnpm dev:web (primeira vez: pnpm exec playwright install chromium)
```

Um dev container com o toolchain de Linux fica em `.devcontainer/`.

### Organização do repositório

| Caminho        | O que tem                                                                 |
| -------------- | ------------------------------------------------------------------------- |
| `src/features` | Uma pasta por recurso (editor, explorer, git, themes…)                    |
| `src/lib`      | Código compartilhado: IPC (`ipc.ts` e o mock), i18n, comandos, tipos      |
| `src-tauri`    | Backend em Rust: arquivos, Git, terminal, Docker, servidores de linguagem |
| `tests/e2e`    | Testes Playwright sobre o backend simulado                                |
| `docs`         | Arquitetura, guias dos recursos e [decisões](docs/decisions)              |

Comece por [docs/architecture.md](docs/architecture.md).

## Contribuindo

Contribuições são bem-vindas. Leia o [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir um pull request e siga o [Código de Conduta](CODE_OF_CONDUCT.md).

## Segurança

Achou uma vulnerabilidade? Veja o [SECURITY.md](SECURITY.md) e reporte de forma privada.

## Licença

O Alchemide é software livre sob a [GNU General Public License v3.0](LICENSE). O uso do app também está sujeito aos [Termos de Uso](TERMS.md).
