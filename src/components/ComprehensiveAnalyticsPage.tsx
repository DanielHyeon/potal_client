import { useState, useEffect, useCallback } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { FilterBar } from './FilterBar';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ScatterChart, Scatter, ComposedChart } from 'recharts';
import { 
  TrendingUp, Download, RefreshCw, AlertCircle, Camera, FileText, Share2, Monitor, Clock, Users, Shield, Zap,
  Brain, Target, Activity, Cpu, Database, Network, HardDrive, Globe, Calendar, Filter,
  BarChart3, PieChart as PieChartIcon, LineChart as LineChartIcon, Activity as ActivityIcon,
  Settings, Search, ArrowUp, ArrowDown, AlertTriangle, CheckCircle, X, Play, Pause
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// 통합된 분석 데이터
const modelPerformanceMetrics = {
  precision: { current: 94.6, target: 95.0, trend: 'up', change: '+0.3%' },
  recall: { current: 89.2, target: 90.0, trend: 'up', change: '+1.2%' },
  f1Score: { current: 91.8, target: 92.5, trend: 'up', change: '+0.8%' },
  aucRoc: { current: 96.7, target: 96.0, trend: 'up', change: '+0.4%' }
};

const fraudDetectionTrends = [
  { month: '7월', detected: 342, prevented: 324, savings: 15.2, falsePositive: 18, accuracy: 94.7 },
  { month: '8월', detected: 289, prevented: 271, savings: 12.8, falsePositive: 12, accuracy: 95.8 },
  { month: '9월', detected: 456, prevented: 438, savings: 19.7, falsePositive: 25, accuracy: 94.5 },
  { month: '10월', detected: 398, prevented: 385, savings: 17.3, falsePositive: 15, accuracy: 96.2 },
  { month: '11월', detected: 523, prevented: 501, savings: 23.1, falsePositive: 22, accuracy: 95.8 },
  { month: '12월', detected: 467, prevented: 449, savings: 20.4, falsePositive: 18, accuracy: 96.1 }
];

const customerSatisfactionNPS = {
  overall: 8.4,
  categories: [
    { name: '처리 속도', score: 8.7, change: '+0.3', trend: 'up' },
    { name: '정확성', score: 9.1, change: '+0.2', trend: 'up' },
    { name: '고객 대응', score: 8.3, change: '-0.1', trend: 'down' },
    { name: '전반적 만족', score: 8.6, change: '+0.4', trend: 'up' },
    { name: '시스템 사용성', score: 8.2, change: '+0.1', trend: 'up' },
    { name: '문제 해결', score: 8.8, change: '+0.2', trend: 'up' }
  ]
};

const apiLatencyDistribution = [
  { range: '< 50ms', count: 28945, percentage: 41.7, sla: true },
  { range: '50-100ms', count: 16287, percentage: 23.5, sla: true },
  { range: '100-200ms', count: 12456, percentage: 17.9, sla: true },
  { range: '200-500ms', count: 8234, percentage: 11.9, sla: true },
  { range: '500ms-1s', count: 2341, percentage: 3.4, sla: false },
  { range: '> 1s', count: 1037, percentage: 1.5, sla: false }
];

const systemHealthMetrics = [
  { 
    title: '시스템 가동률',
    value: '99.97%',
    change: '+0.02%',
    trend: 'up',
    target: '99.9%',
    description: '24/7 시스템 안정성',
    icon: Monitor
  },
  {
    title: '총 처리량',
    value: '2,847,293',
    change: '+12.5%',
    trend: 'up',
    target: '2,500,000',
    description: '이번 달 처리 건수',
    icon: Activity
  },
  {
    title: '오류율',
    value: '0.23%',
    change: '-0.1%',
    trend: 'down',
    target: '< 0.5%',
    description: '시스템 오류 발생률',
    icon: AlertTriangle
  },
  {
    title: 'SLA 준수율',
    value: '99.2%',
    change: '+0.5%',
    trend: 'up',
    target: '99.0%',
    description: '서비스 수준 협약',
    icon: Shield
  },
  {
    title: 'CPU 사용률',
    value: '67.3%',
    change: '+2.1%',
    trend: 'up',
    target: '< 80%',
    description: '평균 CPU 사용률',
    icon: Cpu
  },
  {
    title: '메모리 사용률',
    value: '72.8%',
    change: '-1.2%',
    trend: 'down',
    target: '< 85%',
    description: '평균 메모리 사용률',
    icon: Database
  }
];

const realTimeMetrics = [
  { time: '00:00', throughput: 1240, errors: 2, latency: 85, cpuUsage: 45 },
  { time: '04:00', throughput: 890, errors: 1, latency: 92, cpuUsage: 38 },
  { time: '08:00', throughput: 3250, errors: 8, latency: 110, cpuUsage: 72 },
  { time: '12:00', throughput: 4180, errors: 12, latency: 125, cpuUsage: 78 },
  { time: '16:00', throughput: 3890, errors: 6, latency: 98, cpuUsage: 65 },
  { time: '20:00', throughput: 2650, errors: 4, latency: 88, cpuUsage: 58 }
];

const automationStats = [
  { category: '자동차보험', total: 1247, automated: 892, manual: 355, accuracy: 95.2, timesSaved: 156.8 },
  { category: '화재보험', total: 642, automated: 421, manual: 221, accuracy: 92.8, timesSaved: 89.3 },
  { category: '상해보험', total: 891, automated: 678, manual: 213, accuracy: 94.1, timesSaved: 124.7 },
  { category: '도난보험', total: 384, automated: 245, manual: 139, accuracy: 89.6, timesSaved: 67.2 },
  { category: '기타', total: 256, automated: 187, manual: 69, accuracy: 93.4, timesSaved: 45.1 }
];

const predictiveInsights = [
  {
    id: 1,
    type: 'performance',
    title: '모델 성능 향상 예측',
    description: '현재 추세로 볼 때 다음 주까지 Precision이 95.2%에 도달할 것으로 예상됩니다.',
    confidence: 87,
    impact: 'high',
    eta: '7일',
    recommendation: '추가 학습 데이터 확보를 통해 목표 달성을 가속화할 수 있습니다.'
  },
  {
    id: 2,
    type: 'fraud',
    title: '사기 패턴 변화 감지',
    description: '새로운 사기 패턴이 감지되었습니다. 기존 모델의 탐지율이 3% 감소할 수 있습니다.',
    confidence: 94,
    impact: 'medium',
    eta: '즉시',
    recommendation: '모델 재학습 및 룰베이스 강화가 필요합니다.'
  },
  {
    id: 3,
    type: 'capacity',
    title: '시스템 용량 예측',
    description: '현재 증가 추세로 볼 때 6개월 후 시스템 용량 한계에 도달할 예정입니다.',
    confidence: 76,
    impact: 'high',
    eta: '180일',
    recommendation: '인프라 확장 계획을 수립해야 합니다.'
  }
];

export function ComprehensiveAnalyticsPage() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [timeRange, setTimeRange] = useState('7d');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMetric, setSelectedMetric] = useState('all');
  
  // 필터 상태
  const [dateRange, setDateRange] = useState({ start: null, end: null });
  const [selectedRegions, setSelectedRegions] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);

  // 필터 옵션 데이터
  const regionOptions = [
    { id: 'seoul', label: '서울', value: 'seoul', count: 1247 },
    { id: 'busan', label: '부산', value: 'busan', count: 642 },
    { id: 'daegu', label: '대구', value: 'daegu', count: 891 },
    { id: 'incheon', label: '인천', value: 'incheon', count: 384 },
    { id: 'gwangju', label: '광주', value: 'gwangju', count: 256 }
  ];

  const productOptions = [
    { id: 'auto', label: '자동차보험', value: 'auto', count: 1892 },
    { id: 'fire', label: '화재보험', value: 'fire', count: 642 },
    { id: 'health', label: '상해보험', value: 'health', count: 891 },
    { id: 'theft', label: '도난보험', value: 'theft', count: 384 },
    { id: 'other', label: '기타보험', value: 'other', count: 256 }
  ];

  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const handleExport = (format: 'pdf' | 'csv' | 'snapshot') => {
    toast.success(`${format.toUpperCase()} 파일이 다운로드되었습니다.`);
  };

  // 필터 핸들러
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleDateRangeChange = useCallback((range) => {
    setDateRange(range);
  }, []);

  const handleRegionChange = useCallback((regions) => {
    setSelectedRegions(regions);
  }, []);

  const handleProductChange = useCallback((products) => {
    setSelectedProducts(products);
  }, []);

  const handleFilterExport = useCallback(() => {
    handleExport('csv');
  }, []);

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'performance':
        return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'fraud':
        return <Shield className="w-4 h-4 text-red-600" />;
      case 'capacity':
        return <Database className="w-4 h-4 text-orange-600" />;
      default:
        return <Brain className="w-4 h-4 text-blue-600" />;
    }
  };

  const getInsightBadgeColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'medium':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'low':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Enhanced Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            통합 통계 분석 대시보드
          </h1>
          <p className="text-muted-foreground mb-2">
            AI 모델 성능, 시스템 메트릭, 예측 분석의 종합적 인사이트
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
              <span>{autoRefresh ? '실시간 업데이트' : '수동 모드'}</span>
            </div>
            <span>마지막 업데이트: {lastUpdate.toLocaleTimeString()}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1h">1시간</SelectItem>
                <SelectItem value="24h">24시간</SelectItem>
                <SelectItem value="7d">7일</SelectItem>
                <SelectItem value="30d">30일</SelectItem>
                <SelectItem value="90d">90일</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setAutoRefresh(!autoRefresh)}
            >
              {autoRefresh ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
              {autoRefresh ? '일시정지' : '시작'}
            </Button>
          </div>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => handleExport('snapshot')}>
              <Camera className="w-4 h-4 mr-2" />
              스냅샷
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
              <FileText className="w-4 h-4 mr-2" />
              PDF
            </Button>
            <Button variant="outline" size="sm" onClick={() => handleExport('csv')}>
              <Download className="w-4 h-4 mr-2" />
              CSV
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="w-4 h-4 mr-2" />
              공유
            </Button>
            <Button className="bg-primary hover:bg-primary-hover text-primary-foreground">
              <RefreshCw className="w-4 h-4 mr-2" />
              새로고침
            </Button>
          </div>
        </div>
      </div>

      {/* 필터 바 */}
      <FilterBar
        onSearch={handleSearch}
        onDateRangeChange={handleDateRangeChange}
        onRegionChange={handleRegionChange}
        onProductChange={handleProductChange}
        onExport={handleFilterExport}
        searchPlaceholder="메트릭, 차트, 인사이트 검색..."
        regions={regionOptions}
        products={productOptions}
        showExport={true}
      />

      {/* System Health Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {systemHealthMetrics.map((metric, index) => {
          const Icon = metric.icon;
          const isOnTarget = parseFloat(metric.value.replace(/[^\d.]/g, '')) >= parseFloat(metric.target.replace(/[^\d.]/g, ''));
          
          return (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <Icon className="w-5 h-5 text-primary" />
                  <div className={`flex items-center gap-1 text-xs ${
                    metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {metric.trend === 'up' ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                    <span>{metric.change}</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">{metric.title}</p>
                  <p className="text-lg font-bold text-foreground">{metric.value}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">목표: {metric.target}</p>
                    {isOnTarget ? (
                      <CheckCircle className="w-3 h-3 text-green-500" />
                    ) : (
                      <AlertTriangle className="w-3 h-3 text-orange-500" />
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
          <TabsTrigger value="overview">전체 현황</TabsTrigger>
          <TabsTrigger value="models">모델 성능</TabsTrigger>
          <TabsTrigger value="fraud">사기 탐지</TabsTrigger>
          <TabsTrigger value="satisfaction">고객 만족도</TabsTrigger>
          <TabsTrigger value="predictions">예측 분석</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Real-time System Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  실시간 시스템 성능
                </CardTitle>
                <p className="text-sm text-muted-foreground">24시간 시스템 모니터링 현황</p>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={realTimeMetrics}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                      <XAxis 
                        dataKey="time"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'rgb(255, 255, 255)',
                          border: '1px solid rgb(226, 232, 240)',
                          borderRadius: '8px',
                          fontSize: '12px'
                        }}
                      />
                      <Bar dataKey="throughput" fill="rgb(59, 130, 246)" fillOpacity={0.6} />
                      <Line type="monotone" dataKey="latency" stroke="rgb(239, 68, 68)" strokeWidth={2} />
                      <Line type="monotone" dataKey="cpuUsage" stroke="rgb(34, 197, 94)" strokeWidth={2} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span>처리량</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>응답시간</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span>CPU 사용률</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* API Latency Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  API 응답시간 분포
                </CardTitle>
                <p className="text-sm text-muted-foreground">레이턴시 분석 및 SLA 준수율</p>
              </CardHeader>
              <CardContent>
                <div className="h-48 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={apiLatencyDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="percentage"
                      >
                        {apiLatencyDistribution.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={entry.sla ? `hsl(${120 - index * 20}, 70%, 50%)` : `hsl(${index * 30}, 70%, 60%)`}
                          />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: any) => [`${value}%`, '비율']}
                        labelFormatter={(label) => `응답시간: ${label}`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="space-y-2">
                  {apiLatencyDistribution.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: item.sla ? `hsl(${120 - index * 20}, 70%, 50%)` : `hsl(${index * 30}, 70%, 60%)` }}
                        />
                        <span>{item.range}</span>
                        {item.sla ? (
                          <CheckCircle className="w-3 h-3 text-green-500" />
                        ) : (
                          <X className="w-3 h-3 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-muted-foreground">{item.count.toLocaleString()}</span>
                        <span className="font-medium">{item.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-green-700 dark:text-green-300">
                      SLA 준수율 (1초 이내)
                    </span>
                    <span className="text-lg font-bold text-green-600">99.2%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="models" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Model Performance Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  AI 모델 성능 지표
                </CardTitle>
                <p className="text-sm text-muted-foreground">핵심 성능 메트릭 및 목표 달성도</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {Object.entries(modelPerformanceMetrics).map(([key, metric]) => (
                    <div key={key} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold">{metric.current}%</span>
                          <Badge className={
                            metric.trend === 'up' 
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                          }>
                            {metric.change}
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <Progress value={(metric.current / metric.target) * 100} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>목표: {metric.target}%</span>
                          <span>{metric.current >= metric.target ? '✓ 달성' : '개선 필요'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Automation Statistics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  자동화 통계
                </CardTitle>
                <p className="text-sm text-muted-foreground">카테고리별 자동화 현황</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {automationStats.map((stat, index) => (
                    <div key={index} className="p-3 rounded-lg border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{stat.category}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {((stat.automated / stat.total) * 100).toFixed(1)}%
                          </span>
                          <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                            {stat.accuracy}%
                          </Badge>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">총 {stat.total}</span>
                        </div>
                        <div>
                          <span className="text-green-600">자동 {stat.automated}</span>
                        </div>
                        <div>
                          <span className="text-orange-600">수동 {stat.manual}</span>
                        </div>
                      </div>
                      <div className="mt-2">
                        <Progress value={(stat.automated / stat.total) * 100} className="h-1" />
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        절약 시간: {stat.timesSaved}시간
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="fraud" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                사기 탐지 현황 및 추세
              </CardTitle>
              <p className="text-sm text-muted-foreground">월별 사기 탐지율 및 절감 효과</p>
            </CardHeader>
            <CardContent>
              <div className="h-64 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={fraudDetectionTrends}>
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
                    />
                    <Tooltip />
                    <Bar dataKey="detected" fill="rgb(239, 68, 68)" fillOpacity={0.6} name="탐지 건수" />
                    <Bar dataKey="prevented" fill="rgb(34, 197, 94)" fillOpacity={0.6} name="차단 건수" />
                    <Line type="monotone" dataKey="accuracy" stroke="rgb(59, 130, 246)" strokeWidth={2} name="정확도 %" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <span className="text-sm font-medium text-red-700 dark:text-red-300">총 탐지</span>
                  </div>
                  <p className="text-2xl font-bold text-red-600">2,475건</p>
                  <p className="text-xs text-red-600">지난 6개월</p>
                </div>
                
                <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-700 dark:text-green-300">손실 방지</span>
                  </div>
                  <p className="text-2xl font-bold text-green-600">₩108.5M</p>
                  <p className="text-xs text-green-600">추정 절약액</p>
                </div>
                
                <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">평균 정확도</span>
                  </div>
                  <p className="text-2xl font-bold text-blue-600">95.5%</p>
                  <p className="text-xs text-blue-600">오탐률 1.8%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="satisfaction" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                NPS 고객 만족도 분석
              </CardTitle>
              <p className="text-sm text-muted-foreground">카테고리별 만족도 점수 (10점 만점)</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {customerSatisfactionNPS.categories.map((category, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">{category.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-bold">{category.score}</span>
                          <Badge className={
                            category.trend === 'up'
                              ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                              : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                          }>
                            {category.change}
                          </Badge>
                        </div>
                      </div>
                      <Progress value={category.score * 10} className="h-2" />
                    </div>
                  ))}
                </div>
                
                <div className="flex flex-col items-center justify-center">
                  <div className="text-center mb-4">
                    <div className="text-6xl font-bold text-primary mb-2">
                      {customerSatisfactionNPS.overall}
                    </div>
                    <div className="text-lg text-muted-foreground">종합 NPS 점수</div>
                    <div className="text-sm text-green-600">우수 수준</div>
                  </div>
                  
                  <div className="w-full max-w-xs">
                    <div className="h-32">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={[
                              { name: '만족', value: customerSatisfactionNPS.overall },
                              { name: '여유', value: 10 - customerSatisfactionNPS.overall }
                            ]}
                            cx="50%"
                            cy="50%"
                            innerRadius={40}
                            outerRadius={60}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                          >
                            <Cell fill="rgb(34, 197, 94)" />
                            <Cell fill="rgb(226, 232, 240)" />
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                AI 예측 분석 인사이트
              </CardTitle>
              <p className="text-sm text-muted-foreground">머신러닝 기반 예측 및 권장사항</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {predictiveInsights.map((insight) => (
                  <div key={insight.id} className="p-4 border rounded-lg">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-1">
                        {getInsightIcon(insight.type)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{insight.title}</h4>
                          <div className="flex items-center gap-2">
                            <Badge className={getInsightBadgeColor(insight.impact)}>
                              {insight.impact === 'high' ? '높음' : insight.impact === 'medium' ? '보통' : '낮음'}
                            </Badge>
                            <span className="text-xs text-muted-foreground">{insight.eta}</span>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-muted-foreground">신뢰도</span>
                          <span className="text-sm font-medium">{insight.confidence}%</span>
                        </div>
                        <Progress value={insight.confidence} className="h-1 mb-3" />
                        <div className="p-2 bg-blue-50 dark:bg-blue-950/20 rounded text-xs text-blue-700 dark:text-blue-300">
                          <strong>권장사항:</strong> {insight.recommendation}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}