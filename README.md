# 🚀 Playwright Agent Deployer

A powerful command-line tool to set up GitHub Copilot Agents and Cursor Rules for Playwright testing projects. This tool helps you quickly configure AI-powered development environments with specialized agents for different aspects of web testing and development.

## 📋 Table of Contents

- [Features](#-features)
- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [Usage](#-usage)
- [Available Agents](#-available-agents)
- [Cursor Rules](#-cursor-rules)
- [Examples](#-examples)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)

## ✨ Features

- **🎭 GitHub Copilot Agents**: Pre-configured AI agents for different development roles
- **📝 Cursor Rules**: Comprehensive Playwright testing rules and best practices
- **🔧 Easy Setup**: One-command installation for all components
- **📁 Organized Structure**: Clean, modular organization of rules and agents
- **🔄 Flexible Installation**: Install specific agents or everything at once
- **🆕 Custom Agents**: Create your own custom chat modes

## 🛠 Installation

### Prerequisites

- Node.js 16+ 
- npm or yarn
- GitHub Copilot (for agents)
- Cursor IDE (for rules)

### Install the Tool

```bash
# Clone the repository
git clone <repository-url>
cd playwright-agentdeployer

# Install dependencies (if any)
npm install

# Make the script executable
chmod +x install.js
```

### Global Installation (Optional)

```bash
# Install globally for use in any project
npm install -g .

# Now you can use it from anywhere
copilot-setup --help
```

## 🚀 Quick Start

### For VSCode (GitHub Copilot Agents)
```bash
# Install all agents
npx copilot-setup --all

# Install specific agents
npx copilot-setup --testing --ui-ux
```

### For Cursor IDE (Rules)
```bash
# Install Cursor rules
npx copilot-setup --cursor-rules
```

### For Both IDEs
```bash
# Install everything (agents + cursor rules)
npx copilot-setup --all --cursor-rules
```

## 📖 Usage

### Basic Syntax

```bash
npx copilot-setup [options]
```

### Available Options

| Option | Description |
|--------|-------------|
| `--all` | Install all agent categories (VSCode) |
| `--development` | Install development agents (VSCode) |
| `--testing` | Install testing agents (VSCode) |
| `--ui-ux` | Install UI/UX agents (VSCode) |
| `--business` | Install business agents (VSCode) |
| `--ci-cd` | Install CI/CD agents (VSCode) |
| `--cursor-rules` | Install Cursor rules for Playwright testing |
| `--new <name>` | Create a new custom chat mode file (VSCode) |
| `-h, --help` | Show help information |

## 🎭 Available Agents

### 🧪 Testing Agent (`--testing`)
- **File**: `🎭 tester.chatmode.md`
- **Purpose**: Specialized for Playwright test automation
- **Features**: Test planning, debugging, best practices

### 🎨 UI/UX Agent (`--ui-ux`)
- **File**: `uxdesigner.chatmode.md`
- **Purpose**: UI/UX design and testing
- **Features**: Design patterns, accessibility testing, responsive design

### 💼 Business Agent (`--business`)
- **File**: `business.chatmode.md`
- **Purpose**: Business logic and requirements
- **Features**: Requirements analysis, stakeholder communication

### 🔧 Development Agent (`--development`)
- **File**: `planner.chatmode.md`
- **Purpose**: General development planning
- **Features**: Architecture planning, code organization

### 🚀 CI/CD Agent (`--ci-cd`)
- **File**: `cicd.chatmode.md`
- **Purpose**: Continuous integration and deployment
- **Features**: Pipeline setup, automation workflows

## 📝 Cursor Rules

The `--cursor-rules` option installs a comprehensive set of Playwright testing rules organized into categories:

### 📁 Rules Structure

```
.cursor/rules/
├── 00-READ-ME-FIRST.mdc           # Overview & navigation
├── core/                          # Core testing patterns
│   ├── 01-user-profile.mdc        # User profile & communication
│   ├── 02-project-structure.mdc   # Folder structure
│   ├── 03-configuration.mdc       # Config & environment
│   ├── 04-selectors.mdc           # Selector best practices
│   ├── 05-page-objects.mdc        # POM + decorators
│   └── 06-test-structure.mdc      # AAA pattern, tags
├── data/                          # Data & fixtures
│   ├── 01-fixtures.mdc            # Test data management
│   ├── 02-ddt.mdc                 # Data-driven testing
│   └── 03-custom-fixtures.mdc     # Playwright fixtures
├── testing/                       # Testing strategies
│   ├── 01-api-testing.mdc         # API patterns
│   ├── 02-assertions.mdc          # Expect & soft assertions
│   └── 03-visual.mdc              # Screenshot testing
├── advanced/                      # Advanced techniques
│   └── 03-error-handling.mdc      # Try-catch & retries
├── security/                      # Security practices
│   └── 01-credentials.mdc         # Secrets & .env
├── quality/                       # Code quality
│   ├── 01-best-practices.mdc      # General best practices
│   └── 02-anti-patterns.mdc       # What NOT to do
└── cicd/                          # CI/CD & Reporting
    ├── 01-github-actions.mdc      # CI/CD setup
    └── 03-scripts.mdc             # Package.json scripts
```

## 💡 Examples

### VSCode Users (GitHub Copilot Agents)
```bash
# Install all agents
npx copilot-setup --all

# Install only testing tools
npx copilot-setup --testing

# Install multiple agents
npx copilot-setup --testing --ui-ux --business

# Create custom agent
npx copilot-setup --new "My Custom Agent"
```

### Cursor IDE Users (Rules)
```bash
# Install Cursor rules
npx copilot-setup --cursor-rules
```

### Both IDEs
```bash
# Install everything (agents + cursor rules)
npx copilot-setup --all --cursor-rules

# For existing project - just add testing
npx copilot-setup --testing --cursor-rules

# For UI-focused project
npx copilot-setup --ui-ux --testing --cursor-rules
```

## 📁 Project Structure

After installation, your project will have:

```
your-project/
├── .github/
│   └── chatmodes/                 # GitHub Copilot agents
│       ├── 🎭 tester.chatmode.md
│       ├── uxdesigner.chatmode.md
│       ├── business.chatmode.md
│       └── [custom agents]
└── .cursor/
    └── rules/                     # Cursor IDE rules
        ├── 00-READ-ME-FIRST.mdc
        ├── core/
        ├── data/
        ├── testing/
        ├── advanced/
        ├── security/
        ├── quality/
        └── cicd/
```

## 🎯 Use Cases

### 🧪 Test Automation Team
**VSCode**: `npx copilot-setup --testing`  
**Cursor**: `npx copilot-setup --cursor-rules`  
**Both**: `npx copilot-setup --testing --cursor-rules`  
Perfect for QA engineers and SDETs working on Playwright test automation.

### 🎨 Frontend Development Team
**VSCode**: `npx copilot-setup --ui-ux --testing`  
**Cursor**: `npx copilot-setup --cursor-rules`  
**Both**: `npx copilot-setup --ui-ux --testing --cursor-rules`  
Ideal for frontend developers who need UI testing and design guidance.

### 🏢 Full-Stack Development
**VSCode**: `npx copilot-setup --all`  
**Cursor**: `npx copilot-setup --cursor-rules`  
**Both**: `npx copilot-setup --all --cursor-rules`  
Complete setup for full-stack development teams.

### 🚀 DevOps & CI/CD
**VSCode**: `npx copilot-setup --ci-cd`  
**Cursor**: `npx copilot-setup --cursor-rules`  
**Both**: `npx copilot-setup --ci-cd --cursor-rules`  
Focused on automation and deployment workflows.

## 🔧 Customization

### Creating Custom Agents

```bash
npx copilot-setup --new "Performance Testing Agent"
```

This creates a new chat mode file that you can customize with your specific requirements.

### Modifying Cursor Rules

After installation, you can edit the rules in `.cursor/rules/` to match your team's specific needs and conventions.

## 🆘 Troubleshooting

### Common Issues

**Q: The tool says "Template not found"**
A: Make sure you're running the command from the correct directory and the source files exist.

**Q: Cursor rules aren't working**
A: Ensure you have Cursor IDE installed and the rules are in the correct `.cursor/rules/` directory.

**Q: GitHub Copilot agents aren't showing up**
A: Make sure you have GitHub Copilot enabled and the chat mode files are in `.github/chatmodes/`.

### Getting Help

```bash
npx copilot-setup --help
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add your improvements
4. Test thoroughly
5. Submit a pull request

### Adding New Agents

1. Create your agent file in the appropriate directory
2. Update the `getTemplateRelativePath` function in `install.js`
3. Add the new flag to the help text
4. Test the installation

### Adding New Cursor Rules

1. Add your rule files to `cursor/rules/`
2. Follow the existing naming convention
3. Update the README if needed
4. Test the installation

## 📄 License

ISC License - see package.json for details.

## 🙏 Acknowledgments

- GitHub Copilot for AI-powered development
- Cursor IDE for intelligent code editing
- Playwright team for excellent testing framework
- Community contributors

---

**Happy Testing! 🎭✨**

For questions or support, please open an issue in the repository.
