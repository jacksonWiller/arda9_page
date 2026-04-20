# arda9 - Soluções em Software Sob Medida

Website corporativo moderno da **arda9**, uma empresa especializada em desenvolvimento de software customizado, modernização de sistemas e cloud integrations. Desenvolvido com tecnologias front-end de alta performance.

## 📋 Sobre o Projeto

arda9 é uma plataforma web premium que apresenta serviços de desenvolvimento de software, portfólio de projetos e um sistema de contato integrado. O site foi construído com foco em **design neon dark**, performance e responsividade, proporcionando uma experiência visual memorável e profissional.

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** - Biblioteca JavaScript para construção de interfaces
- **TypeScript** - Tipagem estática para maior segurança no código
- **Vite** - Build tool de próxima geração para desenvolvimento rápido
- **CSS3** - Estilização com animações, gradientes e efeitos neon
- **Google Fonts** - Tipografia profissional (Poppins + Roboto Mono)

### Build & Deploy
- **AWS Amplify** - Plataforma para hosting, CI/CD e integração de serviços cloud
- **Node.js** - Runtime JavaScript para dependências e build

### Ferramentas de Desenvolvimento
- **Git** - Controle de versão
- **VS Code** - IDE recomendada
- **ESBuild** - Fast bundler para compilação

## ✨ Características

- **Design Neon Dark**: Interface visualmente impressionante com tema escuro e acentos em cyan/green neon
- **Fully Responsive**: Otimizado para desktop, tablet e mobile
- **Animações Fluidas**: Transições suaves e efeitos interativos (fade-in, glow, slide)
- **Componentes Reativos**: Formulário de contato funcional com gerenciamento de estado
- **Performance Otimizada**: Lazy loading e CSS crítico inline
- **Acessibilidade**: Semântica HTML5 e navegação clara

## 📁 Estrutura do Projeto

```
arda9_page/
├── src/
│   ├── pages/
│   │   └── Home/
│   │       ├── index.tsx          # Componente principal da Home
│   │       └── styles.css         # Estilos neon dark
│   ├── components/
│   │   ├── ProtectedRoute/        # Rota protegida para autenticação
│   │   └── index.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx        # Contexto de autenticação
│   ├── services/
│   │   └── api/
│   │       ├── apiClient.ts       # Cliente HTTP
│   │       └── authService.ts     # Serviço de autenticação
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── amplify/                       # Configuração AWS Amplify
│   ├── backend.ts
│   ├── auth/
│   └── data/
├── .claude/
│   └── SKILL.md                   # Frontend design guidelines
├── vite.config.ts
├── tsconfig.json
├── package.json
├── amplify.yml
└── README.md
```

## 🚀 Como Começar

### Pré-requisitos
- Node.js >= 18.x
- npm ou yarn

### Instalação

1. **Clone o repositório**
   ```bash
   git clone <seu-repositorio>
   cd arda9_page
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   npm run dev
   ```
   O site estará disponível em `http://localhost:5173`

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento local com hot reload
npm run dev

# Build para produção
npm run build

# Pré-visualizar build de produção localmente
npm run preview

# Tipo-check com TypeScript
npm run type-check
```

## 🎨 Customização de Estilos

Os estilos neon dark estão centralizados em `src/pages/Home/styles.css` com variáveis CSS customizáveis:

```css
:root {
  --color-primary: #00d9ff;      /* Cyan neon */
  --color-accent: #00ff88;       /* Green neon */
  --color-dark: #0a0e27;         /* Background dark */
  --color-text: #f0f0f0;         /* Texto principal */
}
```

## 📱 Responsividade

O projeto é fully responsive com breakpoints em:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🔐 Autenticação & API

O projeto está integrado com **AWS Amplify** para:
- Autenticação via Amazon Cognito
- API GraphQL com AppSync
- Database real-time com DynamoDB

## 📝 Componentes Principais

### Home Page (`src/pages/Home/index.tsx`)
- **Hero Section**: CTA com estatísticas da empresa
- **Services**: 3 serviços principais com cards animados
- **Process**: 4 passos do processo de desenvolvimento
- **Projects**: Portfolio de 3 projetos realizados
- **Contact Form**: Formulário reativo com validação
- **Footer**: Informações de copyright

###  Formulário de Contato
Funcionalidade completa com:
- Validação de campos
- Gerenciamento de estado com React Hooks
- Feedback visual ao usuário
- Reset automático após envio

## 🌐 Deployment

### Deploy no AWS Amplify

1. **Conecte seu repositório Git**
   ```bash
   amplify init
   ```

2. **Configure o ambiente**
   ```bash
   amplify add hosting
   ```

3. **Deploy**
   ```bash
   amplify publish
   ```

Para instruções detalhadas: [AWS Amplify Docs](https://docs.amplify.aws/react/start/quickstart/)

## 🛡️ Segurança

- Variáveis de ambiente protegidas
- Rota protegida com autenticação via AuthContext
- Dados sensíveis nunca expostos no frontend

## 📄 Licença

Este projeto está sob licença **MIT-0**. Veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👥 Contribuições

Contribuições são bem-vindas! Veja [CONTRIBUTING.md](CONTRIBUTING.md) para guidelines.

## 📞 Suporte

Para dúvidas ou sugestões sobre o projeto, abra uma issue ou entre em contato através do formulário no site.