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
  ArrowLeft,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  Activity,
  Calendar,
  Download,
  Plus,
  RefreshCw,
  Globe,
  Droplets,
  Sun,
  Wind,
  MinusCircle,
  MoreHorizontal,
  TrendingUp as Growth,
  AlertTriangle,
  CheckCircle,
  Info,
} from "lucide-react";
import {
  marketDataService,
  type PortfolioHolding,
} from "@/services/marketData";

export default function Portfolio() {
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState("1M");
  const [totalValue, setTotalValue] = useState(0);
  const [totalGainLoss, setTotalGainLoss] = useState(0);
  const [totalGainLossPercent, setTotalGainLossPercent] = useState(0);

  useEffect(() => {
    loadPortfolioData();

    // Update portfolio data every 10 seconds
    const interval = setInterval(() => {
      loadPortfolioData();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const loadPortfolioData = async () => {
    try {
      setLoading(true);
      const portfolioHoldings = await marketDataService.getPortfolioHoldings();
      setHoldings(portfolioHoldings);

      // Calculate totals
      const totalVal = portfolioHoldings.reduce(
        (sum, holding) => sum + holding.totalValue,
        0,
      );
      const totalGL = portfolioHoldings.reduce(
        (sum, holding) => sum + holding.gainLoss,
        0,
      );
      const totalCost = portfolioHoldings.reduce(
        (sum, holding) => sum + holding.shares * holding.avgCost,
        0,
      );
      const totalGLPercent = totalCost > 0 ? (totalGL / totalCost) * 100 : 0;

      setTotalValue(totalVal);
      setTotalGainLoss(totalGL);
      setTotalGainLossPercent(totalGLPercent);
    } catch (error) {
      console.error("Error loading portfolio data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getPerformanceColor = (percent: number) => {
    if (percent > 0) return "text-green-600";
    if (percent < 0) return "text-red-600";
    return "text-neutral-500";
  };

  const getPerformanceIcon = (percent: number) => {
    if (percent > 0) return <ArrowUpRight className="w-4 h-4" />;
    if (percent < 0) return <ArrowDownRight className="w-4 h-4" />;
    return <Activity className="w-4 h-4" />;
  };

  const getAssetAllocation = () => {
    const sectors: { [key: string]: number } = {};
    holdings.forEach((holding) => {
      if (holding.tags.length > 0) {
        const sector = holding.tags[0];
        sectors[sector] = (sectors[sector] || 0) + holding.totalValue;
      }
    });

    return Object.entries(sectors)
      .map(([sector, value]) => ({
        sector,
        value,
        percentage: (value / totalValue) * 100,
      }))
      .sort((a, b) => b.value - a.value);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-green-50 dark:from-neutral-900 dark:to-green-900">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-neutral-700 dark:text-neutral-300">
            Loading Portfolio...
          </h2>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
            Calculating your sustainable investments
          </p>
        </div>
      </div>
    );
  }

  const allocation = getAssetAllocation();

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
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-2">
                Portfolio Overview
              </h1>
              <p className="text-neutral-600 dark:text-neutral-400">
                Track your sustainable investments and their environmental
                impact
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={loadPortfolioData}>
                <RefreshCw className="w-4 h-4 mr-2" />
                Refresh
              </Button>
              <Button variant="secondary">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Link to="/invest">
                <Button variant="gradient">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Investment
                </Button>
              </Link>
            </div>
          </div>

          {/* Portfolio Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                      Total Portfolio Value
                    </p>
                    <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                      ${totalValue.toLocaleString()}
                    </p>
                    <div
                      className={`flex items-center mt-2 ${getPerformanceColor(totalGainLossPercent)}`}
                    >
                      {getPerformanceIcon(totalGainLossPercent)}
                      <span className="text-sm font-medium ml-1">
                        {totalGainLossPercent >= 0 ? "+" : ""}
                        {totalGainLossPercent.toFixed(2)}%
                      </span>
                      <span className="text-xs ml-2">
                        ({totalGainLoss >= 0 ? "+" : ""}$
                        {totalGainLoss.toLocaleString()})
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                      Holdings
                    </p>
                    <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                      {holdings.length}
                    </p>
                    <div className="flex items-center mt-2">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-600 font-medium">
                        All ESG certified
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                    <PieChart className="w-6 h-6 text-blue-600" />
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
                        holdings.reduce((acc, h) => acc + h.esgScore, 0) /
                          holdings.length,
                      )}
                    </p>
                    <div className="flex items-center mt-2">
                      <Leaf className="w-4 h-4 text-emerald-500 mr-1" />
                      <span className="text-sm text-emerald-600 font-medium">
                        Excellent impact
                      </span>
                    </div>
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
                      Today's Change
                    </p>
                    <p
                      className={`text-2xl font-bold ${getPerformanceColor(totalGainLossPercent)}`}
                    >
                      {totalGainLossPercent >= 0 ? "+" : ""}
                      {totalGainLossPercent.toFixed(2)}%
                    </p>
                    <div className="flex items-center mt-2">
                      {getPerformanceIcon(totalGainLossPercent)}
                      <span
                        className={`text-sm font-medium ml-1 ${getPerformanceColor(totalGainLoss)}`}
                      >
                        ${Math.abs(totalGainLoss).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <Activity className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Holdings Table */}
          <div className="lg:col-span-2">
            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">
                    Holdings
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700 border-green-200"
                    >
                      Live prices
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
                          Asset
                        </th>
                        <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Shares
                        </th>
                        <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Current Price
                        </th>
                        <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Total Value
                        </th>
                        <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Gain/Loss
                        </th>
                        <th className="px-6 py-4 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-700">
                      {holdings.map((holding) => (
                        <tr
                          key={holding.symbol}
                          className="hover:bg-neutral-50 dark:hover:bg-neutral-700/50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-gradient-green rounded-lg flex items-center justify-center">
                                <span className="text-white font-semibold text-sm">
                                  {holding.symbol.charAt(0)}
                                </span>
                              </div>
                              <div>
                                <p className="font-medium text-neutral-900 dark:text-white">
                                  {holding.name}
                                </p>
                                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                  {holding.symbol}
                                </p>
                                <div className="flex space-x-1 mt-1">
                                  {holding.tags
                                    .slice(0, 2)
                                    .map((tag, index) => (
                                      <Badge
                                        key={index}
                                        variant="outline"
                                        className="text-xs bg-green-50 text-green-700 border-green-200"
                                      >
                                        {tag}
                                      </Badge>
                                    ))}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-neutral-900 dark:text-white">
                                {holding.shares.toFixed(2)}
                              </p>
                              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                @ ${holding.avgCost.toFixed(2)}
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-medium text-neutral-900 dark:text-white">
                              ${holding.currentPrice.toFixed(2)}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="font-semibold text-neutral-900 dark:text-white">
                              ${holding.totalValue.toLocaleString()}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <div
                              className={`${getPerformanceColor(holding.gainLossPercent)}`}
                            >
                              <div className="flex items-center">
                                {getPerformanceIcon(holding.gainLossPercent)}
                                <div className="ml-1">
                                  <p className="font-medium text-sm">
                                    {holding.gainLossPercent >= 0 ? "+" : ""}
                                    {holding.gainLossPercent.toFixed(2)}%
                                  </p>
                                  <p className="text-xs">
                                    {holding.gainLoss >= 0 ? "+" : ""}$
                                    {holding.gainLoss.toFixed(2)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-1">
                              <Button variant="outline" size="sm">
                                <Plus className="w-3 h-3" />
                              </Button>
                              <Button variant="outline" size="sm">
                                <MinusCircle className="w-3 h-3" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="w-4 h-4" />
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
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Asset Allocation */}
            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
                <CardTitle className="text-lg font-semibold">
                  Asset Allocation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {allocation.map((item, index) => (
                    <div key={item.sector}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                          {item.sector}
                        </span>
                        <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                          {item.percentage.toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={item.percentage} className="h-2" />
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                        ${item.value.toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Summary */}
            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
                <CardTitle className="text-lg font-semibold">
                  Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      Total Return
                    </span>
                    <span
                      className={`font-semibold ${getPerformanceColor(totalGainLossPercent)}`}
                    >
                      {totalGainLossPercent >= 0 ? "+" : ""}
                      {totalGainLossPercent.toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      Best Performer
                    </span>
                    <span className="font-semibold text-green-600">
                      {holdings.length > 0
                        ? holdings.reduce((best, current) =>
                            current.gainLossPercent > best.gainLossPercent
                              ? current
                              : best,
                          ).symbol
                        : "N/A"}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-neutral-600 dark:text-neutral-400">
                      Worst Performer
                    </span>
                    <span className="font-semibold text-red-600">
                      {holdings.length > 0
                        ? holdings.reduce((worst, current) =>
                            current.gainLossPercent < worst.gainLossPercent
                              ? current
                              : worst,
                          ).symbol
                        : "N/A"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
                <CardTitle className="text-lg font-semibold">
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  <Link to="/invest">
                    <Button variant="gradient" className="w-full justify-start">
                      <Plus className="w-4 h-4 mr-2" />
                      Add New Investment
                    </Button>
                  </Link>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Detailed Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Export Portfolio Report
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20"
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Rebalance Portfolio
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
