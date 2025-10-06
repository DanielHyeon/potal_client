import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Download, RefreshCw, AlertCircle, Camera, FileText, Share2, Monitor, Clock, Users, Shield, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';

const modelPerformance = [
  { metric: 'Precision', value: 94.6, target: 95.0, color: '#3b82f6' },
  { metric: 'Recall', value: 89.2, target: 90.0, color: '#10b981' },
  { metric: 'F1-Score', value: 91.8, target: 92.5, color: '#8b5cf6' },
  { metric: 'AUC-ROC', value: 96.7, target: 96.0, color: '#f59e0b' }
];

const fraudDetectionTrend = [
  { month: '1월', detected: 342, prevented: 324, savings: 15.2 },
  { month: '2월', detected: 289, prevented: 271, savings: 12.8 },
  { month: '3월', detected: 456, prevented: 438, savings: 19.7 },
  { month: '4월', detected: 398, prevented: 385, savings: 17.3 },
  { month: '5월', detected: 523, prevented: 501, savings: 23.1 },
  { month: '6월', detected: 467, prevented: 449, savings: 20.4 }
];

const satisfactionData = [
  { category: '처리 속도', score: 8.7, change: 0.3 },
  { category: '정확성', score: 9.1, change: 0.2 },
  { category: '고객 대응', score: 8.3, change: -0.1 },
  { category: '전반적 만족', score: 8.6, change: 0.4 }
];

const responseTimeData = [
  { range: '< 100ms', count: 45231, percentage: 65.2, color: '#10b981' },
  { range: '100-500ms', count: 18456, percentage: 26.6, color: '#3b82f6' },
  { range: '500ms-1s', count: 4321, percentage: 6.2, color: '#f59e0b' },
  { range: '> 1s', count: 1392, percentage: 2.0, color: '#ef4444' }
];

const systemMetrics = [
  { 
    title: '총 처리량',
    value: '2,847,293',
    change: '+12.5%',
    trend: 'up',
    description: '이번 달 총 케이스 처리 건수'
  },
  {
    title: '오류율',
    value: '0.23%',
    change: '-0.1%',
    trend: 'down',
    description: '시스템 오류 발생률'
  },
  {
    title: '가동률',
    value: '99.97%',
    change: '+0.02%',
    trend: 'up',
    description: '시스템 가동 시간'
  },
  {
    title: 'SLA 준수율',
    value: '99.2%',
    change: '+0.5%',
    trend: 'up',
    description: '서비스 수준 협약 준수율'
  }
];

const realTimeData = [
  { time: '00:00', requests: 1240, errors: 2, latency: 85 },
  { time: '04:00', requests: 890, errors: 1, latency: 92 },
  { time: '08:00', requests: 3250, errors: 8, latency: 110 },
  { time: '12:00', requests: 4180, errors: 12, latency: 125 },
  { time: '16:00', requests: 3890, errors: 6, latency: 98 },
  { time: '20:00', requests: 2650, errors: 4, latency: 88 }
];

const processedCasesToday = [
  { hour: '09:00', auto: 42, manual: 8, pending: 15 },
  { hour: '10:00', auto: 38, manual: 12, pending: 18 },
  { hour: '11:00', auto: 45, manual: 9, pending: 12 },
  { hour: '12:00', auto: 52, manual: 15, pending: 20 },
  { hour: '13:00', auto: 48, manual: 11, pending: 16 },
  { hour: '14:00', auto: 55, manual: 8, pending: 14 },
  { hour: '15:00', auto: 60, manual: 13, pending: 22 },
  { hour: '16:00', auto: 47, manual: 10, pending: 18 }
];

const performanceRadarData = [
  { metric: '정확도', current: 94.6, target: 95.0 },
  { metric: '처리속도', current: 91.8, target: 90.0 },
  { metric: '고객만족', current: 88.4, target: 85.0 },
  { metric: '비용효율', current: 92.3, target: 88.0 },
  { metric: '위험탐지', current: 89.7, target: 87.0 },
  { metric: '정책준수', current: 96.1, target: 95.0 }
];

const departmentStats = [
  { dept: '자동차보험', cases: 1247, auto: 892, manual: 355, accuracy: 95.2 },
  { dept: '화재보험', cases: 642, auto: 421, manual: 221, accuracy: 92.8 },
  { dept: '상해보험', cases: 891, auto: 678, manual: 213, accuracy: 94.1 },
  { dept: '도난보험', cases: 384, auto: 245, manual: 139, accuracy: 89.6 },
  { dept: '기타', cases: 256, auto: 187, manual: 69, accuracy: 93.4 }
];

export function StatsPage() {
  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background text-foreground">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">통계 분석 대시보드</h1>
          <p className="text-muted-foreground">실시간 모델 성능 및 운영 통계 분석</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-muted-foreground">실시간 업데이트</span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" className="border-border text-foreground">
            <Camera className="w-4 h-4 mr-2" />
            스냅샷
          </Button>
          <Button variant="outline" className="border-border text-foreground">
            <FileText className="w-4 h-4 mr-2" />
            PDF 리포트
          </Button>
          <Button variant="outline" className="border-border text-foreground">
            <Download className="w-4 h-4 mr-2" />
            CSV 다운로드
          </Button>
          <Button variant="outline" className="border-border text-foreground">
            <Share2 className="w-4 h-4 mr-2" />
            공유
          </Button>
          <Button className="bg-primary hover:bg-primary-hover text-primary-foreground">
            <RefreshCw className="w-4 h-4 mr-2" />
            새로고침
          </Button>
        </div>
      </div>

      {/* System Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {systemMetrics.map((metric, index) => {
          const icons = [Monitor, AlertCircle, Shield, Zap];
          const Icon = icons[index % icons.length];
          const colorClasses = [
            'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20',
            'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20',
            'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20',
            'border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-950/20'
          ];
          
          return (
            <Card key={index} className={`${colorClasses[index]} border-2 hover:shadow-lg transition-all duration-300`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                  <div className={`flex items-center text-sm ${
                    metric.trend === 'up' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    <TrendingUp className={`w-4 h-4 mr-1 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                    <span className="font-medium">{metric.change}</span>
                  </div>
                </div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">{metric.title}</h3>
                <div className="text-3xl font-bold text-foreground mb-2">{metric.value}</div>
                <p className="text-xs text-muted-foreground">{metric.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Analytics Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">전체 현황</TabsTrigger>
          <TabsTrigger value="performance">성능 분석</TabsTrigger>
          <TabsTrigger value="realtime">실시간 모니터링</TabsTrigger>
          <TabsTrigger value="departments">부서별 통계</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Model Performance */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  모델 성능 지표
                </CardTitle>
                <p className="text-muted-foreground text-sm">주요 성능 메트릭 및 목표 대비 현황</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {modelPerformance.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-foreground font-medium">{item.metric}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-foreground font-semibold">{item.value}%</span>
                          <span className="text-muted-foreground">/ {item.target}%</span>
                          {item.value >= item.target && (
                            <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                              목표달성
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3">
                        <div 
                          className="h-3 rounded-full transition-all duration-500 relative overflow-hidden"
                          style={{ 
                            width: `${Math.min((item.value / item.target) * 100, 100)}%`,
                            backgroundColor: item.color
                          }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/20"></div>
                        </div>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>현재: {item.value}%</span>
                        <span className={item.value >= item.target ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}>
                          {item.value >= item.target ? '✓ 목표 달성' : '! 개선 필요'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Response Time Distribution */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  응답시간 분포
                </CardTitle>
                <p className="text-muted-foreground text-sm">API 응답시간별 요청 분포 현황</p>
              </CardHeader>
              <CardContent>
                <div className="h-48 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={responseTimeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="percentage"
                      >
                        {responseTimeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="space-y-3">
                  {responseTimeData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: item.color }}
                        ></div>
                        <span className="text-foreground font-medium">{item.range}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-muted-foreground">{item.count.toLocaleString()}</span>
                        <span className="text-foreground font-semibold min-w-[3rem] text-right">{item.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Shield className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">SLA 준수율</span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    99.2% (목표: 99.0%) - 1초 이내 응답률 91.8%
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Performance Radar Chart */}
            <Card>
              <CardHeader>
                <CardTitle>종합 성능 분석</CardTitle>
                <p className="text-muted-foreground text-sm">다차원 성능 지표 레이더 차트</p>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={performanceRadarData}>
                      <PolarGrid />
                      <PolarAngleAxis 
                        dataKey="metric" 
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <PolarRadiusAxis 
                        angle={90} 
                        domain={[0, 100]}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }}
                      />
                      <Radar
                        name="현재 성능"
                        dataKey="current"
                        stroke="#3b82f6"
                        fill="#3b82f6"
                        fillOpacity={0.2}
                        strokeWidth={2}
                      />
                      <Radar
                        name="목표"
                        dataKey="target"
                        stroke="#10b981"
                        fill="transparent"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-sm text-muted-foreground">현재 성능</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border-2 border-green-500 rounded"></div>
                    <span className="text-sm text-muted-foreground">목표</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Satisfaction */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  NPS 만족도 점수
                </CardTitle>
                <p className="text-muted-foreground text-sm">카테고리별 고객 만족도 평가 (10점 만점)</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {satisfactionData.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-foreground font-medium">{item.category}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-foreground text-lg font-semibold">{item.score}</span>
                          <Badge variant={item.change >= 0 ? "secondary" : "destructive"} className={
                            item.change >= 0 ? 
                            'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' : 
                            'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                          }>
                            {item.change >= 0 ? '+' : ''}{item.change}
                          </Badge>
                        </div>
                      </div>
                      <Progress value={item.score * 10} className="h-3" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>0</span>
                        <span className="font-medium">평균: {(satisfactionData.reduce((sum, d) => sum + d.score, 0) / satisfactionData.length).toFixed(1)}점</span>
                        <span>10</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-emerald-500" />
                    <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">종합 평가</span>
                  </div>
                  <p className="text-sm text-emerald-600 dark:text-emerald-400">
                    전체 만족도가 8.4점으로 양호한 수준을 유지하고 있습니다. 고객 대응 부분에서 개선이 필요합니다.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="realtime" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Real-time Processing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Monitor className="w-5 h-5" />
                  실시간 시스템 모니터링
                </CardTitle>
                <p className="text-muted-foreground text-sm">24시간 시스템 성능 추이</p>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={realTimeData}>
                      <defs>
                        <linearGradient id="colorRequests" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                        <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis 
                        dataKey="time" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="requests"
                        stroke="#3b82f6"
                        fillOpacity={1}
                        fill="url(#colorRequests)"
                        strokeWidth={2}
                      />
                      <Area
                        type="monotone"
                        dataKey="latency"
                        stroke="#f59e0b"
                        fillOpacity={1}
                        fill="url(#colorLatency)"
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-sm text-muted-foreground">요청 수</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded"></div>
                    <span className="text-sm text-muted-foreground">응답시간(ms)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Today's Processing */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  오늘의 케이스 처리 현황
                </CardTitle>
                <p className="text-muted-foreground text-sm">시간대별 자동/수동 처리 현황</p>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={processedCasesToday}>
                      <XAxis 
                        dataKey="hour" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                      />
                      <Bar 
                        dataKey="auto" 
                        stackId="a"
                        fill="#10b981" 
                        radius={[0, 0, 0, 0]}
                        name="자동 처리"
                      />
                      <Bar 
                        dataKey="manual" 
                        stackId="a"
                        fill="#3b82f6" 
                        radius={[0, 0, 0, 0]}
                        name="수동 처리"
                      />
                      <Bar 
                        dataKey="pending" 
                        stackId="a"
                        fill="#f59e0b" 
                        radius={[2, 2, 0, 0]}
                        name="대기 중"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-sm text-muted-foreground">자동</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-sm text-muted-foreground">수동</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-orange-500 rounded"></div>
                    <span className="text-sm text-muted-foreground">대기</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="departments" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                부서별 처리 현황
              </CardTitle>
              <p className="text-muted-foreground text-sm">보험 유형별 케이스 처리 통계</p>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-3 text-muted-foreground">부서</th>
                      <th className="text-center p-3 text-muted-foreground">총 케이스</th>
                      <th className="text-center p-3 text-muted-foreground">자동 처리</th>
                      <th className="text-center p-3 text-muted-foreground">수동 처리</th>
                      <th className="text-center p-3 text-muted-foreground">자동화율</th>
                      <th className="text-center p-3 text-muted-foreground">정확도</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departmentStats.map((dept, index) => {
                      const autoRate = ((dept.auto / dept.cases) * 100).toFixed(1);
                      return (
                        <tr key={index} className="border-b hover:bg-muted/50">
                          <td className="p-3 font-medium">{dept.dept}</td>
                          <td className="p-3 text-center">{dept.cases.toLocaleString()}</td>
                          <td className="p-3 text-center text-green-600 dark:text-green-400">{dept.auto.toLocaleString()}</td>
                          <td className="p-3 text-center text-blue-600 dark:text-blue-400">{dept.manual.toLocaleString()}</td>
                          <td className="p-3 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <span className="font-medium">{autoRate}%</span>
                              <Progress value={Number(autoRate)} className="w-16 h-2" />
                            </div>
                          </td>
                          <td className="p-3 text-center">
                            <Badge 
                              variant={dept.accuracy >= 94 ? "secondary" : dept.accuracy >= 90 ? "secondary" : "destructive"}
                              className={
                                dept.accuracy >= 94 ? 
                                'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                                dept.accuracy >= 90 ?
                                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' :
                                'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                              }
                            >
                              {dept.accuracy}%
                            </Badge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Fraud Detection and Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Fraud Detection Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              사기 탐지 현황
            </CardTitle>
            <p className="text-muted-foreground text-sm">월별 사기 탐지 및 예방 실적</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fraudDetectionTrend}>
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Bar 
                    dataKey="detected" 
                    fill="#ef4444" 
                    radius={[4, 4, 0, 0]}
                    name="탐지된 사기"
                  />
                  <Bar 
                    dataKey="prevented" 
                    fill="#10b981" 
                    radius={[4, 4, 0, 0]}
                    name="예방된 손실"
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-sm text-muted-foreground">탐지</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-sm text-muted-foreground">예방</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="text-center p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                <div className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {fraudDetectionTrend.reduce((sum, item) => sum + item.detected, 0)}
                </div>
                <div className="text-xs text-red-600 dark:text-red-400">총 탐지 건수</div>
              </div>
              <div className="text-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  ₩{fraudDetectionTrend.reduce((sum, item) => sum + item.savings, 0).toFixed(1)}억
                </div>
                <div className="text-xs text-green-600 dark:text-green-400">총 절약 금액</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Trend Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              월별 종합 성과 추이
            </CardTitle>
            <p className="text-muted-foreground text-sm">주요 KPI 지표의 월별 변화 추이</p>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fraudDetectionTrend}>
                  <XAxis 
                    dataKey="month" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="detected" 
                    stroke="#ef4444" 
                    strokeWidth={3}
                    dot={{ fill: '#ef4444', strokeWidth: 2, r: 5 }}
                    name="탐지 건수"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="savings" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 5 }}
                    name="절약 금액 (억원)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded"></div>
                <span className="text-sm text-muted-foreground">탐지 건수</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span className="text-sm text-muted-foreground">절약 금액</span>
              </div>
            </div>

            <div className="mt-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 rounded-lg">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-700 dark:text-blue-300">트렌드 분석</span>
              </div>
              <p className="text-sm text-blue-600 dark:text-blue-400">
                5월 탐지율이 최고치를 기록했으며, 지속적인 상승 추세를 보이고 있습니다.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}