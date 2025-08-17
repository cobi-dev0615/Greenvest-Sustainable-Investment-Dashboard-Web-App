import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Logo } from "@/components/ui/logo";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";
import { UserProfile } from "@/components/ui/user-profile";
import {
  TrendingUp,
  TrendingDown,
  Leaf,
  Award,
  Target,
  BarChart3,
  Search,
  ArrowLeft,
  Star,
  Activity,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Zap,
  ShoppingCart,
  Heart,
  Info,
  RefreshCw,
  Globe,
  Droplets,
  Sun,
  Wind,
  Factory,
} from "lucide-react";
import {
  marketDataService,
  realTimeDataService,
  type StockData,
} from "@/services/marketData";

export default function Invest() {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [watchlist, setWatchlist] = useState<Set<string>>(new Set());
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);

  useEffect(() => {
    loadMarketData();

    // Set up real-time updates for visible stocks
    const interval = setInterval(() => {
      if (stocks.length > 0) {
        updateStockPrices();
      }
    }, 5000);

    return () => {
      clearInterval(interval);
      realTimeDataService.cleanup();
    };
  }, []);

  const loadMarketData = async () => {
    try {
      setLoading(true);
      const data = await marketDataService.getESGStocks();
      setStocks(data);
    } catch (error) {
      console.error("Error loading market data:", error);
    } finally {
      setLoading(false);
    }
  };

  const updateStockPrices = async () => {
    try {
      const updatedStocks = await marketDataService.getESGStocks();
      setStocks(updatedStocks);
    } catch (error) {
      console.error("Error updating prices:", error);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      try {
        const searchResults = await marketDataService.searchStocks(query);
        setStocks(searchResults);
      } catch (error) {
        console.error("Error searching stocks:", error);
      }
    } else {
      loadMarketData();
    }
  };

  const toggleWatchlist = (symbol: string) => {
    const newWatchlist = new Set(watchlist);
    if (newWatchlist.has(symbol)) {
      newWatchlist.delete(symbol);
    } else {
      newWatchlist.add(symbol);
    }
    setWatchlist(newWatchlist);
  };

  const filteredStocks = stocks.filter((stock) => {
    if (selectedCategory === "all") return true;
    if (selectedCategory === "solar")
      return stock.sector.toLowerCase().includes("solar");
    if (selectedCategory === "wind")
      return (
        stock.sector.toLowerCase().includes("wind") ||
        stock.name.toLowerCase().includes("wind")
      );
    if (selectedCategory === "electric")
      return (
        stock.sector.toLowerCase().includes("electric") ||
        stock.name.toLowerCase().includes("tesla")
      );
    if (selectedCategory === "etf")
      return stock.sector.toLowerCase().includes("etf");
    return true;
  });

  const categories = [
    { id: "all", label: "All ESG", icon: Globe, count: stocks.length },
    {
      id: "solar",
      label: "Solar Energy",
      icon: Sun,
      count: stocks.filter((s) => s.sector.toLowerCase().includes("solar"))
        .length,
    },
    {
      id: "wind",
      label: "Wind Power",
      icon: Wind,
      count: stocks.filter((s) => s.sector.toLowerCase().includes("wind"))
        .length,
    },
    {
      id: "electric",
      label: "Electric Vehicles",
      icon: Zap,
      count: stocks.filter(
        (s) =>
          s.sector.toLowerCase().includes("electric") ||
          s.name.toLowerCase().includes("tesla"),
      ).length,
    },
    {
      id: "etf",
      label: "ESG ETFs",
      icon: BarChart3,
      count: stocks.filter((s) => s.sector.toLowerCase().includes("etf"))
        .length,
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-green-50 dark:from-neutral-900 dark:to-green-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">
            Loading Market Data...
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
            Fetching real-time ESG investment opportunities
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Header */}
      <header className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-6">
              <Link
                to="/"
                className="flex items-center space-x-2 text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-sm font-medium">Back to Dashboard</span>
              </Link>
              <div className="h-6 w-px bg-neutral-200 dark:bg-neutral-600"></div>
              <Logo size="md" />
            </div>

            <div className="flex items-center space-x-4">
              <ThemeSwitcher />
              <div className="h-6 w-px bg-neutral-200 dark:bg-neutral-600"></div>
              <UserProfile />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                ESG Investment Marketplace
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                Discover and invest in sustainable companies making a positive
                impact
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200 px-3 py-1"
              >
                <Activity className="w-4 h-4 mr-2" />
                Live Market Data
              </Badge>
              <Button variant="outline" onClick={loadMarketData}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search ESG stocks, companies, or sectors..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 pr-4 py-3 w-full rounded-lg border border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-800 focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm transition-all duration-200"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={
                  selectedCategory === category.id ? "default" : "outline"
                }
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center space-x-2"
              >
                <category.icon className="w-4 h-4" />
                <span>{category.label}</span>
                <Badge variant="secondary" className="ml-2 text-xs">
                  {category.count}
                </Badge>
              </Button>
            ))}
          </div>
        </div>

        {/* Market Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Total ESG Stocks
                  </p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {stocks.length}
                  </p>
                  <p className="text-sm text-green-600 font-medium mt-1">
                    Available for investment
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Avg ESG Score
                  </p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {Math.round(
                      stocks.reduce((acc, stock) => acc + stock.esgScore, 0) /
                        stocks.length,
                    )}
                  </p>
                  <p className="text-sm text-emerald-600 font-medium mt-1">
                    Excellent rating
                  </p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Top Gainers
                  </p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {filteredStocks.filter((s) => s.changePercent > 0).length}
                  </p>
                  <p className="text-sm text-green-600 font-medium mt-1">
                    Stocks up today
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Watchlist
                  </p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {watchlist.size}
                  </p>
                  <p className="text-sm text-blue-600 font-medium mt-1">
                    Stocks tracked
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                  <Star className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stock List */}
        <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
          <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold">
                ESG Investment Opportunities
              </CardTitle>
              <div className="flex items-center space-x-2">
                <Badge
                  variant="outline"
                  className="text-xs bg-green-50 text-green-700 border-green-200"
                >
                  Real-time prices
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-50 dark:bg-neutral-700/50">
                  <tr className="text-left">
                    <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                      Company
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                      24h Change
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                      ESG Score
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                      Market Cap
                    </th>
                    <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-700">
                  {filteredStocks.map((stock) => (
                    <tr
                      key={stock.symbol}
                      className="hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-green rounded-lg flex items-center justify-center">
                            <span className="text-white font-semibold text-sm">
                              {stock.symbol.charAt(0)}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-neutral-900 dark:text-white">
                              {stock.name}
                            </p>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400">
                              {stock.symbol} • {stock.sector}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-neutral-900 dark:text-white">
                            ${stock.price.toFixed(2)}
                          </p>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400">
                            Vol: {(stock.volume / 1000000).toFixed(1)}M
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div
                          className={`flex items-center ${stock.changePercent >= 0 ? "text-green-600" : "text-red-600"}`}
                        >
                          {stock.changePercent >= 0 ? (
                            <ArrowUpRight className="w-4 h-4 mr-1" />
                          ) : (
                            <ArrowDownRight className="w-4 h-4 mr-1" />
                          )}
                          <div>
                            <p className="font-medium text-sm">
                              {stock.changePercent >= 0 ? "+" : ""}
                              {stock.changePercent.toFixed(2)}%
                            </p>
                            <p className="text-xs">
                              {stock.change >= 0 ? "+" : ""}$
                              {stock.change.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <div className="flex-1">
                            <Progress value={stock.esgScore} className="h-2" />
                          </div>
                          <Badge
                            variant="outline"
                            className={`text-xs ${
                              stock.esgScore >= 90
                                ? "bg-green-50 text-green-700 border-green-200"
                                : stock.esgScore >= 80
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-yellow-50 text-yellow-700 border-yellow-200"
                            }`}
                          >
                            {stock.esgScore}
                          </Badge>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-medium text-neutral-900 dark:text-white">
                          ${(stock.marketCap / 1000000000).toFixed(1)}B
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant={
                              watchlist.has(stock.symbol) ? "default" : "ghost"
                            }
                            size="sm"
                            onClick={() => toggleWatchlist(stock.symbol)}
                          >
                            <Heart
                              className={`w-4 h-4 ${watchlist.has(stock.symbol) ? "fill-current" : ""}`}
                            />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedStock(stock)}
                          >
                            <Info className="w-4 h-4 mr-1" />
                            Details
                          </Button>
                          <Button variant="gradient" size="sm">
                            <ShoppingCart className="w-4 h-4 mr-1" />
                            Buy
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quick Investment Summary */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-0 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-2">
                    Ready to Make an Impact?
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-300 mb-4">
                    Start your sustainable investment journey with our top-rated
                    ESG stocks. Every dollar invested helps build a greener
                    future.
                  </p>
                  <div className="flex space-x-3">
                    <Button variant="gradient" size="lg">
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Start Investing
                    </Button>
                    <Button variant="outline" size="lg">
                      Learn More
                    </Button>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <Leaf className="w-12 h-12 text-green-600" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                Investment Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-white">
                      Diversify your ESG portfolio
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Spread investments across different green sectors
                    </p>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-white">
                      Check ESG scores regularly
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Ensure companies maintain sustainability standards
                    </p>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-white">
                      Long-term perspective
                    </p>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      Sustainable investing works best over time
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
