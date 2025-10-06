import { useState, useEffect } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { 
  TrendingUp, 
  TrendingDown,
  Brain,
  AlertTriangle,
  Target,
  Zap,
  Calendar,
  ArrowRight,
  Eye,
  BarChart3
} from 'lucide-react';

// Mock predictive data
const trendData = [
  { month: '1월', actual: 72.4, predicted: 73.8, confidence: 85 },
  { month: '2월', actual: 74.1, predicted: 75.2, confidence: 87 },
  { month: '3월', actual: 75.8, predicted: 76.5, confidence: 89 },
  { month: '4월', actual: null, predicted: 77.2, confidence: 91 },
  { month: '5월', actual: null, predicted: 78.1, confidence: 88 },
  { month: '6월', actual: null, predicted: 79.3, confidence: 86 }
];

const anomalyData = [
  { category: '정상', value: 94.2, color: '#10b981' },
  { category: '경미한 이상', value: 4.8, color: '#f59e0b' },
  { category: '심각한 이상', value: 1.0, color: '#ef4444' }
];

const riskPredictions = [
  {
    type: '고위험 케이스',
    current: 12,
    predicted: 8,
    trend: 'down',
    confidence: 92,
    timeframe: '다음 7일'
  },
  {
    type: '처리 지연',
    current: 5,
    predicted: 11,
    trend: 'up',
    confidence: 87,
    timeframe: '다음 3일'
  },
  {
    type: '시스템 부하',
    current: 68,
    predicted: 82,
    trend: 'up',
    confidence: 95,
    timeframe: '다음 24시간'
  }
];

export function PredictiveAnalytics() {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const [confidenceThreshold, setConfidenceThreshold] = useState(85);

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-success';
    if (confidence >= 80) return 'text-warning';
    return 'text-destructive';
  };

  const getConfidenceBadge = (confidence: number) => {
    if (confidence >= 90) return 'bg-success/10 text-success border-success/20';
    if (confidence >= 80) return 'bg-warning/10 text-warning border-warning/20';
    return 'bg-destructive/10 text-destructive border-destructive/20';
  };

  const getTrendIcon = (trend: string) => {
    return trend === 'up' ? TrendingUp : TrendingDown;
  };

  const getTrendColor = (trend: string) => {
    return trend === 'up' ? 'text-destructive' : 'text-success';
  };

  return (
    <ResponsiveCard>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/10 to-purple-600/10 flex items-center justify-center">
            <Brain className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI 예측 분석</h3>
            <p className="text-sm text-foreground-muted">머신러닝 기반 트렌드 예측 및 이상 징후 탐지</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/20">
            <Zap className="w-3 h-3 mr-1" />
            실시간 AI
          </Badge>
          <Button variant="outline" size="sm">
            <Eye className="w-4 h-4 mr-2" />
            상세 분석
          </Button>
        </div>
      </div>

      {/* Prediction Accuracy */}
      <div className="mb-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-950/20 dark:to-blue-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">AI 모델 정확도</span>
          <Badge className="bg-success/10 text-success border-success/20">94.6%</Badge>
        </div>
        <Progress value={94.6} className="h-2 mb-2" />
        <div className="flex items-center justify-between text-xs text-foreground-muted">
          <span>지난 30일 평균</span>
          <span>+2.1% 개선</span>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Trend Prediction Chart */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">자동 승인률 예측</h4>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-xs text-foreground-muted mr-3">실제</span>
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <span className="text-xs text-foreground-muted">예측</span>
            </div>
          </div>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                  domain={['dataMin - 2', 'dataMax + 2']}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgb(255, 255, 255)',
                    border: '1px solid rgb(226, 232, 240)',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="rgb(59, 130, 246)" 
                  strokeWidth={2}
                  dot={{ fill: 'rgb(59, 130, 246)', strokeWidth: 2, r: 4 }}
                  connectNulls={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="rgb(139, 92, 246)" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: 'rgb(139, 92, 246)', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="text-xs text-foreground-muted">
            다음 3개월 예측 신뢰도: <span className="text-success font-medium">88.7%</span>
          </div>
        </div>

        {/* Anomaly Detection */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">이상 징후 탐지</h4>
            <Badge className="bg-success/10 text-success border-success/20">정상</Badge>
          </div>
          
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={anomalyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {anomalyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value) => [`${value}%`, '']}
                  contentStyle={{
                    backgroundColor: 'rgb(255, 255, 255)',
                    border: '1px solid rgb(226, 232, 240)',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {anomalyData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full" 
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-foreground-muted">{item.category}</span>
                </div>
                <span className="text-foreground font-medium">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Predictions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-medium text-foreground">위험 요소 예측</h4>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-foreground-muted" />
            <span className="text-xs text-foreground-muted">다음 7일</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {riskPredictions.map((risk, index) => {
            const TrendIcon = getTrendIcon(risk.trend);
            
            return (
              <div 
                key={index}
                className="p-4 bg-muted/30 rounded-lg border border-border hover:border-opacity-60 transition-all duration-200 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <h5 className="text-sm font-medium text-foreground">{risk.type}</h5>
                  <Badge className={getConfidenceBadge(risk.confidence)}>
                    {risk.confidence}%
                  </Badge>
                </div>
                
                <div className="flex items-center gap-4 mb-3">
                  <div>
                    <span className="text-xs text-foreground-muted">현재</span>
                    <div className="text-lg font-bold text-foreground">{risk.current}</div>
                  </div>
                  
                  <ArrowRight className="w-4 h-4 text-foreground-muted" />
                  
                  <div>
                    <span className="text-xs text-foreground-muted">예측</span>
                    <div className={`text-lg font-bold ${getTrendColor(risk.trend)}`}>
                      {risk.predicted}
                    </div>
                  </div>
                  
                  <div className="ml-auto">
                    <TrendIcon className={`w-4 h-4 ${getTrendColor(risk.trend)}`} />
                  </div>
                </div>
                
                <div className="text-xs text-foreground-muted">
                  {risk.timeframe}
                </div>
                
                {risk.trend === 'up' && (
                  <div className="mt-2 flex items-center gap-1 text-xs text-warning">
                    <AlertTriangle className="w-3 h-3" />
                    <span>주의 필요</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Insights */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-foreground mb-3">AI 인사이트</h4>
        <div className="space-y-2">
          <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
            <Target className="w-4 h-4 text-blue-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-foreground">
                <span className="font-medium">트렌드 분석:</span> 자동 승인률이 지속적으로 증가하는 추세입니다. 
                향후 3개월 내 80% 달성 예상됩니다.
              </p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-950/20 rounded-lg">
            <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm text-foreground">
                <span className="font-medium">주의사항:</span> 시스템 부하가 증가할 것으로 예측됩니다. 
                인프라 확장을 고려해보세요.
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-foreground-muted">
            마지막 AI 분석: 5분 전
          </span>
          <Button variant="outline" size="sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            전체 보고서
          </Button>
        </div>
      </div>
    </ResponsiveCard>
  );
}