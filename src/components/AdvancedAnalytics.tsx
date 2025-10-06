import { useState, useEffect } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ScatterChart, Scatter } from 'recharts';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar, TrendingUp, PieChart as PieChartIcon, BarChart3, Activity, Target, Zap, AlertTriangle } from 'lucide-react';

interface AnalyticsData {
  period: string;
  claims: number;
  approved: number;
  rejected: number;
  fraud: number;
  avgProcessingTime: number;
  customerSatisfaction: number;
  costSavings: number;
}

interface PredictiveModel {
  name: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
  auc: number;
}

export function AdvancedAnalytics() {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('approval_rate');
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 시뮬레이션 데이터 생성
  const generateAnalyticsData = (days: number) => {
    const data: AnalyticsData[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const claims = Math.floor(Math.random() * 500) + 100;
      const approvalRate = 0.6 + Math.random() * 0.3;
      const approved = Math.floor(claims * approvalRate);
      const rejected = claims - approved;
      const fraud = Math.floor(claims * (0.005 + Math.random() * 0.015));

      data.push({
        period: date.toLocaleDateString('ko-KR', { month: '2-digit', day: '2-digit' }),
        claims,
        approved,
        rejected,
        fraud,
        avgProcessingTime: 10 + Math.random() * 20,
        customerSatisfaction: 7 + Math.random() * 2,
        costSavings: Math.floor(Math.random() * 1000000) + 500000
      });
    }
    return data;
  };

  // 차트용 데이터 변환
  const chartData = analyticsData.map(item => ({
    ...item,
    approvalRate: parseFloat(((item.approved / item.claims) * 100).toFixed(1))
  }));

  const fraudTypeData = [
    { name: '서류 위조', value: 35, color: '#ef4444' },
    { name: '금액 과대청구', value: 28, color: '#f97316' },
    { name: '허위 사고', value: 20, color: '#eab308' },
    { name: '중복 청구', value: 12, color: '#22c55e' },
    { name: '기타', value: 5, color: '#6366f1' }
  ];

  const riskAnalysisData = [
    { subject: '고객 이력', A: 85, B: 92, fullMark: 100 },
    { subject: '청구 패턴', A: 78, B: 85, fullMark: 100 },
    { subject: '서류 완정성', A: 92, B: 88, fullMark: 100 },
    { subject: '사고 타당성', A: 88, B: 90, fullMark: 100 },
    { subject: '금액 적정성', A: 75, B: 82, fullMark: 100 },
    { subject: '처리 긴급도', A: 82, B: 78, fullMark: 100 }
  ];

  const modelPerformance: PredictiveModel[] = [
    { name: 'XGBoost 모델', accuracy: 94.2, precision: 92.8, recall: 95.1, f1Score: 93.9, auc: 0.968 },
    { name: '딥러닝 모델', accuracy: 96.1, precision: 94.5, recall: 97.2, f1Score: 95.8, auc: 0.981 },
    { name: '앙상블 모델', accuracy: 97.3, precision: 96.1, recall: 98.2, f1Score: 97.1, auc: 0.989 },
    { name: 'Random Forest', accuracy: 91.7, precision: 89.3, recall: 93.8, f1Score: 91.5, auc: 0.952 }
  ];

  const correlationData = Array.from({ length: 50 }, (_, i) => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    z: Math.random() * 50 + 10
  }));

  useEffect(() => {
    setIsLoading(true);
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90;
    
    setTimeout(() => {
      setAnalyticsData(generateAnalyticsData(days));
      setIsLoading(false);
    }, 1000);
  }, [timeRange]);

  const calculateMetrics = () => {
    if (!analyticsData.length) return { total: 0, average: 0, trend: 0 };
    
    const total = analyticsData.reduce((sum, item) => {
      switch (selectedMetric) {
        case 'approval_rate': return sum + (item.approved / item.claims * 100);
        case 'fraud_rate': return sum + (item.fraud / item.claims * 100);
        case 'processing_time': return sum + item.avgProcessingTime;
        case 'satisfaction': return sum + item.customerSatisfaction;
        default: return sum;
      }
    }, 0);
    
    const average = total / analyticsData.length;
    const recent = analyticsData.slice(-3).reduce((sum, item) => {
      switch (selectedMetric) {
        case 'approval_rate': return sum + (item.approved / item.claims * 100);
        case 'fraud_rate': return sum + (item.fraud / item.claims * 100);
        case 'processing_time': return sum + item.avgProcessingTime;
        case 'satisfaction': return sum + item.customerSatisfaction;
        default: return sum;
      }
    }, 0) / 3;
    
    const trend = ((recent - average) / average) * 100;
    
    return { total, average, trend };
  };

  const metrics = calculateMetrics();

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* 제어 패널 */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            고급 분석 대시보드
          </h2>
          <div className="flex items-center gap-4">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">최근 7일</SelectItem>
                <SelectItem value="30d">최근 30일</SelectItem>
                <SelectItem value="90d">최근 90일</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={selectedMetric} onValueChange={setSelectedMetric}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="approval_rate">승인률</SelectItem>
                <SelectItem value="fraud_rate">사기 탐지율</SelectItem>
                <SelectItem value="processing_time">처리 시간</SelectItem>
                <SelectItem value="satisfaction">고객 만족도</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* 핵심 메트릭 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-muted-foreground">평균값</span>
            </div>
            <span className="text-2xl font-semibold text-foreground">
              {selectedMetric === 'processing_time' ? `${metrics.average.toFixed(1)}분` : 
               selectedMetric === 'satisfaction' ? `${metrics.average.toFixed(1)}점` :
               `${metrics.average.toFixed(1)}%`}
            </span>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-muted-foreground">추세</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-2xl font-semibold ${metrics.trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {metrics.trend >= 0 ? '+' : ''}{metrics.trend.toFixed(1)}%
              </span>
              <Badge variant={metrics.trend >= 0 ? 'default' : 'destructive'}>
                {metrics.trend >= 0 ? '상승' : '하락'}
              </Badge>
            </div>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Activity className="w-4 h-4 text-purple-500" />
              <span className="text-sm text-muted-foreground">변동성</span>
            </div>
            <span className="text-2xl font-semibold text-foreground">
              {(Math.random() * 10).toFixed(1)}%
            </span>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">트렌드 분석</TabsTrigger>
          <TabsTrigger value="fraud">사기 분석</TabsTrigger>
          <TabsTrigger value="models">모델 성능</TabsTrigger>
          <TabsTrigger value="correlations">상관관계</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 승인률 트렌드 */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">승인률 트렌드</h3>
              {isLoading ? (
                <div className="h-64 flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="period" stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'var(--card)', 
                        border: '1px solid var(--border)',
                        borderRadius: '6px'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="approvalRate"
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                      name="승인률 (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </Card>

            {/* 처리량 분석 */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">일일 처리량</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="period" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'var(--card)', 
                      border: '1px solid var(--border)',
                      borderRadius: '6px'
                    }} 
                  />
                  <Bar dataKey="approved" fill="#22c55e" name="승인" />
                  <Bar dataKey="rejected" fill="#ef4444" name="거부" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="fraud" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 사기 유형 분포 */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">사기 유형 분포</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={fraudTypeData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {fraudTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            {/* 위험 요소 분석 */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4 text-foreground">위험 요소 분석</h3>
              <ResponsiveContainer width="100%" height={250}>
                <RadarChart data={riskAnalysisData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }} />
                  <PolarRadiusAxis 
                    angle={90} 
                    domain={[0, 100]}
                    tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
                  />
                  <Radar 
                    name="현재" 
                    dataKey="A" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Radar 
                    name="목표" 
                    dataKey="B" 
                    stroke="#22c55e" 
                    fill="#22c55e" 
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="models" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">모델 성능 비교</h3>
            <div className="space-y-4">
              {modelPerformance.map((model, index) => (
                <div key={index} className="p-4 bg-muted/30 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-foreground">{model.name}</h4>
                    <Badge variant={model.accuracy > 95 ? 'default' : 'secondary'}>
                      {model.accuracy > 95 ? '우수' : '양호'}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">정확도</p>
                      <div className="flex items-center gap-2">
                        <Progress value={model.accuracy} className="flex-1" />
                        <span className="text-sm font-medium">{model.accuracy}%</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">정밀도</p>
                      <div className="flex items-center gap-2">
                        <Progress value={model.precision} className="flex-1" />
                        <span className="text-sm font-medium">{model.precision}%</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">재현율</p>
                      <div className="flex items-center gap-2">
                        <Progress value={model.recall} className="flex-1" />
                        <span className="text-sm font-medium">{model.recall}%</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">F1 Score</p>
                      <div className="flex items-center gap-2">
                        <Progress value={model.f1Score} className="flex-1" />
                        <span className="text-sm font-medium">{model.f1Score}%</span>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">AUC</p>
                      <div className="flex items-center gap-2">
                        <Progress value={model.auc * 100} className="flex-1" />
                        <span className="text-sm font-medium">{model.auc}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="correlations" className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">변수 간 상관관계</h3>
            <ResponsiveContainer width="100%" height={400}>
              <ScatterChart data={correlationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis 
                  dataKey="x" 
                  name="청구금액" 
                  stroke="var(--muted-foreground)"
                />
                <YAxis 
                  dataKey="y" 
                  name="처리시간" 
                  stroke="var(--muted-foreground)"
                />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  contentStyle={{ 
                    backgroundColor: 'var(--card)', 
                    border: '1px solid var(--border)',
                    borderRadius: '6px'
                  }}
                />
                <Scatter name="데이터 포인트" dataKey="z" fill="#3b82f6" />
              </ScatterChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}