# 🚀 AutomacaoFinch - Projeto de Automação de Testes com Cypress

## 📋 Visão Geral

Este projeto contém uma suíte completa de testes automatizados desenvolvida com **Cypress** para validar funcionalidades de um e-commerce. O projeto está estruturado seguindo o padrão **Page Object Model (POM)** para melhor organização e manutenibilidade dos testes.

## 🎯 Site Testado

**URL Base:** `https://automationpratice.com.br`

## 🏗️ Estrutura do Projeto

```
AutomacaoFinch/
├── cypress/
│   ├── e2e/                    # Arquivos de teste
│   │   ├── carro1.cy.js       # Testes do carrinho de compras
│   │   ├── funcionalidade.cy.js # Testes de funcionalidades gerais
│   │   └── login.cy.js        # Testes de autenticação
│   ├── pages/                  # Page Objects (POM)
│   │   ├── carro1.js          # Page Object do carrinho
│   │   ├── funcionalidade.js  # Page Object de funcionalidades
│   │   └── login.js           # Page Object de login
│   ├── support/               # Configurações e comandos customizados
│   │   ├── commands.js        # Comandos customizados do Cypress
│   │   └── e2e.js            # Configurações globais
│   ├── fixtures/              # Dados de teste
│   │   ├── SucessoAutomacao.png
│   │   └── example.json
│   └── videos/                # Gravações dos testes
├── cypress.config.js          # Configuração principal do Cypress
├── package.json              # Dependências e scripts
└── README.md                 # Este arquivo
```

## 🧪 Testes Implementados

### 1. **Login (login.cy.js)**
**Objetivo:** Validar o processo de autenticação do usuário

**Funcionalidades testadas:**
- ✅ Acesso à página de login
- ✅ Preenchimento de credenciais válidas
- ✅ Validação de login bem-sucedido
- ✅ Verificação de mensagem de confirmação
- ✅ Redirecionamento pós-login

**Credenciais utilizadas:**
- Email: `teste@gmail.com`
- Senha: `123456`

**Validações:**
- Mensagem "Login realizado" é exibida
- Usuário é redirecionado para área logada

### 2. **Carrinho de Compras (carro1.cy.js)**
**Objetivo:** Testar funcionalidades do carrinho de compras vazio

**Funcionalidades testadas:**
- ✅ Login do usuário
- ✅ Navegação para o carrinho
- ✅ Abertura do offcanvas do carrinho
- ✅ Validação de carrinho vazio
- ✅ Interação com elementos do carrinho

**Recursos implementados:**
- Comando customizado `cy.openCart()` para abrir o carrinho
- Seletores robustos que evitam `:nth-child()`
- Fallbacks para diferentes estruturas de DOM
- Suporte a XPath para elementos específicos

### 3. **Funcionalidades Gerais (funcionalidade.cy.js)**
**Objetivo:** Testar funcionalidades básicas da aplicação

**Funcionalidades testadas:**
- ✅ Acesso à página de login
- ✅ Tentativa de login com campos vazios
- ✅ Validação de comportamento com dados inválidos

## 🛠️ Tecnologias e Dependências

### Principais Tecnologias:
- **Cypress 14.0.1** - Framework de testes E2E
- **@faker-js/faker 10.1.0** - Geração de dados fake para testes
- **cypress-xpath 2.0.1** - Suporte a seletores XPath

### Configurações Especiais:
- **Gravação de vídeos** habilitada para todos os testes
- **Screenshots** automáticos em caso de falha
- **Compressão de vídeo** configurada (32%)
- **Suporte a XPath** habilitado globalmente

## 🎮 Comandos Customizados

### `cy.openCart()`
Comando robusto para abrir o carrinho de compras com múltiplas estratégias:

```javascript
cy.openCart() // Abre o carrinho usando seletores resilientes
```

**Estratégias implementadas:**
1. Seletores CSS robustos (`a.offcanvas-toggle`, `button.offcanvas-toggle`)
2. Atributos data (`[data-bs-toggle="offcanvas"]`, `[data-toggle="offcanvas"]`)
3. Seletores por href (`a[href*="#offcanvas"]`, `a[href*="cart"]`)
4. Fallback por texto visível (`/Carrinho|Cart|Shopping/i`)
5. Tratamento de erros com mensagens claras

## 🚀 Como Executar os Testes

### Pré-requisitos:
- Node.js instalado
- NPM ou Yarn

### Instalação:
```bash
npm install
```

### Executar Cypress (Interface Gráfica):
```bash
npm run cypress:open
```

### Executar Testes via Linha de Comando:
```bash
npx cypress run
```

### Executar Teste Específico:
```bash
npx cypress run --spec "cypress/e2e/login.cy.js"
```

## 📊 Recursos de Monitoramento

### Gravação de Vídeos:
- Todos os testes são gravados automaticamente
- Vídeos salvos em `cypress/videos/`
- Compressão otimizada para economia de espaço

### Screenshots:
- Captura automática em caso de falha
- Útil para debugging e análise de problemas

### Relatórios:
- Relatórios detalhados no terminal
- Logs estruturados para cada etapa do teste

## 🔧 Configurações Avançadas

### Timeouts Personalizados:
- Aguarda até 10 segundos para elementos críticos
- Timeouts específicos para diferentes tipos de interação

### Seletores Resilientes:
- Evita seletores frágeis como `:nth-child()`
- Prioriza atributos semânticos e estáveis
- Múltiplas estratégias de fallback

### Tratamento de Erros:
- Mensagens de erro claras e informativas
- Validações condicionais para diferentes cenários
- Logs detalhados para debugging

## 📈 Padrões e Boas Práticas

### Page Object Model (POM):
- Separação clara entre testes e implementação
- Reutilização de código
- Manutenibilidade aprimorada

### Dados de Teste:
- Uso do Faker.js para dados dinâmicos
- Sanitização de dados (remoção de acentos)
- Validação de limites de caracteres

### Seletores Estáveis:
- Priorização de IDs e classes semânticas
- Evita seletores baseados em posição
- Implementação de múltiplas estratégias

## 🐛 Debugging e Troubleshooting

### Problemas Comuns:

1. **Elemento não encontrado:**
   - Verificar se está na página correta
   - Aguardar carregamento do header/DOM
   - Usar comandos customizados com fallbacks

2. **Timeouts:**
   - Aumentar timeout para elementos lentos
   - Verificar conectividade com o site
   - Validar seletores utilizados

3. **Testes instáveis:**
   - Usar `cy.wait()` estrategicamente
   - Implementar validações condicionais
   - Verificar estado da aplicação antes de interagir

## 📝 Logs e Evidências

### Estrutura de Logs:
- Cada teste gera logs detalhados
- Vídeos completos da execução
- Screenshots em pontos críticos

### Análise de Falhas:
- Vídeos mostram exatamente onde o teste falhou
- Screenshots capturam o estado da tela
- Logs do console disponíveis para debugging

## 🔄 Manutenção e Evolução

### Adição de Novos Testes:
1. Criar arquivo `.cy.js` em `cypress/e2e/`
2. Implementar Page Object correspondente em `cypress/pages/`
3. Seguir padrões estabelecidos no projeto

### Atualização de Seletores:
1. Priorizar seletores semânticos
2. Implementar fallbacks quando necessário
3. Testar em diferentes cenários

### Melhorias Contínuas:
- Monitorar taxa de sucesso dos testes
- Otimizar seletores baseado em falhas
- Expandir cobertura de testes conforme necessário

---

## 👥 Contribuição

Para contribuir com este projeto:
1. Siga os padrões estabelecidos
2. Implemente testes robustos e resilientes
3. Documente mudanças significativas
4. Teste thoroughly antes de submeter

---

**Desenvolvido com ❤️ usando Cypress para automação de testes E2E**
