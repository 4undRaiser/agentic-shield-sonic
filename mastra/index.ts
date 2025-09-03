import { Mastra } from "@mastra/core/mastra";
import { LibSQLStore } from "@mastra/libsql";
import { ConsoleLogger, LogLevel } from "@mastra/core/logger";


import { auditFinderAgent } from "./agents/token-audit-checker-agent/agents/web-agent";
import { tokenPriceAgent } from "./agents/token-price-agent/token-price-agent";
import { walletSecurityExpertAgent } from "./agents/wallet-security-expert-agent/wallet-security-expert-agent";
import { superAgent } from "./agents/super-agent/super-agent";
import { tokenDetailsAgent } from "./agents/token-details-agent/token-details-agent";

const LOG_LEVEL = process.env.LOG_LEVEL as LogLevel || "info";

export const mastra = new Mastra({
  agents: { 
    auditFinderAgent,
    tokenPriceAgent,
    walletSecurityExpertAgent,
    superAgent,
    tokenDetailsAgent
  },
  workflows: {
   
  },
  storage: new LibSQLStore({
    url: ":memory:"
  }),
  logger: new ConsoleLogger({
    level: LOG_LEVEL,
  }),
});