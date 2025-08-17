import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  PieChart,
  Globe,
  Droplets,
  Wind,
  Sun,
  Recycle,
  Users,
  Bell,
  Settings,
  Menu,
  Search,
  ChevronDown,
  MoreHorizontal,
  Star,
  Activity,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Plus,
  RefreshCw,
  TrendingDown as Trending,
} from "lucide-react";

// Mock data for the dashboard
const portfolioData = {
  totalValue: 127650,
  dayChange: 2.34,
  dayChangeValue: 2950,
  greenImpactScore: 87,
  carbonOffset: 12.5,
  sdgAlignment: 6,
};

const holdings = [
  {
    name: "Tesla Inc",
    symbol: "TSLA",
    value: 32000,
    allocation: 25.1,
    change: 3.2,
    price: 234.56,
    shares: 136.43,
    tags: ["Clean Energy", "Carbon Neutral"],
    esgScore: 94,
  },
  {
    name: "Vestas Wind Systems",
    symbol: "VWS",
    value: 25600,
    allocation: 20.1,
    change: 1.8,
    price: 28.4,
    shares: 901.41,
    tags: ["Renewable Energy"],
    esgScore: 92,
  },
  {
    name: "Beyond Meat",
    symbol: "BYND",
    value: 19200,
    allocation: 15.0,
    change: -0.5,
    price: 12.45,
    shares: 1542.61,
    tags: ["Sustainable Food"],
    esgScore: 88,
  },
  {
    name: "Brookfield Renewable",
    symbol: "BEP",
    value: 22400,
    allocation: 17.5,
    change: 2.1,
    price: 31.2,
    shares: 717.95,
    tags: ["Renewable Energy"],
    esgScore: 91,
  },
  {
    name: "Unilever ESG Fund",
    symbol: "UL",
    value: 15300,
    allocation: 12.0,
    change: 0.9,
    price: 52.15,
    shares: 293.51,
    tags: ["Fair Trade", "Low Impact"],
    esgScore: 89,
  },
  {
    name: "First Solar",
    symbol: "FSLR",
    value: 13150,
    allocation: 10.3,
    change: 4.2,
    price: 89.25,
    shares: 147.37,
    tags: ["Solar Energy", "Clean Tech"],
    esgScore: 93,
  },
];

const impactMetrics = [
  {
    label: "Carbon Footprint Reduced",
    value: "12.5 tons",
    icon: Leaf,
    trend: "positive",
    percentage: 23,
  },
  {
    label: "Clean Water Projects",
    value: "8 funded",
    icon: Droplets,
    trend: "positive",
    percentage: 15,
  },
  {
    label: "Renewable Energy Generated",
    value: "450 MWh",
    icon: Sun,
    trend: "positive",
    percentage: 31,
  },
  {
    label: "Waste Recycled",
    value: "2.3 tons",
    icon: Recycle,
    trend: "positive",
    percentage: 12,
  },
];

const achievements = [
  {
    title: "Carbon Neutral Portfolio",
    description: "Achieved net-zero carbon impact",
    earned: true,
    date: "Dec 2024",
  },
  {
    title: "Top 10% ESG Investor",
    description: "High environmental impact score",
    earned: true,
    date: "Nov 2024",
  },
  {
    title: "Sustainable Pioneer",
    description: "6 months of green investing",
    earned: true,
    date: "Oct 2024",
  },
  {
    title: "Clean Energy Champion",
    description: "50%+ renewable energy allocation",
    earned: false,
    progress: 73,
  },
];

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState("overview");

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-50 to-green-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-xl font-semibold text-neutral-700">
            Loading Greenvest Dashboard...
          </h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-900">
      {/* Professional Header - Binance Style */}
      <header className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center h-16">
            {/* Logo and Navigation */}
            <div className="flex items-center space-x-8">
              <Logo size="md" />

              <nav className="hidden md:flex space-x-6">
                <Link to="/portfolio">
                  <Button
                    variant="ghost"
                    className="text-sm font-medium h-8 px-3"
                  >
                    Portfolio
                  </Button>
                </Link>
                <Link to="/invest">
                  <Button
                    variant="ghost"
                    className="text-sm font-medium h-8 px-3"
                  >
                    Markets
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  className="text-sm font-medium h-8 px-3"
                >
                  Impact
                </Button>
                <Button
                  variant="ghost"
                  className="text-sm font-medium h-8 px-3"
                >
                  Analytics
                </Button>
              </nav>
            </div>

            {/* Search and User Actions */}
            <div className="flex items-center space-x-3">
              <div className="relative hidden lg:block">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Search assets, companies, ESG funds..."
                  className="pl-10 pr-4 py-2.5 w-80 rounded-lg border border-neutral-200 dark:border-neutral-600 bg-white dark:bg-neutral-700 focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm transition-all duration-200"
                />
              </div>

              {/* Mobile search button */}
              <Button variant="ghost" size="sm" className="lg:hidden">
                <Search className="w-4 h-4" />
              </Button>

              {/* Quick action buttons */}
              <Link to="/invest">
                <Button variant="outline" size="sm" className="hidden md:flex">
                  <Plus className="w-4 h-4 mr-2" />
                  Invest
                </Button>
              </Link>

              <Button variant="ghost" size="sm" className="relative">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </Button>

              {/* Theme Switcher */}
              <ThemeSwitcher />

              {/* Divider */}
              <div className="h-6 w-px bg-neutral-200 dark:bg-neutral-600"></div>

              {/* Enhanced User Profile */}
              <UserProfile />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Portfolio Summary Cards - Binance Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Total Portfolio Value
                  </p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                    ${portfolioData.totalValue.toLocaleString()}
                  </p>
                  <div className="flex items-center space-x-1">
                    <ArrowUpRight className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium text-green-600">
                      +{portfolioData.dayChange}%
                    </span>
                    <span className="text-xs text-neutral-500">
                      (+${portfolioData.dayChangeValue})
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
                <div className="space-y-1">
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Green Impact Score
                  </p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {portfolioData.greenImpactScore}
                  </p>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1">
                      <Progress
                        value={portfolioData.greenImpactScore}
                        className="h-2"
                      />
                    </div>
                    <Badge
                      variant="outline"
                      className="text-xs bg-green-50 text-green-700 border-green-200"
                    >
                      A+
                    </Badge>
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
                <div className="space-y-1">
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    Carbon Offset
                  </p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {portfolioData.carbonOffset} tons
                  </p>
                  <div className="flex items-center space-x-1">
                    <Activity className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-blue-600 font-medium">
                      This month
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                  <Globe className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">
                    SDG Goals
                  </p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white">
                    {portfolioData.sdgAlignment}/17
                  </p>
                  <div className="flex items-center space-x-1">
                    <Target className="w-4 h-4 text-purple-500" />
                    <span className="text-sm text-purple-600 font-medium">
                      UN Goals
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Portfolio Holdings Table - Binance Style */}
          <div className="lg:col-span-2">
            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-semibold">
                    Portfolio Holdings
                  </CardTitle>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="secondary" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                    <Button variant="ghost" size="sm">
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-neutral-50 dark:bg-neutral-700/50">
                      <tr className="text-left">
                        <th className="px-6 py-3 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Asset
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Price
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Holdings
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          24h Change
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          ESG Score
                        </th>
                        <th className="px-6 py-3 text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100 dark:divide-neutral-700">
                      {holdings.map((holding, index) => (
                        <tr
                          key={index}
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
                                    .map((tag, tagIndex) => (
                                      <Badge
                                        key={tagIndex}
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
                            <p className="font-medium text-neutral-900 dark:text-white">
                              ${holding.price}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-neutral-900 dark:text-white">
                                ${holding.value.toLocaleString()}
                              </p>
                              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                                {holding.shares} shares
                              </p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div
                              className={`flex items-center ${holding.change >= 0 ? "text-green-600" : "text-red-600"}`}
                            >
                              {holding.change >= 0 ? (
                                <ArrowUpRight className="w-4 h-4 mr-1" />
                              ) : (
                                <ArrowDownRight className="w-4 h-4 mr-1" />
                              )}
                              <span className="font-medium">
                                {Math.abs(holding.change)}%
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-2">
                              <div className="flex-1">
                                <Progress
                                  value={holding.esgScore}
                                  className="h-2"
                                />
                              </div>
                              <span className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
                                {holding.esgScore}
                              </span>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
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
            {/* Impact Metrics */}
            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
                <CardTitle className="text-lg font-semibold">
                  Impact Metrics
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {impactMetrics.map((metric, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg bg-neutral-50 dark:bg-neutral-700/50"
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                          <metric.icon className="w-5 h-5 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-neutral-900 dark:text-white">
                            {metric.label}
                          </p>
                          <p className="text-lg font-bold text-green-600">
                            {metric.value}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          +{metric.percentage}%
                        </p>
                        <div className="w-16 mt-1">
                          <Progress
                            value={metric.percentage * 3}
                            className="h-1"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="border-0 bg-white dark:bg-neutral-800 shadow-sm">
              <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
                <CardTitle className="text-lg font-semibold flex items-center">
                  <Award className="w-5 h-5 mr-2 text-yellow-500" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border transition-all ${
                        achievement.earned
                          ? "border-green-200 bg-green-50 dark:bg-green-900/20 dark:border-green-800"
                          : "border-neutral-200 bg-neutral-50 dark:bg-neutral-700/50 dark:border-neutral-600"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p
                            className={`font-medium text-sm ${
                              achievement.earned
                                ? "text-green-900 dark:text-green-100"
                                : "text-neutral-700 dark:text-neutral-300"
                            }`}
                          >
                            {achievement.title}
                          </p>
                          <p
                            className={`text-xs mt-1 ${
                              achievement.earned
                                ? "text-green-700 dark:text-green-300"
                                : "text-neutral-500 dark:text-neutral-400"
                            }`}
                          >
                            {achievement.description}
                          </p>
                          {achievement.earned ? (
                            <p className="text-xs text-green-600 dark:text-green-400 mt-2 font-medium">
                              Earned {achievement.date}
                            </p>
                          ) : (
                            achievement.progress && (
                              <div className="mt-2">
                                <div className="flex justify-between items-center mb-1">
                                  <span className="text-xs text-neutral-600 dark:text-neutral-400">
                                    Progress
                                  </span>
                                  <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                                    {achievement.progress}%
                                  </span>
                                </div>
                                <Progress
                                  value={achievement.progress}
                                  className="h-1.5"
                                />
                              </div>
                            )
                          )}
                        </div>
                        {achievement.earned && (
                          <Star className="w-4 h-4 text-yellow-500 ml-2 fill-current" />
                        )}
                      </div>
                    </div>
                  ))}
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
                    <Button
                      variant="gradient"
                      size="lg"
                      className="w-full justify-start"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Invest in Green Assets
                    </Button>
                  </Link>
                  <Link to="/portfolio">
                    <Button
                      variant="outline"
                      className="w-full justify-start hover:bg-green-50 dark:hover:bg-green-900/20"
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      View Portfolio
                    </Button>
                  </Link>
                  <Button variant="secondary" className="w-full justify-start">
                    <Download className="w-4 h-4 mr-2" />
                    Download Report
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20"
                  >
                    <Target className="w-4 h-4 mr-2" />
                    Set Impact Goals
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
