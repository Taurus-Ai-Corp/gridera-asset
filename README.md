# AssetGrid Crypto Demo Portal
## Frontend Demo Portal Repository

**Repository Type:** Sub-Repository  
**Main Repository:** [taurus-assetgrid-crypto](../taurus-assetgrid-crypto)  
**Team:** Frontend Team

---

## Overview

This repository contains the interactive demo portal frontend for the AssetGrid Crypto platform. The portal provides client-facing demos of all agent capabilities.

---

## Demo Pages

- **index.html** - Main demo portal landing page
- **gas-optimization.html** - Gas optimization demo
- **yield-optimizer.html** - Yield optimization demo
- **risk-management.html** - Risk management demo
- **arbitrage.html** - Arbitrage trading demo
- **portfolio.html** - Portfolio management demo
- **orchestrator.html** - Multi-agent orchestration demo

---

## Features

- ✅ Real-time agent execution
- ✅ Live blockchain data (testnet)
- ✅ Interactive controls
- ✅ Performance metrics visualization
- ✅ Revenue impact visualization
- ✅ Agent orchestration visualization

---

## Installation

```bash
# Install dependencies
npm install

# Or use yarn
yarn install
```

---

## Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## Structure

```
assetgrid-crypto-demo-portal/
├── demo/                # Demo HTML pages
├── static/             # Static assets
│   ├── css/           # Stylesheets
│   ├── js/            # JavaScript
│   └── assets/        # Images, etc.
├── tests/             # Frontend tests
└── package.json       # Dependencies
```

---

## API Integration

The demo portal consumes endpoints from the API repository:
- API Base URL: `http://localhost:8000/api/v1`
- See [API Specification](../taurus-assetgrid-crypto/docs/API_SPECIFICATION.md)

---

## CI/CD

This repository has CI/CD pipelines that:
- Run frontend tests
- Build and deploy to static hosting
- Validate API integration

---

## Links

- **Main Repository:** https://github.com/Taas-ai/taurus-assetgrid-crypto
- **API Repository:** https://github.com/Taas-ai/assetgrid-crypto-api

