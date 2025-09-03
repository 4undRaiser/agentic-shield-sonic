import { createTool } from "@mastra/core/tools";
import { z } from "zod";

// Interface for Etherscan API response
export interface EtherscanTokenSupplyResponse {
  status: string;
  message: string;
  result: string;
}

// Interface for Etherscan contract source code response
export interface EtherscanContractSourceResponse {
  status: string;
  message: string;
  result: Array<{
    SourceCode: string;
    ABI: string;
    ContractName: string;
    CompilerVersion: string;
    CompilerType: string;
    OptimizationUsed: string;
    Runs: string;
    ConstructorArguments: string;
    EVMVersion: string;
    Library: string;
    LicenseType: string;
    Proxy: string;
    Implementation: string;
    SwarmSource: string;
    ContractFileName: string;
    SimilarMatch: string;
  }>;
}

/**
 * Token Supply Tool
 * 
 * Retrieves the total supply of a token using the Etherscan API for Sonic blockchain.
 * 
 * @tool get-token-supply
 * @param {string} contractAddress - The token contract address
 * @returns {Object} Token supply data including total supply and contract details
 */

export const tokenSupplyTool = createTool({
  id: "get-token-supply",
  description: "Get the total supply of a token using Etherscan API for Sonic blockchain (chain ID 146). Uses the ETHERSCAN_API_KEY environment variable.",
  inputSchema: z.object({
    contractAddress: z.string().describe("The token contract address (e.g., '0x57d90b64a1a57749b0f932f1a3395792e12e7055')"),
  }),
  outputSchema: z.object({
    contractAddress: z.string(),
    totalSupply: z.string(),
    chainId: z.string(),
    status: z.string(),
    message: z.string(),
    lastUpdated: z.string(),
  }),
  execute: async ({ context }) => {
    const result = await getTokenSupplyData(context.contractAddress);
    if (!result) {
      throw new Error("Failed to fetch token supply data");
    }
    return result;
  },
});

/**
 * Smart Contract Source Code Tool
 * 
 * Retrieves the smart contract source code using the Etherscan API for Sonic blockchain.
 * 
 * @tool get-contract-source
 * @param {string} contractAddress - The token contract address
 * @returns {Object} Smart contract source code and metadata
 */

export const contractSourceTool = createTool({
  id: "get-contract-source",
  description: "Get the smart contract source code using Etherscan API for Sonic blockchain (chain ID 146). Uses the ETHERSCAN_API_KEY environment variable.",
  inputSchema: z.object({
    contractAddress: z.string().describe("The token contract address (e.g., '0xBB9bc244D798123fDe783fCc1C72d3Bb8C189413')"),
  }),
  outputSchema: z.object({
    contractAddress: z.string(),
    sourceCode: z.string(),
    contractName: z.string(),
    abi: z.string(),
    compilerVersion: z.string(),
    compilerType: z.string(),
    optimizationUsed: z.string(),
    runs: z.string(),
    constructorArguments: z.string(),
    evmVersion: z.string(),
    library: z.string(),
    licenseType: z.string(),
    proxy: z.string(),
    implementation: z.string(),
    swarmSource: z.string(),
    contractFileName: z.string(),
    similarMatch: z.string(),
    chainId: z.string(),
    status: z.string(),
    message: z.string(),
    lastUpdated: z.string(),
  }),
  execute: async ({ context }) => {
    const result = await getContractSourceData(context.contractAddress);
    if (!result) {
      throw new Error("Failed to fetch contract source code data");
    }
    return result;
  },
});

/**
 * Fetches smart contract source code from Etherscan API for Sonic blockchain
 * 
 * @param {string} contractAddress - The token contract address
 * @returns {Promise<ContractSourceData>} Contract source code data
 * @throws {Error} If source code data cannot be fetched
 */
export async function getContractSourceData(contractAddress: string) {
  try {
    // Validate contract address format
    if (!contractAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      throw new Error("Invalid contract address format. Must be a valid Ethereum address starting with 0x followed by 40 hexadecimal characters.");
    }

    // Get API key from environment variables
    const apiKey = process.env.ETHERSCAN_API_KEY;
    if (!apiKey || apiKey.trim() === "") {
      throw new Error("ETHERSCAN_API_KEY environment variable is required. Please add it to your .env file.");
    }

    // Build the API URL for Sonic blockchain (chain ID 146)
    const chainId = "146";
    const apiUrl = `https://api.etherscan.io/v2/api?chainid=${chainId}&module=contract&action=getsourcecode&address=${contractAddress}&apikey=${apiKey}`;
    
    console.log("Fetching contract source code from Etherscan API for Sonic blockchain...");
    
    const response = await fetch(apiUrl, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error("Rate limit exceeded. Please try again in a few minutes.");
      } else if (response.status === 401) {
        throw new Error("Invalid API key. Please check your ETHERSCAN_API_KEY in the .env file.");
      } else {
        throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
      }
    }
    
    const data = await response.json() as EtherscanContractSourceResponse;
    
    // Validate the response
    if (data.status !== "1") {
      throw new Error(`API Error: ${data.message || 'Unknown error'}`);
    }

    if (!data.result || data.result.length === 0) {
      throw new Error("No contract source code data returned from API");
    }

    const contractData = data.result[0];
    
    return {
      contractAddress: contractAddress.toLowerCase(),
      sourceCode: contractData.SourceCode || "",
      contractName: contractData.ContractName || "",
      abi: contractData.ABI || "",
      compilerVersion: contractData.CompilerVersion || "",
      compilerType: contractData.CompilerType || "",
      optimizationUsed: contractData.OptimizationUsed || "",
      runs: contractData.Runs || "",
      constructorArguments: contractData.ConstructorArguments || "",
      evmVersion: contractData.EVMVersion || "",
      library: contractData.Library || "",
      licenseType: contractData.LicenseType || "",
      proxy: contractData.Proxy || "",
      implementation: contractData.Implementation || "",
      swarmSource: contractData.SwarmSource || "",
      contractFileName: contractData.ContractFileName || "",
      similarMatch: contractData.SimilarMatch || "",
      chainId: chainId,
      status: data.status,
      message: data.message,
      lastUpdated: new Date().toISOString(),
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error fetching contract source code data: ${error.message}`);
    }
    throw new Error('Unknown error occurred while fetching contract source code data');
  }
}

/**
 * Fetches token supply data from Etherscan API for Sonic blockchain
 * 
 * @param {string} contractAddress - The token contract address
 * @returns {Promise<TokenSupplyData>} Token supply data
 * @throws {Error} If supply data cannot be fetched
 */
export async function getTokenSupplyData(contractAddress: string) {
  try {
    // Validate contract address format
    if (!contractAddress.match(/^0x[a-fA-F0-9]{40}$/)) {
      throw new Error("Invalid contract address format. Must be a valid Ethereum address starting with 0x followed by 40 hexadecimal characters.");
    }

    // Get API key from environment variables
    const apiKey = process.env.ETHERSCAN_API_KEY;
    if (!apiKey || apiKey.trim() === "") {
      throw new Error("ETHERSCAN_API_KEY environment variable is required. Please add it to your .env file.");
    }

    // Build the API URL for Sonic blockchain (chain ID 146)
    const chainId = "146";
    const apiUrl = `https://api.etherscan.io/v2/api?chainid=${chainId}&module=stats&action=tokensupply&contractaddress=${contractAddress}&apikey=${apiKey}`;
    
    console.log("Fetching token supply data from Etherscan API for Sonic blockchain...");
    
    const response = await fetch(apiUrl, {
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new Error("Rate limit exceeded. Please try again in a few minutes.");
      } else if (response.status === 401) {
        throw new Error("Invalid API key. Please check your ETHERSCAN_API_KEY in the .env file.");
      } else {
        throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
      }
    }
    
    const data = await response.json() as EtherscanTokenSupplyResponse;
    
    // Validate the response
    if (data.status !== "1") {
      throw new Error(`API Error: ${data.message || 'Unknown error'}`);
    }

    if (!data.result) {
      throw new Error("No supply data returned from API");
    }

    // Validate that result is a valid number string
    if (!/^\d+$/.test(data.result)) {
      throw new Error("Invalid supply data format returned from API");
    }
    
    return {
      contractAddress: contractAddress.toLowerCase(),
      totalSupply: data.result,
      chainId: chainId,
      status: data.status,
      message: data.message,
      lastUpdated: new Date().toISOString(),
    };
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error fetching token supply data: ${error.message}`);
    }
    throw new Error('Unknown error occurred while fetching token supply data');
  }
}

/**
 * Utility function to format large numbers for better readability
 * 
 * @param {string} supply - The raw supply number as string
 * @returns {string} Formatted supply with appropriate suffix
 */
export function formatTokenSupply(supply: string): string {
  const num = BigInt(supply);
  
  if (num < BigInt(1000)) {
    return supply;
  } else if (num < BigInt(1000000)) {
    return `${(Number(num) / 1000).toFixed(2)}K`;
  } else if (num < BigInt(1000000000)) {
    return `${(Number(num) / 1000000).toFixed(2)}M`;
  } else if (num < BigInt(1000000000000)) {
    return `${(Number(num) / 1000000000).toFixed(2)}B`;
  } else {
    return `${(Number(num) / 1000000000000).toFixed(2)}T`;
  }
}
