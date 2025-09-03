import { createTool } from "@mastra/core/tools";
import { z } from "zod";



export const tokenPriceTool = createTool({
  id: "token-price-tool",
  description: "Calls the token price agent to get real-time price data for any cryptocurrency token.",
  inputSchema: z.object({
    symbol: z.string().describe("Token symbol, name, or ID (e.g., 'btc', 'bitcoin', 'eth', 'ethereum')")
  }),
  outputSchema: z.object({
    priceData: z.string().describe("Raw token price data including current price, changes, volume, and timestamp")
  }),
  execute: async ({ context, mastra }) => {
    const { symbol } = context;
 
    const agent = mastra!.getAgent("tokenPriceAgent");
    if (!agent) {
      throw new Error("tokenPriceAgent not found");
    }

    const result = await agent.generate(`Please provide the current price data for the token: ${symbol}
    
    Return only the raw information from your tool:
    - Current price in USD
    - 24-hour and 7-day price changes
    - Trading volume
    - Last updated timestamp
    - Token identification details
    
    Do not provide analysis, interpretation, or recommendations. Just present the factual data.`);
 
    return {
      priceData: result.text
    };
  }
});

export const walletSecurityTool = createTool({
  id: "wallet-security-tool",
  description: "Calls the wallet security expert agent for comprehensive Web3 security advice, best practices, and threat prevention.",
  inputSchema: z.object({
    securityConcern: z.string().describe("The specific security concern, question, or area where advice is needed")
  }),
  outputSchema: z.object({
    securityAdvice: z.string().describe("Comprehensive security advice, best practices, and step-by-step recommendations")
  }),
  execute: async ({ context, mastra }) => {
    const { securityConcern } = context;
 
    const agent = mastra!.getAgent("walletSecurityExpertAgent");
    if (!agent) {
      throw new Error("walletSecurityExpertAgent not found");
    }

    const result = await agent.generate(`Please provide comprehensive security advice for the following concern: ${securityConcern}
    
    Include:
    - Specific security recommendations
    - Step-by-step procedures
    - Best practices to follow
    - Common threats to avoid
    - Tools and resources for security
    - Emergency procedures if applicable`);
 
    return {
      securityAdvice: result.text
    };
  }
});

export const auditFinderTool = createTool({
  id: "audit-finder-tool",
  description: "Calls the audit finder agent to check if a token project has been audited by searching through their website and documentation.",
  inputSchema: z.object({
    url: z.string().describe("The website URL of the token project to check for audit information")
  }),
  outputSchema: z.object({
    auditInfo: z.string().describe("Detailed information about the project's audit status and findings")
  }),
  execute: async ({ context, mastra }) => {
    const { url } = context;
 
    const agent = mastra!.getAgent("auditFinderAgent");
    if (!agent) {
      throw new Error("auditFinderAgent not found");
    }

    const result = await agent.generate(`Please check this token project website for audit information: ${url}. 
    
    Search thoroughly for:
    - Audit reports or security documentation
    - Mentions of security audits or smart contract audits
    - Links to audit findings
    - Information about auditing firms
    - Security announcements or updates
    
    Provide a comprehensive assessment of whether this project has been audited and include all relevant details found.`);
 
    return {
      auditInfo: result.text
    };
  }
});

export const tokenDetailsTool = createTool({
  id: "token-details-tool",
  description: "Calls the token details agent to get comprehensive token information including supply data and smart contract source code for Sonic blockchain tokens.",
  inputSchema: z.object({
    contractAddress: z.string().describe("The token contract address on Sonic blockchain (must be a valid Ethereum address starting with 0x)")
  }),
  outputSchema: z.object({
    tokenDetailsInfo: z.string().describe("Complete token information including supply data, source code, ABI, contract metadata, and blockchain network details")
  }),
  execute: async ({ context, mastra }) => {
    const { contractAddress } = context;
 
    const agent = mastra!.getAgent("tokenDetailsAgent");
    if (!agent) {
      throw new Error("tokenDetailsAgent not found");
    }

    const result = await agent.generate(`Please provide comprehensive token information for this Sonic blockchain token: ${contractAddress}
    
    Include complete details from both tools:
    
    TOKEN SUPPLY INFORMATION:
    - Total token supply (raw and formatted)
    - Contract address details
    - Sonic blockchain network information
    - Last updated timestamp
    - API response status
    
    SMART CONTRACT DETAILS:
    - Complete source code
    - Contract ABI (Application Binary Interface)
    - Contract name and metadata
    - Compiler version and settings
    - Constructor arguments
    - License information
    - Proxy and implementation details
    
    Provide a comprehensive analysis with all relevant details from both the token supply and contract source tools.`);
 
    return {
      tokenDetailsInfo: result.text
    };
  }
});
