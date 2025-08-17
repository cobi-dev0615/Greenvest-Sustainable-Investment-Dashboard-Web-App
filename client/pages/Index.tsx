import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  Search
} from "lucide-react";

// Mock data for the dashboard
const portfolioData = {
  totalValue: 127650,
  dayChange: 2.34,
  dayChangeValue: 2950,
  greenImpactScore: 87,
  carbonOffset: 12.5,
  sdgAlignment: 6
};

const holdings = [
  { name: "Tesla Inc", symbol: "TSLA", value: 32000, allocation: 25.1, change: 3.2, tags: ["Clean Energy", "Carbon Neutral"] },
  { name: "Vestas Wind Systems", symbol: "VWS", value: 25600, allocation: 20.1, change: 1.8, tags: ["Renewable Energy"] },
  { name: "Beyond Meat", symbol: "BYND", value: 19200, allocation: 15.0, change: -0.5, tags: ["Sustainable Food"] },
  { name: "Brookfield Renewable", symbol: "BEP", value: 22400, allocation: 17.5, change: 2.1, tags: ["Renewable Energy"] },
  { name: "Unilever ESG Fund", symbol: "UL", value: 15300, allocation: 12.0, change: 0.9, tags: ["Fair Trade", "Low Impact"] },
  { name: "First Solar", symbol: "FSLR", value: 13150, allocation: 10.3, change: 4.2, tags: ["Solar Energy", "Clean Tech"] }
];

const impactMetrics = [
  { label: "Carbon Footprint Reduced", value: "12.5 tons", icon: Leaf, trend: "positive" },
  { label: "Clean Water Projects", value: "8 funded", icon: Droplets, trend: "positive" },
  { label: "Renewable Energy Generated", value: "450 MWh", icon: Sun, trend: "positive" },
  { label: "Waste Recycled", value: "2.3 tons", icon: Recycle, trend: "positive" }
];

const achievements = [
  { title: "Carbon Neutral Portfolio", description: "Achieved net-zero carbon impact", earned: true },
  { title: "Top 10% ESG Investor", description: "High environmental impact score", earned: true },
  { title: "Sustainable Pioneer", description: "6 months of green investing", earned: true },
  { title: "Clean Energy Champion", description: "50%+ renewable energy allocation", earned: false }
];

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);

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
          <h2 className="text-xl font-semibold text-neutral-700">Loading Greenvest Dashboard...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-green-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-green rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold text-neutral-900">Greenvest</h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400" />
                <input 
                  type="text" 
                  placeholder="Search investments..." 
                  className="pl-10 pr-4 py-2 w-64 rounded-lg border border-neutral-200 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4" />
              </Button>
              <Avatar>
                <AvatarImage src="/api/placeholder/32/32" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-neutral-900 mb-2">Welcome back, Jordan!</h2>
          <p className="text-neutral-600">Your sustainable investments are making a positive impact on our planet.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="metric-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">Portfolio Value</p>
                  <p className="text-2xl font-bold text-neutral-900">${portfolioData.totalValue.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">+{portfolioData.dayChange}% (+${portfolioData.dayChangeValue})</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="metric-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">Green Impact Score</p>
                  <p className="text-2xl font-bold text-neutral-900">{portfolioData.greenImpactScore}/100</p>
                  <div className="mt-2">
                    <Progress value={portfolioData.greenImpactScore} className="h-2" />
                  </div>
                </div>
                <div className="esg-score excellent">
                  A+
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="metric-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">Carbon Offset</p>
                  <p className="text-2xl font-bold text-neutral-900">{portfolioData.carbonOffset} tons</p>
                  <div className="flex items-center mt-2">
                    <Leaf className="w-4 h-4 text-green-500 mr-1" />
                    <span className="text-sm text-green-600">This month</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <Globe className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="metric-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-neutral-600">SDG Alignment</p>
                  <p className="text-2xl font-bold text-neutral-900">{portfolioData.sdgAlignment}/17</p>
                  <div className="flex items-center mt-2">
                    <Target className="w-4 h-4 text-blue-500 mr-1" />
                    <span className="text-sm text-blue-600">UN Goals supported</span>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Target className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Dashboard Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Portfolio Holdings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Portfolio Holdings</span>
                  <Button variant="outline" size="sm">View All</Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {holdings.map((holding, index) => (
                    <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-neutral-200 hover:border-green-300 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 bg-gradient-green rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">{holding.symbol.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="font-semibold text-neutral-900">{holding.name}</p>
                          <div className="flex space-x-2 mt-1">
                            {holding.tags.map((tag, tagIndex) => (
                              <span key={tagIndex} className="impact-badge">{tag}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-neutral-900">${holding.value.toLocaleString()}</p>
                        <div className="flex items-center justify-end space-x-2">
                          <span className="text-sm text-neutral-600">{holding.allocation}%</span>
                          <div className={`flex items-center ${holding.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {holding.change >= 0 ? (
                              <TrendingUp className="w-4 h-4 mr-1" />
                            ) : (
                              <TrendingDown className="w-4 h-4 mr-1" />
                            )}
                            <span className="text-sm">{Math.abs(holding.change)}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Impact Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Impact This Month</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {impactMetrics.map((metric, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <metric.icon className="w-4 h-4 text-green-600" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-neutral-900">{metric.label}</p>
                          <p className="text-lg font-bold text-green-600">{metric.value}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-yellow-500" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className={`p-3 rounded-lg border ${achievement.earned ? 'border-green-200 bg-green-50' : 'border-neutral-200 bg-neutral-50'}`}>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className={`font-medium text-sm ${achievement.earned ? 'text-green-900' : 'text-neutral-600'}`}>
                            {achievement.title}
                          </p>
                          <p className={`text-xs mt-1 ${achievement.earned ? 'text-green-700' : 'text-neutral-500'}`}>
                            {achievement.description}
                          </p>
                        </div>
                        {achievement.earned && (
                          <Award className="w-4 h-4 text-yellow-500 ml-2" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* ESG Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle>ESG Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-neutral-700">Environmental</span>
                      <span className="text-sm font-bold text-green-600">92</span>
                    </div>
                    <Progress value={92} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-neutral-700">Social</span>
                      <span className="text-sm font-bold text-blue-600">84</span>
                    </div>
                    <Progress value={84} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-neutral-700">Governance</span>
                      <span className="text-sm font-bold text-purple-600">88</span>
                    </div>
                    <Progress value={88} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 rounded-lg bg-green-50 border border-green-200">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-green"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-900">Tesla stock increased by 3.2%</p>
                    <p className="text-xs text-neutral-600">Your clean energy allocation is performing well</p>
                  </div>
                  <span className="text-xs text-neutral-500">2 hours ago</span>
                </div>
                <div className="flex items-center space-x-4 p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-900">New ESG report available for Unilever</p>
                    <p className="text-xs text-neutral-600">Check latest sustainability initiatives</p>
                  </div>
                  <span className="text-xs text-neutral-500">5 hours ago</span>
                </div>
                <div className="flex items-center space-x-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-900">Achieved Carbon Neutral Portfolio badge</p>
                    <p className="text-xs text-neutral-600">Congratulations on your environmental impact!</p>
                  </div>
                  <span className="text-xs text-neutral-500">1 day ago</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
