# 🛡️ Agentic Shield Sonic

## 🚀 Hackathon Project: AI-Powered Sonic Blockchain Security Analysis Platform

**Agentic Shield Sonic** is an advanced AI-powered platform that provides comprehensive security analysis and token verification for the Sonic blockchain ecosystem. Built with cutting-edge AI agents and blockchain technology, it helps users identify potential scams, rugpulls, and security vulnerabilities in Sonic blockchain tokens.

## 🎯 What It Does

### 🔍 Comprehensive Token Analysis

- **Token Supply Analysis**: Real-time token supply verification using Etherscan API
- **Smart Contract Analysis**: Complete source code review and ABI analysis
- **Security Assessment**: Multi-layered security evaluation with AI-powered insights
- **Rugpull Detection**: Advanced algorithms to detect potential scams and fraudulent tokens

### 🛡️ Security Features

- **Multi-Agent Architecture**: Specialized AI agents for different security aspects
- **Real-time Data**: Live blockchain data from Sonic blockchain (Chain ID 146)
- **Comprehensive Reports**: Detailed security analysis with risk assessments
- **User-Friendly Interface**: Modern web interface for easy interaction

## 🏗️ How It Works

### 🤖 AI Agent Architecture

The platform uses a sophisticated multi-agent system:

1. **Super Agent** - The intelligent coordinator that routes tasks to specialized agents and analyze a token for fraud and risk of rugpull.
2. **Token Details Agent** - Provides comprehensive token information including supply and source code
3. **Token Price Agent** - Real-time price data and market analysis
4. **Wallet Security Expert Agent** - Web3 security best practices and threat prevention
5. **Audit Finder Agent** - Verifies project audit status and security documentation

### 🔄 Analysis Workflow

When analyzing a token for potential scams:

1. **Token Information Gathering**: Collects token supply, contract source code, and metadata
2. **Audit Verification**: Checks for security audits and documentation
3. **Comprehensive Analysis**: AI analyzes all data points for security risks
4. **Risk Assessment**: Provides detailed risk analysis with specific recommendations
5. **Report Generation**: Delivers comprehensive security report

### 🛡️ Security Analysis Criteria

The platform evaluates tokens based on:

- **Token Supply Patterns**: Unusual distribution or concentration
- **Smart Contract Code**: Suspicious patterns, vulnerabilities, or malicious code
- **Audit Status**: Presence of security audits and documentation
- **Contract Metadata**: Compiler settings, deployment patterns, proxy contracts
- **Market Behavior**: Price manipulation and trading patterns

## 🚀 Features

### 🔧 Technical Features

- **Multi-Agent System**: Specialized AI agents for different tasks
- **Blockchain Integration**: Direct integration with Sonic blockchain
- **API Integration**: Etherscan API for real-time data
- **Memory System**: Persistent conversation history
- **Error Handling**: Robust error handling and user feedback

## 🛠️ Technology Stack

### Frontend

- **Next.js 15**: Modern React framework
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **React**: Component-based UI library

### Backend & AI

- **Mastra**: AI agent framework
- **OpenAI GPT-4o**: Advanced language models
- **LibSQL**: Lightweight SQL database
- **Etherscan API**: Blockchain data integration

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Etherscan API key

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/agentic-shield-sonic.git
   cd agentic-shield-sonic
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```env
   ETHERSCAN_API_KEY=your_etherscan_api_key_here
   COINGECKO_API_KEY=your_coingecko_api_key_here
   OPENAI_API_KEY=your_openai_api_key_here
   ```

4. **Get API Keys**
   - **Etherscan API Key**: Visit [Etherscan](https://etherscan.io/) - Create an account and get your API key
   - **CoinGecko API Key**: Visit [CoinGecko](https://www.coingecko.com/en/api) - Create an account and get your API key
   - **OpenAI API Key**: Visit [OpenAI](https://platform.openai.com/api-keys) - Create an account and get your API key
   - Add all keys to your `.env` file

### Running Locally

1. **Start the development server**

   ```bash
   npm run dev
   ```

2. **Start the AI agent server**

   ```bash
   npm run dev:agent
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm run dev` - Start Next.js development server
- `npm run dev:agent` - Start Mastra AI agent server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📖 Usage

### Basic Token Analysis

1. **Navigate to the chat interface**
2. **Ask about a token**: "Check if this token is safe: 0x123... and website: example.com"
3. **Get comprehensive analysis**: The AI will analyze supply, source code, and audit status
4. **Review the report**: Detailed security assessment with risk levels

### Advanced Features

- **Price Analysis**: "What's the price of Bitcoin?"
- **Security Advice**: "How do I secure my MetaMask wallet?"
- **Audit Verification**: "Has this project been audited? example.com"
- **Token Details**: "What's the total supply of token 0x57d90b64a1a57749b0f932f1a3395792e12e7055?"

## 🔧 Configuration

### Environment Variables

| Variable            | Description                           | Required |
| ------------------- | ------------------------------------- | -------- |
| `ETHERSCAN_API_KEY` | Etherscan API key for blockchain data | Yes      |
| `COINGECKO_API_KEY` | CoinGecko API key for price data      | Yes      |
| `OPENAI_API_KEY`    | OpenAI API key for AI capabilities    | Yes      |

### API Endpoints

The platform integrates with:

- **Etherscan API**: Token supply and contract source code
- **CoinGecko API**: Price data and market information

---

**Built with ❤️ for the Sonic blockchain ecosystem**
