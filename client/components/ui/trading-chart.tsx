import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Activity } from "lucide-react";
import {
  marketDataService,
  type ChartData,
  type StockData,
} from "@/services/marketData";

interface TradingChartProps {
  symbol: string;
  stockData?: StockData;
  className?: string;
}

export function TradingChart({
  symbol,
  stockData,
  className,
}: TradingChartProps) {
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [selectedPeriod, setSelectedPeriod] = useState("1M");
  const [loading, setLoading] = useState(true);

  const periods = [
    { value: "1D", label: "1D" },
    { value: "1W", label: "1W" },
    { value: "1M", label: "1M" },
    { value: "3M", label: "3M" },
    { value: "1Y", label: "1Y" },
  ];

  useEffect(() => {
    loadChartData();
  }, [symbol, selectedPeriod]);

  const loadChartData = async () => {
    try {
      setLoading(true);
      const data = await marketDataService.getChartData(symbol, selectedPeriod);
      setChartData(data);
    } catch (error) {
      console.error("Error loading chart data:", error);
    } finally {
      setLoading(false);
    }
  };

  const createSVGPath = (data: ChartData[], width: number, height: number) => {
    if (data.length === 0) return "";

    const maxPrice = Math.max(...data.map((d) => d.high));
    const minPrice = Math.min(...data.map((d) => d.low));
    const priceRange = maxPrice - minPrice;

    const points = data.map((d, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((d.close - minPrice) / priceRange) * height;
      return `${x},${y}`;
    });

    return `M ${points.join(" L ")}`;
  };

  const getChartColor = () => {
    if (chartData.length < 2) return "#10b981";
    const firstPrice = chartData[0].close;
    const lastPrice = chartData[chartData.length - 1].close;
    return lastPrice >= firstPrice ? "#10b981" : "#ef4444";
  };

  const getPriceChange = () => {
    if (chartData.length < 2) return { change: 0, changePercent: 0 };
    const firstPrice = chartData[0].close;
    const lastPrice = chartData[chartData.length - 1].close;
    const change = lastPrice - firstPrice;
    const changePercent = (change / firstPrice) * 100;
    return { change, changePercent };
  };

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const formatVolume = (volume: number) => {
    if (volume >= 1000000) return `${(volume / 1000000).toFixed(1)}M`;
    if (volume >= 1000) return `${(volume / 1000).toFixed(1)}K`;
    return volume.toString();
  };

  if (loading) {
    return (
      <Card
        className={`border-0 bg-white dark:bg-neutral-800 shadow-sm ${className}`}
      >
        <CardContent className="p-6">
          <div className="animate-pulse">
            <div className="h-4 bg-neutral-200 dark:bg-neutral-700 rounded w-1/4 mb-4"></div>
            <div className="h-48 bg-neutral-200 dark:bg-neutral-700 rounded"></div>
          </div>
        </CardContent>
      </Card>
    );
  }

  const { change, changePercent } = getPriceChange();
  const chartColor = getChartColor();

  return (
    <Card
      className={`border-0 bg-white dark:bg-neutral-800 shadow-sm ${className}`}
    >
      <CardHeader className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-700">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold">
              {symbol} {stockData && `- ${stockData.name}`}
            </CardTitle>
            {stockData && (
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-2xl font-bold text-neutral-900 dark:text-white">
                  {formatPrice(stockData.price)}
                </span>
                <div
                  className={`flex items-center ${changePercent >= 0 ? "text-green-600" : "text-red-600"}`}
                >
                  {changePercent >= 0 ? (
                    <TrendingUp className="w-4 h-4 mr-1" />
                  ) : (
                    <TrendingDown className="w-4 h-4 mr-1" />
                  )}
                  <span className="font-medium">
                    {changePercent >= 0 ? "+" : ""}
                    {changePercent.toFixed(2)}%
                  </span>
                  <span className="text-sm ml-2">
                    ({change >= 0 ? "+" : ""}
                    {formatPrice(change)})
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="flex space-x-1">
            {periods.map((period) => (
              <Button
                key={period.value}
                variant={selectedPeriod === period.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedPeriod(period.value)}
                className="h-8 px-3"
              >
                {period.label}
              </Button>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        {/* Price Chart */}
        <div className="relative h-64 mb-6">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 600 240"
            className="overflow-visible"
          >
            {/* Grid lines */}
            <defs>
              <pattern
                id="grid"
                width="60"
                height="30"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 60 0 L 0 0 0 30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  opacity="0.1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            {/* Price line */}
            {chartData.length > 0 && (
              <>
                {/* Area fill */}
                <defs>
                  <linearGradient
                    id="areaGradient"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop
                      offset="0%"
                      stopColor={chartColor}
                      stopOpacity="0.2"
                    />
                    <stop
                      offset="100%"
                      stopColor={chartColor}
                      stopOpacity="0.02"
                    />
                  </linearGradient>
                </defs>
                <path
                  d={`${createSVGPath(chartData, 600, 240)} L 600,240 L 0,240 Z`}
                  fill="url(#areaGradient)"
                />

                {/* Price line */}
                <path
                  d={createSVGPath(chartData, 600, 240)}
                  fill="none"
                  stroke={chartColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Data points */}
                {selectedPeriod === "1D" &&
                  chartData.map((point, index) => {
                    if (index % Math.ceil(chartData.length / 10) === 0) {
                      const x = (index / (chartData.length - 1)) * 600;
                      const maxPrice = Math.max(
                        ...chartData.map((d) => d.high),
                      );
                      const minPrice = Math.min(...chartData.map((d) => d.low));
                      const priceRange = maxPrice - minPrice;
                      const y =
                        240 - ((point.close - minPrice) / priceRange) * 240;

                      return (
                        <circle
                          key={index}
                          cx={x}
                          cy={y}
                          r="3"
                          fill={chartColor}
                          className="hover:r-4 transition-all cursor-pointer"
                        >
                          <title>{`${new Date(point.timestamp).toLocaleTimeString()}: ${formatPrice(point.close)}`}</title>
                        </circle>
                      );
                    }
                    return null;
                  })}
              </>
            )}
          </svg>
        </div>

        {/* Chart Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
              Open
            </p>
            <p className="text-sm font-semibold text-neutral-900 dark:text-white mt-1">
              {chartData.length > 0 ? formatPrice(chartData[0].open) : "--"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
              High
            </p>
            <p className="text-sm font-semibold text-green-600 mt-1">
              {chartData.length > 0
                ? formatPrice(Math.max(...chartData.map((d) => d.high)))
                : "--"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
              Low
            </p>
            <p className="text-sm font-semibold text-red-600 mt-1">
              {chartData.length > 0
                ? formatPrice(Math.min(...chartData.map((d) => d.low)))
                : "--"}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
              Volume
            </p>
            <p className="text-sm font-semibold text-neutral-900 dark:text-white mt-1">
              {chartData.length > 0
                ? formatVolume(chartData[chartData.length - 1].volume)
                : "--"}
            </p>
          </div>
        </div>

        {/* Additional Stock Info */}
        {stockData && (
          <div className="mt-6 pt-6 border-t border-neutral-100 dark:border-neutral-700">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-neutral-500 dark:text-neutral-400">
                  Market Cap
                </p>
                <p className="font-semibold text-neutral-900 dark:text-white">
                  ${(stockData.marketCap / 1000000000).toFixed(1)}B
                </p>
              </div>
              <div>
                <p className="text-neutral-500 dark:text-neutral-400">
                  P/E Ratio
                </p>
                <p className="font-semibold text-neutral-900 dark:text-white">
                  {stockData.peRatio.toFixed(1)}
                </p>
              </div>
              <div>
                <p className="text-neutral-500 dark:text-neutral-400">
                  ESG Score
                </p>
                <div className="flex items-center space-x-2">
                  <Badge
                    variant="outline"
                    className={`text-xs ${
                      stockData.esgScore >= 90
                        ? "bg-green-50 text-green-700 border-green-200"
                        : stockData.esgScore >= 80
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-yellow-50 text-yellow-700 border-yellow-200"
                    }`}
                  >
                    {stockData.esgScore}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
