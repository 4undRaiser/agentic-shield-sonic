import { createTool } from "@mastra/core/tools";
import { z } from "zod";




// Interfaces
export interface CoinGeckoToken {
    id: string;
    symbol: string;
    name: string;
  }
  
  export interface CoinGeckoApiResponse {
    [key: string]: {
      usd: number;
      usd_24h_change: number;
      usd_24h_vol: number;
      usd_7d_change: number;
    };
  }

  

  // Cache variables
let tokenListCache: CoinGeckoToken[] | null = null;
let lastCacheUpdate = 0;
const CACHE_DURATION = 3600000; // 1 hour in milliseconds




/**
 * Token Price  Tool
 * 
 * Retrieves current price data and market metrics for a specified token.
 * Supports searching by token ID, symbol, or name.
 * 
 * @tool get-token-price
 * @param {string} tokenId - Token identifier (ID, symbol, or name)
 * @returns {Object} Token price data including current price, 24h/7d changes, and volume
 */

export const tokenPriceTool = createTool({
  id: "get-token-price",
  description: "Get real-time price data for any cryptocurrency token. Supports searching by token ID, symbol, or name with improved matching for common tokens like BTC, ETH, SOL, USDT, etc.",
  inputSchema: z.object({
    symbol: z.string().describe("Token identifier (ID, symbol, or name) - e.g., 'btc', 'bitcoin', 'eth', 'ethereum', 'sol', 'usdt', 'tether'"),
    network: z.string().optional().describe("Blockchain network (e.g., ethereum, bsc, polygon)"),
  }),
  outputSchema: z.object({
    name: z.string(),
    symbol: z.string(),
    price: z.number(),
    priceChange24h: z.number(),
    priceChange7d: z.number(),
    volume24h: z.number(),
    lastUpdated: z.string(),
    tokenId: z.string(),
  }),
  execute: async ({ context }) => {
    const result = await getTokenPriceData(context.symbol);
    if (!result) {
      throw new Error("Failed to fetch token price data");
    }
    return result;
  },
});





export async function getTokenList(): Promise<CoinGeckoToken[]> {
    const now = Date.now();
    
    if (tokenListCache && (now - lastCacheUpdate) < CACHE_DURATION) {
      return tokenListCache;
    }
  
    try {
      const response = await fetch('https://api.coingecko.com/api/v3/coins/list', {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });
  
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error("Rate limit exceeded. Please try again in a few minutes.");
        } else {
          throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
        }
      }
  
      const data = await response.json() as CoinGeckoToken[];
      
      // Validate the response
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("Invalid token list response from CoinGecko API");
      }
  
      tokenListCache = data;
      lastCacheUpdate = now;
      return tokenListCache;
    } catch (error) {
      // If we have cached data, return it even if expired
      if (tokenListCache) {
        console.warn("Using expired cache due to API error:", error);
        return tokenListCache;
      }
      throw new Error(`Failed to fetch token list: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
  
  export async function findToken(searchTerm: string): Promise<CoinGeckoToken | null> {
    const tokens = await getTokenList();
    const normalizedSearch = searchTerm.toLowerCase().trim();
    
    // Common token mappings for better matching
    const commonTokens: { [key: string]: string } = {
      'btc': 'bitcoin',
      'eth': 'ethereum',
      'usdt': 'tether',
      'usdc': 'usd-coin',
      'bnb': 'binancecoin',
      'sol': 'solana',
      'ada': 'cardano',
      'dot': 'polkadot',
      'link': 'chainlink',
      'ltc': 'litecoin',
      'xrp': 'ripple',
      'doge': 'dogecoin',
      'shib': 'shiba-inu',
      'matic': 'matic-network',
      'avax': 'avalanche-2',
      'uni': 'uniswap',
      'atom': 'cosmos',
      'etc': 'ethereum-classic',
      'xlm': 'stellar',
      'vet': 'vechain'
    };
  
    // Check if it's a common token mapping first
    if (commonTokens[normalizedSearch]) {
      const mappedToken = tokens.find(token => token.id === commonTokens[normalizedSearch]);
      if (mappedToken) return mappedToken;
    }
  
    // Try exact ID match first
    const exactIdMatch = tokens.find(token => token.id === normalizedSearch);
    if (exactIdMatch) return exactIdMatch;
    
    // Try exact symbol match
    const exactSymbolMatch = tokens.find(token => token.symbol.toLowerCase() === normalizedSearch);
    if (exactSymbolMatch) return exactSymbolMatch;
    
    // Try exact name match
    const exactNameMatch = tokens.find(token => token.name.toLowerCase() === normalizedSearch);
    if (exactNameMatch) return exactNameMatch;
  
    // Try partial matches with better scoring
    const partialMatches = tokens
      .map(token => {
        const idScore = token.id.includes(normalizedSearch) ? 3 : 0;
        const symbolScore = token.symbol.toLowerCase().includes(normalizedSearch) ? 2 : 0;
        const nameScore = token.name.toLowerCase().includes(normalizedSearch) ? 1 : 0;
        const totalScore = idScore + symbolScore + nameScore;
        
        return { token, score: totalScore };
      })
      .filter(match => match.score > 0)
      .sort((a, b) => b.score - a.score);
  
    // Return the best partial match if any found
    if (partialMatches.length > 0) {
      return partialMatches[0].token;
    }
  
    return null;
  }
  
  /**
   * Fetches price data for a token from CoinGecko
   * 
   * @param {string} tokenId - The token's CoinGecko ID, symbol, or name
   * @returns {Promise<TokenPriceData>} Token price data including current price and changes
   * @throws {Error} If price data cannot be fetched
   */
  export async function getTokenPriceData(tokenId: string) {
    try {
      const token = await findToken(tokenId);
      if (!token) {
        throw new Error(`Token "${tokenId}" not found. Try using the token's ID (e.g., "bitcoin"), symbol (e.g., "btc"), or name (e.g., "Bitcoin"). Common tokens: BTC, ETH, SOL, USDT, USDC, BNB, ADA, DOT, LINK, LTC, XRP, DOGE, SHIB, MATIC, AVAX, UNI, ATOM, ETC, XLM, VET`);
      }
  
      // Use the simple/price endpoint with better error handling
      const apiUrl = `https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(token.id)}&vs_currencies=usd&include_24hr_vol=true&include_24hr_change=true&include_7d_change=true`;
      console.log("Fetching price data from:", apiUrl);
      
      const response = await fetch(apiUrl, {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });
  
      if (!response.ok) {
        if (response.status === 429) {
          throw new Error("Rate limit exceeded. Please try again in a few minutes.");
        } else if (response.status === 404) {
          throw new Error(`Token "${tokenId}" not found in CoinGecko database.`);
        } else {
          throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
        }
      }
      
      const data = await response.json() as CoinGeckoApiResponse;
      
      if (!data[token.id]) {
        throw new Error(`Price data not available for ${token.name} (${token.symbol})`);
      }
  
      const priceData = data[token.id];
      
      // Validate price data
      if (typeof priceData.usd !== 'number' || priceData.usd <= 0) {
        throw new Error(`Invalid price data received for ${token.name}`);
      }
      
      return {
        name: token.name,
        symbol: token.symbol.toUpperCase(),
        price: priceData.usd,
        priceChange24h: priceData.usd_24h_change || 0,
        priceChange7d: priceData.usd_7d_change || 0,
        volume24h: priceData.usd_24h_vol || 0,
        lastUpdated: new Date().toISOString(),
        tokenId: token.id
      };
    } catch (error) {
      // Try fallback with alternative API endpoint for common tokens
      if (error instanceof Error && error.message.includes('not found')) {
        try {
          console.log("Attempting fallback for common token:", tokenId);
          return await getTokenPriceDataFallback(tokenId);
        } catch (fallbackError) {
          console.error("Fallback also failed:", fallbackError);
        }
      }
      
      if (error instanceof Error) {
        throw new Error(`Error fetching token data: ${error.message}`);
      }
      throw new Error('Unknown error occurred while fetching token data');
    }
  }
  
  /**
   * Fallback function for getting token price data using alternative methods
   */
  async function getTokenPriceDataFallback(tokenId: string) {
    // For now, just re-throw the original error
    // This can be expanded to use alternative APIs in the future
    throw new Error(`Fallback not available for token: ${tokenId}`);
  }
  
  export async function withRetry<T>(
    operation: () => Promise<T>,
    maxRetries: number = 3,
    delayMs: number = 1000
  ): Promise<T> {
    let lastError: Error | null = null;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error instanceof Error ? error : new Error(String(error));
        if (attempt === maxRetries) break;
        
        await new Promise(resolve => setTimeout(resolve, delayMs * attempt));
        console.log(`Retry attempt ${attempt} of ${maxRetries}...`);
      }
    }
    
    throw lastError;
  }
  




