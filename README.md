# Achadinhos

SPA demonstrativa para descoberta de produtos e ofertas. Projeto acadêmico da disciplina de Integração Contínua.

## 1. Sobre o projeto
O Achadinhos é uma vitrine digital que permite explorar produtos, pesquisar itens, filtrar por categoria, ordenar preços e salvar favoritos. Os preços e ofertas são ilustrativos e os dados ficam em um arquivo JSON.

## 2. Serviço proposto
Oferecer uma experiência simples para encontrar produtos interessantes em diferentes categorias. A interface prevê espaço para conteúdos patrocinados, sem implementar monetização.

## 3. Funcionalidades
- Catálogo de produtos;
- busca por nome ou categoria;
- filtros por categoria;
- ordenação por preço e nome;
- favoritos persistidos no localStorage;
- modal de detalhes;
- layout responsivo.

## 4. Tecnologias utilizadas
HTML5, CSS3, JavaScript ES Modules, JSON, Node.js, ESLint, Node Test Runner e GitHub Actions.

## 5. Arquitetura da aplicação
- `index.html`: estrutura da SPA;
- `src/styles.css`: estilos e responsividade;
- `src/app.js`: interação com a interface;
- `src/catalog.js`: funções de busca, filtro, ordenação e formatação;
- `src/products.json`: dados demonstrativos;
- `tests/`: testes automatizados;
- `scripts/build.js`: geração do diretório de produção.

Não há backend. Os dados são estáticos e os favoritos ficam no armazenamento local do navegador.

## 6. Estratégia de branches e versionamento
- `main`: versão estável, publicada;
- `develop`: integração do desenvolvimento;
- `feature/nome-da-funcionalidade`: desenvolvimento isolado de funcionalidades.

Fluxo recomendado: criar branch `feature`, implementar e testar, abrir Pull Request para `develop`, validar e depois integrar `develop` em `main` por Pull Request. Utilizar mensagens de commit objetivas, por exemplo `feat: adiciona filtro por categoria` e `fix: corrige busca de produtos`.

## 7. Pipeline CI/CD
O workflow `.github/workflows/ci.yml` executa em push para `main`/`develop`, Pull Requests para `main` e execução manual. Instala dependências, executa ESLint, testes, build e armazena `dist/` como artefato.

O workflow `deploy.yml` valida o projeto, gera o build e publica o conteúdo de `dist/` no GitHub Pages quando há push em `main`.

## 8. Testes automatizados
Os testes ficam em `tests/catalog.test.js` e utilizam o test runner nativo do Node.js. São verificados busca, filtro por categoria, favoritos, ordenação e formatação monetária. Execute com `npm test`.

## 9. Qualidade de código
ESLint verifica problemas estáticos e variáveis não utilizadas. Execute com `npm run lint`. Uma falha interrompe o workflow.

## 10. Segurança
O workflow `codeql.yml` executa análise estática de JavaScript com CodeQL. O pipeline usa permissões mínimas declaradas nos workflows. O projeto não contém credenciais ou chaves privadas. A análise de dependências é realizada com `npm audit` localmente ou pode ser adicionada ao pipeline. Ative também Dependabot e Secret Scanning nas configurações de segurança do repositório, quando disponíveis.

## 11. Build e artefatos
`npm run build` cria a pasta `dist/`, que contém o HTML e os arquivos estáticos necessários. O workflow de CI armazena essa pasta como artefato `achadinhos-build`.

## 12. Deploy
A publicação é feita pelo GitHub Pages usando o workflow `deploy.yml`. No GitHub, acesse **Settings > Pages** e selecione **GitHub Actions** como fonte de publicação. O endereço segue o formato `https://USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## 13. Monitoramento e observabilidade
O workflow `monitor.yml` executa a cada seis horas e também pode ser iniciado manualmente. Ele acessa a URL pública, verifica o código HTTP e procura o texto “Achadinhos”. O resultado fica no histórico de Actions. Após criar o repositório e publicar o site, confira se a URL gerada corresponde à URL usada no monitoramento; se o repositório tiver nome diferente ou domínio personalizado, ajuste `SITE_URL`.

## 14. Docker (opcional)
Docker não foi incluído nesta primeira versão porque é um requisito bônus e não é necessário para a aplicação estática.

## 15. Evidências
Adicionar após a execução real:
- link do repositório;
- link da aplicação publicada;
- captura do pipeline concluído;
- execução dos testes;
- artefato `achadinhos-build`;
- execução do monitoramento;
- análise CodeQL;
- vídeo de apresentação.

## Como executar localmente
Requisitos: Node.js 22 ou superior e npm.

1. Instale as dependências: `npm install`
2. Execute a análise: `npm run lint`
3. Execute os testes: `npm test`
4. Gere o build: `npm run build`
5. Para visualizar, use um servidor estático na raiz do projeto. Por exemplo: `npx http-server .`

## Observações
Os produtos, preços, descontos e descrições são dados fictícios para demonstração acadêmica. As imagens são carregadas de fontes externas.
