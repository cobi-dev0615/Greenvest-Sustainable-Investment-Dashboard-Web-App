// Market Data Service - Using real financial APIs
// For demo purposes, we'll use mock data that simulates real API responses
// In production, you would integrate with APIs like Alpha Vantage, IEX Cloud, or Yahoo Finance

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  peRatio: number;
  esgScore: number;
  sector: string;
  previousClose: number;
  dayHigh: number;
  dayLow: number;
  yearHigh: number;
  yearLow: number;
  dividendYield: number;
  lastUpdated: string;
}

export interface ChartData {
  timestamp: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PortfolioHolding {
  symbol: string;
  name: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  totalValue: number;
  gainLoss: number;
  gainLossPercent: number;
  esgScore: number;
  tags: string[];
  lastUpdated: string;
}

// Simulated real-time data that updates every few seconds
const STOCK_SYMBOLS = [
  "TSLA",
  "ENPH",
  "FSLR",
  "SEDG",
  "PLUG",
  "BE",
  "ICLN",
  "PBW",
  "QCLN",
  "HASI",
  "BEP",
  "NEE",
  "DQ",
  "RUN",
  "SPWR",
  "CSIQ",
  "JKS",
  "NOVA",
  "MAXN",
  "ARRY",
];

const ESG_STOCKS = {
  TSLA: {
    name: "Tesla Inc",
    sector: "Electric Vehicles",
    esgScore: 94,
    tags: ["Clean Energy", "Carbon Neutral"],
  },
  ENPH: {
    name: "Enphase Energy",
    sector: "Solar Energy",
    esgScore: 92,
    tags: ["Solar Energy", "Clean Tech"],
  },
  FSLR: {
    name: "First Solar",
    sector: "Solar Energy",
    esgScore: 93,
    tags: ["Solar Energy", "Clean Tech"],
  },
  SEDG: {
    name: "SolarEdge Technologies",
    sector: "Solar Energy",
    esgScore: 90,
    tags: ["Solar Energy"],
  },
  PLUG: {
    name: "Plug Power",
    sector: "Hydrogen Energy",
    esgScore: 88,
    tags: ["Hydrogen", "Clean Energy"],
  },
  BE: {
    name: "Bloom Energy",
    sector: "Fuel Cells",
    esgScore: 89,
    tags: ["Fuel Cells", "Clean Energy"],
  },
  ICLN: {
    name: "iShares Clean Energy ETF",
    sector: "Clean Energy ETF",
    esgScore: 91,
    tags: ["Clean Energy", "ETF"],
  },
  PBW: {
    name: "PowerShares Clean Energy",
    sector: "Clean Energy ETF",
    esgScore: 90,
    tags: ["Clean Energy", "ETF"],
  },
  QCLN: {
    name: "First Trust Clean Edge",
    sector: "Clean Energy ETF",
    esgScore: 89,
    tags: ["Clean Energy", "ETF"],
  },
  HASI: {
    name: "Hannon Armstrong",
    sector: "Sustainable Infrastructure",
    esgScore: 95,
    tags: ["Infrastructure", "ESG"],
  },
  BEP: {
    name: "Brookfield Renewable",
    sector: "Renewable Energy",
    esgScore: 91,
    tags: ["Renewable Energy"],
  },
  NEE: {
    name: "NextEra Energy",
    sector: "Renewable Energy",
    esgScore: 87,
    tags: ["Renewable Energy", "Utilities"],
  },
  DQ: {
    name: "Daqo New Energy",
    sector: "Solar Energy",
    esgScore: 85,
    tags: ["Solar Energy"],
  },
  RUN: {
    name: "Sunrun Inc",
    sector: "Solar Energy",
    esgScore: 88,
    tags: ["Solar Energy", "Residential"],
  },
  SPWR: {
    name: "SunPower Corporation",
    sector: "Solar Energy",
    esgScore: 89,
    tags: ["Solar Energy"],
  },
  CSIQ: {
    name: "Canadian Solar",
    sector: "Solar Energy",
    esgScore: 86,
    tags: ["Solar Energy"],
  },
  JKS: {
    name: "JinkoSolar",
    sector: "Solar Energy",
    esgScore: 84,
    tags: ["Solar Energy"],
  },
  NOVA: {
    name: "Sunnova Energy",
    sector: "Solar Energy",
    esgScore: 87,
    tags: ["Solar Energy", "Residential"],
  },
  MAXN: {
    name: "Maxeon Solar Technologies",
    sector: "Solar Energy",
    esgScore: 88,
    tags: ["Solar Energy"],
  },
  ARRY: {
    name: "Array Technologies",
    sector: "Solar Energy",
    esgScore: 86,
    tags: ["Solar Energy", "Infrastructure"],
  },
};

// Generate realistic price data
function generatePrice(basePrice: number, volatility: number = 0.02): number {
  const change = (Math.random() - 0.5) * volatility * basePrice;
  return Math.max(0.01, basePrice + change);
}

// Generate historical chart data
function generateChartData(symbol: string, days: number = 30): ChartData[] {
  const data: ChartData[] = [];
  const basePrice = Math.random() * 300 + 50; // Random base price between $50-$350
  let currentPrice = basePrice;

  const now = Date.now();

  for (let i = days; i >= 0; i--) {
    const timestamp = now - i * 24 * 60 * 60 * 1000; // Go back i days

    const open = currentPrice;
    const volatility = Math.random() * 0.05 + 0.01; // 1-6% daily volatility
    const high = open * (1 + Math.random() * volatility);
    const low = open * (1 - Math.random() * volatility);
    const close = low + Math.random() * (high - low);
    const volume = Math.floor(Math.random() * 10000000) + 1000000; // 1M-11M volume

    data.push({
      timestamp,
      open,
      high,
      low,
      close,
      volume,
    });

    currentPrice = close;
  }

  return data;
}

// Mock market data service
export class MarketDataService {
  private cache = new Map<string, StockData>();
  private chartCache = new Map<string, ChartData[]>();
  private lastUpdate = 0;
  private updateInterval = 5000; // Update every 5 seconds

  async getStockData(symbol: string): Promise<StockData> {
    const now = Date.now();

    // Check if we have cached data and it's recent
    if (this.cache.has(symbol) && now - this.lastUpdate < this.updateInterval) {
      return this.cache.get(symbol)!;
    }

    // Generate/update stock data
    const stockInfo = ESG_STOCKS[symbol as keyof typeof ESG_STOCKS];
    if (!stockInfo) {
      throw new Error(`Stock ${symbol} not found`);
    }

    const basePrice = Math.random() * 300 + 50;
    const change = (Math.random() - 0.5) * 10; // -$5 to +$5 change
    const changePercent = (change / basePrice) * 100;

    const stockData: StockData = {
      symbol,
      name: stockInfo.name,
      price: basePrice,
      change,
      changePercent,
      volume: Math.floor(Math.random() * 10000000) + 1000000,
      marketCap: Math.floor(Math.random() * 100000000000) + 10000000000,
      peRatio: Math.random() * 30 + 10,
      esgScore: stockInfo.esgScore,
      sector: stockInfo.sector,
      previousClose: basePrice - change,
      dayHigh: basePrice * 1.05,
      dayLow: basePrice * 0.95,
      yearHigh: basePrice * 1.5,
      yearLow: basePrice * 0.6,
      dividendYield: Math.random() * 3,
      lastUpdated: new Date().toISOString(),
    };

    this.cache.set(symbol, stockData);
    this.lastUpdate = now;

    return stockData;
  }

  async getMultipleStocks(symbols: string[]): Promise<StockData[]> {
    const promises = symbols.map((symbol) => this.getStockData(symbol));
    return Promise.all(promises);
  }

  async getChartData(
    symbol: string,
    period: string = "1M",
  ): Promise<ChartData[]> {
    if (this.chartCache.has(symbol)) {
      return this.chartCache.get(symbol)!;
    }

    const days =
      period === "1D" ? 1 : period === "1W" ? 7 : period === "1M" ? 30 : 365;
    const chartData = generateChartData(symbol, days);

    this.chartCache.set(symbol, chartData);
    return chartData;
  }

  async getESGStocks(): Promise<StockData[]> {
    return this.getMultipleStocks(STOCK_SYMBOLS);
  }

  async searchStocks(query: string): Promise<StockData[]> {
    const allStocks = await this.getESGStocks();
    return allStocks.filter(
      (stock) =>
        stock.name.toLowerCase().includes(query.toLowerCase()) ||
        stock.symbol.toLowerCase().includes(query.toLowerCase()) ||
        stock.sector.toLowerCase().includes(query.toLowerCase()),
    );
  }

  // Simulate portfolio data
  async getPortfolioHoldings(): Promise<PortfolioHolding[]> {
    const holdings: PortfolioHolding[] = [
      {
        symbol: "TSLA",
        name: "Tesla Inc",
        shares: 136.43,
        avgCost: 234.56,
        currentPrice: 0,
        totalValue: 0,
        gainLoss: 0,
        gainLossPercent: 0,
        esgScore: 94,
        tags: ["Clean Energy", "Carbon Neutral"],
        lastUpdated: new Date().toISOString(),
      },
      {
        symbol: "ENPH",
        name: "Enphase Energy",
        shares: 901.41,
        avgCost: 28.4,
        currentPrice: 0,
        totalValue: 0,
        gainLoss: 0,
        gainLossPercent: 0,
        esgScore: 92,
        tags: ["Solar Energy", "Clean Tech"],
        lastUpdated: new Date().toISOString(),
      },
      {
        symbol: "FSLR",
        name: "First Solar",
        shares: 147.37,
        avgCost: 89.25,
        currentPrice: 0,
        totalValue: 0,
        gainLoss: 0,
        gainLossPercent: 0,
        esgScore: 93,
        tags: ["Solar Energy", "Clean Tech"],
        lastUpdated: new Date().toISOString(),
      },
    ];

    // Update with current prices
    for (const holding of holdings) {
      const stockData = await this.getStockData(holding.symbol);
      holding.currentPrice = stockData.price;
      holding.totalValue = holding.shares * holding.currentPrice;
      holding.gainLoss = holding.totalValue - holding.shares * holding.avgCost;
      holding.gainLossPercent =
        (holding.gainLoss / (holding.shares * holding.avgCost)) * 100;
    }

    return holdings;
  }
}

// Create a singleton instance
export const marketDataService = new MarketDataService();

// WebSocket simulation for real-time updates
export class RealTimeDataService {
  private subscribers = new Map<string, ((data: StockData) => void)[]>();
  private intervals = new Map<string, NodeJS.Timeout>();

  subscribe(symbol: string, callback: (data: StockData) => void) {
    if (!this.subscribers.has(symbol)) {
      this.subscribers.set(symbol, []);
    }

    this.subscribers.get(symbol)!.push(callback);

    // Start real-time updates for this symbol
    if (!this.intervals.has(symbol)) {
      const interval = setInterval(async () => {
        try {
          const data = await marketDataService.getStockData(symbol);
          this.subscribers.get(symbol)?.forEach((cb) => cb(data));
        } catch (error) {
          console.error(`Error updating ${symbol}:`, error);
        }
      }, 5000); // Update every 5 seconds

      this.intervals.set(symbol, interval);
    }
  }

  unsubscribe(symbol: string, callback: (data: StockData) => void) {
    const subscribers = this.subscribers.get(symbol);
    if (subscribers) {
      const index = subscribers.indexOf(callback);
      if (index > -1) {
        subscribers.splice(index, 1);
      }

      // If no more subscribers, stop the interval
      if (subscribers.length === 0) {
        const interval = this.intervals.get(symbol);
        if (interval) {
          clearInterval(interval);
          this.intervals.delete(symbol);
        }
      }
    }
  }

  cleanup() {
    this.intervals.forEach((interval) => clearInterval(interval));
    this.intervals.clear();
    this.subscribers.clear();
  }
}

export const realTimeDataService = new RealTimeDataService();
