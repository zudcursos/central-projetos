# Central da Zu

Painel com todos os meus projetos, códigos, prompts e apps. Ele se preenche sozinho a partir do GitHub.

**Endereço depois de publicado:** https://zudcursos.github.io/central-projetos/

## Como a Central encontra as coisas

| O que aparece | De onde vem | Preciso fazer algo? |
|---|---|---|
| Lista de projetos | Seus repositórios no GitHub | Não |
| Descrição | Campo "About" do repositório | Não |
| Botão "Abrir app" | GitHub Pages ou campo "Website" do repositório | Não |
| Data de atualização | Último envio de código | Não |
| Nome com acento, status, próximo passo, links extras | Arquivo `projeto.json` no repositório | Uma vez (a Central cria com 1 clique) |
| Prompts | Pasta `prompts/` no repositório (arquivos `.md` ou `.txt`) | Salvar o prompt lá |
| Projetos sem código (planners, Instagram) | `projetos-extras.json` nesta Central | Editar quando mudar algo |

## A ficha `projeto.json`

Veja `modelo-projeto.json`. Campos:

- `nome`: com acentos, do jeito que você quer ver
- `tipo`: `app`, `produto` ou `conteudo`
- `status`: `ideia`, `andamento`, `teste`, `ar` ou `pausado`
- `descricao`, `proximo`, `tecnologia`: texto livre
- `links`: `{ "Rótulo": "https://..." }`, quantos quiser
- `ocultar`: `true` para esconder da Central

## Para atualizar o próprio app

Edite os arquivos aqui no GitHub e faça o commit. Em 1 ou 2 minutos o GitHub Pages publica a versão nova.
