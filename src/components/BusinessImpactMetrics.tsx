import { useState, useEffect } from "react";
import { ResponsiveCard } from "./ResponsiveCard";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  ComposedChart,
} from "recharts";
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Target,
  Briefcase,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Calculator,
  Award,
} from "lucide-react";

// Mock business impact data
const roiData = [
  { month: "1월", investment: 850, savings: 1200, roi: 41.2 },
  { month: "2월", investment: 820, savings: 1350, roi: 64.6 },
  { month: "3월", investment: 780, savings: 1420, roi: 82.1 },
  { month: "4월", investment: 750, savings: 1580, roi: 110.7 },
  { month: "5월", investment: 720, savings: 1650, roi: 129.2 },
  { month: "6월", investment: 700, savings: 1720, roi: 145.7 },
];

const costEfficiencyData = [
  {
    category: "인건비 절약",
    value: 450000000,
    percentage: 42.3,
  },
  {
    category: "처리 시간 단축",
    value: 280000000,
    percentage: 26.3,
  },
  { category: "오류 감소", value: 180000000, percentage: 16.9 },
  {
    category: "시스템 효율화",
    value: 155000000,
    percentage: 14.5,
  },
];

const kpiMetrics = [
  {
    title: "ROI",
    value: "145.7%",
    change: "+16.5%",
    trend: "up",
    target: "150%",
    description: "투자 대비 수익률",
    icon: DollarSign,
    color: "success",
  },
  {
    title: "비용 효율성",
    value: "10.65억원",
    change: "+12.8%",
    trend: "up",
    target: "12억원",
    description: "연간 비용 절감",
    icon: Calculator,
    color: "blue",
  },
  {
    title: "고객 만족도",
    value: "94.2%",
    change: "+2.1%",
    trend: "up",
    target: "95%",
    description: "NPS 기준",
    icon: Users,
    color: "purple",
  },
  {
    title: "처리 속도 개선",
    value: "68.5%",
    change: "+8.9%",
    trend: "up",
    target: "70%",
    description: "평균 처리시간 감소",
    icon: Clock,
    color: "orange",
  },
];

const competitorComparison = [
  {
    metric: "자동화율",
    company: "우리",
    value: 72.4,
    industry: 45.2,
  },
  {
    metric: "처리속도",
    company: "우리",
    value: 12.8,
    industry: 28.5,
  },
  {
    metric: "정확도",
    company: "우리",
    value: 94.6,
    industry: 87.3,
  },
  {
    metric: "고객만족",
    company: "우리",
    value: 94.2,
    industry: 78.9,
  },
];

export function BusinessImpactMetrics() {
  const [selectedPeriod, setSelectedPeriod] =
    useState("6months");
  const [showComparison, setShowComparison] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("ko-KR", {
      style: "currency",
      currency: "KRW",
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(amount);
  };

  const getColorByType = (color: string) => {
    const colors = {
      success: "text-success bg-success/10 border-success/20",
      blue: "text-blue-600 bg-blue-500/10 border-blue-500/20",
      purple:
        "text-purple-600 bg-purple-500/10 border-purple-500/20",
      orange:
        "text-orange-600 bg-orange-500/10 border-orange-500/20",
    };
    return (
      colors[color as keyof typeof colors] || colors.success
    );
  };

  const getProgressColor = (
    current: number,
    target: number,
  ) => {
    const percentage = (current / target) * 100;
    if (percentage >= 95) return "bg-success";
    if (percentage >= 80) return "bg-warning";
    return "bg-primary";
  };

  return (
    <ResponsiveCard>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-600/10 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-green-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              비즈니스 임팩트
            </h3>
            <p className="text-sm text-foreground-muted">
              ROI, 비용 효율성 및 경영 성과 지표
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={showComparison ? "default" : "outline"}
            size="sm"
            onClick={() => setShowComparison(!showComparison)}
          >
            <PieChart className="w-4 h-4 mr-2" />
            업계 비교
          </Button>
          <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
            <Award className="w-3 h-3 mr-1" />
            업계 1위
          </Badge>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpiMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const targetValue = parseFloat(
            metric.target
              .replace("%", "")
              .replace("억원", "")
              .replace("12", "12"),
          );
          const currentValue = parseFloat(
            metric.value
              .replace("%", "")
              .replace("10.65억원", "10.65")
              .replace("94.2", "94.2")
              .replace("68.5", "68.5"),
          );
          const progress = (currentValue / targetValue) * 100;

          return (
            <div
              key={index}
              className={`p-4 rounded-lg border ${getColorByType(metric.color)} transition-all duration-200 hover:shadow-soft`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-8 h-8 rounded-lg ${getColorByType(metric.color).replace("text-", "bg-").replace("bg-", "bg-").replace("/10", "/20")} flex items-center justify-center`}
                >
                  <Icon
                    className={`w-4 h-4 ${getColorByType(metric.color).split(" ")[0]}`}
                  />
                </div>
                <div className="flex items-center gap-1">
                  {metric.trend === "up" ? (
                    <ArrowUpRight className="w-3 h-3 text-success" />
                  ) : (
                    <ArrowDownRight className="w-3 h-3 text-destructive" />
                  )}
                  <span
                    className={`text-xs font-medium ${metric.trend === "up" ? "text-success" : "text-destructive"}`}
                  >
                    {metric.change}
                  </span>
                </div>
              </div>

              <div className="mb-2">
                <div className="text-xl font-bold text-foreground">
                  {metric.value}
                </div>
                <div className="text-xs text-foreground-muted">
                  {metric.title}
                </div>
              </div>

              <div className="mb-2">
                <div className="flex items-center justify-between text-xs text-foreground-muted mb-1">
                  <span>목표까지</span>
                  <span>
                    {Math.min(100, progress).toFixed(0)}%
                  </span>
                </div>
                <Progress
                  value={Math.min(100, progress)}
                  className="h-1.5"
                />
              </div>

              <div className="text-xs text-foreground-muted">
                {metric.description}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* ROI Trend */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">
              ROI 추이 분석
            </h4>
            <Badge className="bg-success/10 text-success border-success/20">
              +145.7% YTD
            </Badge>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={roiData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(148, 163, 184, 0.2)"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: "rgb(100, 116, 139)",
                  }}
                />
                <YAxis
                  yAxisId="left"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: "rgb(100, 116, 139)",
                  }}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{
                    fontSize: 12,
                    fill: "rgb(100, 116, 139)",
                  }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgb(255, 255, 255)",
                    border: "1px solid rgb(226, 232, 240)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value, name) => {
                    if (name === "roi")
                      return [`${value}%`, "ROI"];
                    return [
                      `${value}만원`,
                      name === "investment" ? "투자" : "절약",
                    ];
                  }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="investment"
                  fill="rgb(239, 68, 68)"
                  name="investment"
                />
                <Bar
                  yAxisId="left"
                  dataKey="savings"
                  fill="rgb(34, 197, 94)"
                  name="savings"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="roi"
                  stroke="rgb(59, 130, 246)"
                  strokeWidth={3}
                  name="roi"
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-xs text-foreground-muted">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-red-500 rounded-full" />
                <span>투자</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>절약</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <span>ROI</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cost Efficiency Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">
              비용 절감 구성
            </h4>
            <span className="text-sm font-medium text-success">
              ₩10.65억
            </span>
          </div>

          <div className="space-y-3">
            {costEfficiencyData.map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-foreground">
                      {formatCurrency(item.value)}
                    </span>
                    <span className="text-xs text-foreground-muted">
                      ({item.percentage}%)
                    </span>
                  </div>
                </div>
                <Progress
                  value={item.percentage * 2.5}
                  className="h-2"
                />
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-border">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground-muted">
                월평균 절감액
              </span>
              <span className="font-medium text-foreground">
                ₩88.8백만
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Industry Comparison */}
      {showComparison && (
        <div className="mb-6 p-4 bg-muted/30 rounded-lg">
          <h4 className="text-sm font-medium text-foreground mb-4">
            업계 대비 성과
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {competitorComparison.map((item, index) => (
              <div
                key={index}
                className="p-3 bg-background rounded-lg border border-border"
              >
                <div className="text-xs text-foreground-muted mb-1">
                  {item.metric}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg font-bold text-foreground">
                    {item.value}%
                  </span>
                  <span className="text-xs text-success">
                    vs {item.industry}%
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-foreground-muted">
                      우리
                    </span>
                    <span className="text-foreground">
                      {item.value}%
                    </span>
                  </div>
                  <Progress
                    value={item.value}
                    className="h-1"
                  />
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-foreground-muted">
                      업계평균
                    </span>
                    <span className="text-foreground-muted">
                      {item.industry}%
                    </span>
                  </div>
                  <Progress
                    value={item.industry}
                    className="h-1 opacity-50"
                  />
                </div>
                <div className="mt-2 text-xs text-success">
                  +{(item.value - item.industry).toFixed(1)}%p
                  우위
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Key Insights */}
      <div className="pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-foreground mb-3">
          핵심 인사이트
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-600">
                성과
              </span>
            </div>
            <p className="text-sm text-foreground">
              6개월간 ROI가 145.7%로 목표를 97% 달성했습니다.
              특히 처리 속도 개선이 비용 절감에 크게
              기여했습니다.
            </p>
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-600">
                개선 기회
              </span>
            </div>
            <p className="text-sm text-foreground">
              고객 만족도가 95% 목표에 근접했습니다. 추가 UX
              개선으로 업계 최고 수준 달성 가능합니다.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-foreground-muted">
            데이터 기준: 2024년 1-6월
          </span>
          <Button variant="outline" size="sm">
            <Calculator className="w-4 h-4 mr-2" />
            ROI 계산기
          </Button>
        </div>
      </div>
    </ResponsiveCard>
  );
}