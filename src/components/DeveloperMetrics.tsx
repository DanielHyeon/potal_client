import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { 
  Brain, Code, GitBranch, Database, Cpu, Activity, TrendingUp,
  CheckCircle, AlertTriangle, Clock, Target, Zap, BarChart3,
  Settings, RefreshCw, Download, Upload, FileText, Bug,
  Layers, Hash, Gauge, LineChart as LineChartIcon
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, ScatterChart, Scatter } from 'recharts';

// 개발자 메트릭 데이터
const developerMetrics = {
  modelPerformance: {
    accuracy: 94.6,
    precision: 92.1,
    recall: 89.7,
    f1Score: 90.9,
    auc: 96.8,
    latency: 245,
    throughput: 450,
    version: 'v3.2.1'
  },
  deployment: {
    environment: 'production',
    lastDeploy: '2024-12-16 09:15:23',
    deployStatus: 'success',
    buildTime: '4m 32s',
    testsPassed: 98,
    testsTotal: 100,
    coverage: 87.5
  },
  dataQuality: {
    completeness: 97.8,
    consistency: 94.2,
    accuracy: 96.1,
    freshness: 92.5,
    validity: 95.8,
    totalRecords: 1250000,
    errorRate: 0.032
  },
  apiMetrics: {
    requests: 15420,
    errors: 23,
    avgResponseTime: 145,
    p95ResponseTime: 280,
    p99ResponseTime: 450,
    successRate: 99.85,
    rateLimitHits: 12
  },
  modelVersions: [
    { 
      version: 'v3.2.1', 
      accuracy: 94.6, 
      deployed: '2024-12-16', 
      status: 'active',
      requests: 8750,
      errors: 12
    },
    { 
      version: 'v3.2.0', 
      accuracy: 93.8, 
      deployed: '2024-12-10', 
      status: 'staging',
      requests: 450,
      errors: 2
    },
    { 
      version: 'v3.1.5', 
      accuracy: 92.1, 
      deployed: '2024-12-01', 
      status: 'deprecated',
      requests: 0,
      errors: 0
    }
  ],
  performanceHistory: [
    { date: '12-10', accuracy: 93.2, latency: 260, throughput: 420, errors: 18 },
    { date: '12-11', accuracy: 93.8, latency: 255, throughput: 435, errors: 15 },
    { date: '12-12', accuracy: 94.1, latency: 250, throughput: 440, errors: 12 },
    { date: '12-13', accuracy: 94.3, latency: 248, throughput: 445, errors: 10 },
    { date: '12-14', accuracy: 94.5, latency: 247, throughput: 448, errors: 8 },
    { date: '12-15', accuracy: 94.6, latency: 246, throughput: 450, errors: 6 },
    { date: '12-16', accuracy: 94.6, latency: 245, throughput: 450, errors: 5 }
  ],
  experiments: [
    {
      id: 'EXP-001',
      name: 'Feature Engineering v2',
      status: 'running',
      accuracy: 95.2,
      started: '2024-12-15',
      progress: 75
    },
    {
      id: 'EXP-002',
      name: 'Hyperparameter Tuning',
      status: 'completed',
      accuracy: 94.8,
      started: '2024-12-12',
      progress: 100
    },
    {
      id: 'EXP-003',
      name: 'Data Augmentation',
      status: 'failed',
      accuracy: 92.1,
      started: '2024-12-10',
      progress: 45
    }
  ],
  codeMetrics: {
    linesOfCode: 45230,
    complexity: 3.2,
    maintainability: 8.7,
    duplication: 2.1,
    bugs: 3,
    vulnerabilities: 1,
    codeSmells: 12,
    techDebt: '2h 15m'
  }
};

export function DeveloperMetrics() {
  const [activeTab, setActiveTab] = useState('models');
  const { 
    modelPerformance, 
    deployment, 
    dataQuality, 
    apiMetrics, 
    modelVersions, 
    performanceHistory, 
    experiments,
    codeMetrics 
  } = developerMetrics;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': case 'success': case 'completed': case 'running':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'staging': case 'warning':
        return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'deprecated': case 'failed': case 'error':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': case 'success': case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'running': case 'staging':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'failed': case 'error':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      default:
        return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };

  const getMetricColor = (value: number, threshold: number = 90) => {
    if (value >= threshold) return 'text-green-600';
    if (value >= threshold * 0.8) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5" />
          AI 모델 개발 메트릭
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="models">모델</TabsTrigger>
            <TabsTrigger value="data">데이터</TabsTrigger>
            <TabsTrigger value="deployment">배포</TabsTrigger>
            <TabsTrigger value="experiments">실험</TabsTrigger>
            <TabsTrigger value="code">코드</TabsTrigger>
          </TabsList>

          <TabsContent value="models" className="space-y-6">
            {/* 모델 성능 요약 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Target className="w-5 h-5 text-green-600" />
                    <span className={`font-medium ${getMetricColor(modelPerformance.accuracy, 90)}`}>
                      {modelPerformance.accuracy}%
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">정확도</div>
                  <Progress value={modelPerformance.accuracy} className="h-2 mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Zap className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-blue-600">
                      {modelPerformance.latency}ms
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">추론 지연시간</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    목표: &lt;300ms
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Activity className="w-5 h-5 text-purple-600" />
                    <span className="font-medium text-purple-600">
                      {modelPerformance.throughput}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">처리량 (req/min)</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    최대: 500 req/min
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Hash className="w-5 h-5 text-orange-600" />
                    <Badge variant="outline" className="text-orange-600">
                      {modelPerformance.version}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">현재 버전</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    프로덕션 활성
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 상세 성능 지표 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">모델 성능 지표</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">정확도 (Accuracy)</span>
                      <span className={`font-medium ${getMetricColor(modelPerformance.accuracy, 90)}`}>
                        {modelPerformance.accuracy}%
                      </span>
                    </div>
                    <Progress value={modelPerformance.accuracy} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">정밀도 (Precision)</span>
                      <span className={`font-medium ${getMetricColor(modelPerformance.precision, 85)}`}>
                        {modelPerformance.precision}%
                      </span>
                    </div>
                    <Progress value={modelPerformance.precision} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">재현율 (Recall)</span>
                      <span className={`font-medium ${getMetricColor(modelPerformance.recall, 85)}`}>
                        {modelPerformance.recall}%
                      </span>
                    </div>
                    <Progress value={modelPerformance.recall} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">F1 스코어</span>
                      <span className={`font-medium ${getMetricColor(modelPerformance.f1Score, 85)}`}>
                        {modelPerformance.f1Score}%
                      </span>
                    </div>
                    <Progress value={modelPerformance.f1Score} className="h-2" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">AUC-ROC</span>
                      <span className={`font-medium ${getMetricColor(modelPerformance.auc, 90)}`}>
                        {modelPerformance.auc}%
                      </span>
                    </div>
                    <Progress value={modelPerformance.auc} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">성능 추이</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={performanceHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                        <XAxis 
                          dataKey="date" 
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                        />
                        <YAxis 
                          yAxisId="left"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                        />
                        <YAxis 
                          yAxisId="right"
                          orientation="right"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                        />
                        <Tooltip />
                        <Line 
                          type="monotone" 
                          dataKey="accuracy" 
                          stroke="rgb(34, 197, 94)" 
                          strokeWidth={2}
                          name="정확도"
                          yAxisId="left"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="latency" 
                          stroke="rgb(59, 130, 246)" 
                          strokeWidth={2}
                          name="지연시간"
                          yAxisId="right"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 모델 버전 관리 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <GitBranch className="w-4 h-4" />
                  모델 버전 관리
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {modelVersions.map((version, index) => (
                    <div key={index} className={`p-4 border rounded-lg ${getStatusColor(version.status)}`}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(version.status)}
                          <span className="font-medium">{version.version}</span>
                          <Badge variant="outline" className="text-xs">
                            {version.status.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {version.deployed}
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">정확도: </span>
                          <span className={`font-medium ${getMetricColor(version.accuracy, 90)}`}>
                            {version.accuracy}%
                          </span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">요청수: </span>
                          <span className="font-medium">{version.requests.toLocaleString()}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">에러: </span>
                          <span className={`font-medium ${version.errors > 10 ? 'text-red-600' : 'text-green-600'}`}>
                            {version.errors}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" className="space-y-6">
            {/* 데이터 품질 지표 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Database className="w-5 h-5 text-blue-600" />
                    <span className={`font-medium ${getMetricColor(dataQuality.completeness, 95)}`}>
                      {dataQuality.completeness}%
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">완전성</div>
                  <Progress value={dataQuality.completeness} className="h-2 mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    <span className={`font-medium ${getMetricColor(dataQuality.consistency, 90)}`}>
                      {dataQuality.consistency}%
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">일관성</div>
                  <Progress value={dataQuality.consistency} className="h-2 mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Target className="w-5 h-5 text-purple-600" />
                    <span className={`font-medium ${getMetricColor(dataQuality.accuracy, 95)}`}>
                      {dataQuality.accuracy}%
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">정확성</div>
                  <Progress value={dataQuality.accuracy} className="h-2 mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Clock className="w-5 h-5 text-orange-600" />
                    <span className={`font-medium ${getMetricColor(dataQuality.freshness, 90)}`}>
                      {dataQuality.freshness}%
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">신선도</div>
                  <Progress value={dataQuality.freshness} className="h-2 mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Gauge className="w-5 h-5 text-red-600" />
                    <span className={`font-medium ${getMetricColor(dataQuality.validity, 95)}`}>
                      {dataQuality.validity}%
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">유효성</div>
                  <Progress value={dataQuality.validity} className="h-2 mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Bug className="w-5 h-5 text-yellow-600" />
                    <span className="font-medium text-red-600">
                      {dataQuality.errorRate}%
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">오류율</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    목표: &lt;0.1%
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 데이터 통계 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">데이터셋 통계</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <Database className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <div className="text-2xl font-bold text-blue-600">
                      {dataQuality.totalRecords.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">총 레코드 수</div>
                  </div>

                  <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <div className="text-2xl font-bold text-green-600">
                      {Math.round(dataQuality.totalRecords * (dataQuality.validity / 100)).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">유효한 레코드</div>
                  </div>

                  <div className="text-center p-4 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <Bug className="w-8 h-8 mx-auto mb-2 text-red-600" />
                    <div className="text-2xl font-bold text-red-600">
                      {Math.round(dataQuality.totalRecords * (dataQuality.errorRate / 100)).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">오류 레코드</div>
                  </div>

                  <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                    <Activity className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                    <div className="text-2xl font-bold text-purple-600">
                      {Math.round(dataQuality.totalRecords * (dataQuality.freshness / 100)).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">최신 레코드</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deployment" className="space-y-6">
            {/* 배포 상태 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    배포 정보
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">환경</span>
                    <Badge className="bg-green-100 text-green-800">
                      {deployment.environment.toUpperCase()}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">마지막 배포</span>
                    <span className="text-sm font-medium">{deployment.lastDeploy}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">배포 상태</span>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(deployment.deployStatus)}
                      <span className="text-sm font-medium capitalize">{deployment.deployStatus}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">빌드 시간</span>
                    <span className="text-sm font-medium">{deployment.buildTime}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">테스트 통과율</span>
                    <span className={`text-sm font-medium ${getMetricColor((deployment.testsPassed / deployment.testsTotal) * 100, 95)}`}>
                      {deployment.testsPassed}/{deployment.testsTotal} ({Math.round((deployment.testsPassed / deployment.testsTotal) * 100)}%)
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">코드 커버리지</span>
                    <span className={`text-sm font-medium ${getMetricColor(deployment.coverage, 80)}`}>
                      {deployment.coverage}%
                    </span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    API 성능
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">총 요청수</span>
                    <span className="text-sm font-medium">{apiMetrics.requests.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">에러 발생</span>
                    <span className={`text-sm font-medium ${apiMetrics.errors > 50 ? 'text-red-600' : 'text-green-600'}`}>
                      {apiMetrics.errors}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">평균 응답시간</span>
                    <span className="text-sm font-medium">{apiMetrics.avgResponseTime}ms</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">P95 응답시간</span>
                    <span className="text-sm font-medium">{apiMetrics.p95ResponseTime}ms</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">성공률</span>
                    <span className={`text-sm font-medium ${getMetricColor(apiMetrics.successRate, 99)}`}>
                      {apiMetrics.successRate}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Rate Limit 도달</span>
                    <span className={`text-sm font-medium ${apiMetrics.rateLimitHits > 20 ? 'text-red-600' : 'text-green-600'}`}>
                      {apiMetrics.rateLimitHits}회
                    </span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 배포 액션 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">배포 관리</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    로그 다운로드
                  </Button>
                  <Button variant="outline" size="sm">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    롤백
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    환경 설정
                  </Button>
                  <Button size="sm">
                    <Upload className="w-4 h-4 mr-2" />
                    새 배포
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="experiments" className="space-y-6">
            {/* 실험 목록 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Layers className="w-4 h-4" />
                  ML 실험
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {experiments.map((exp) => (
                    <div key={exp.id} className={`p-4 border rounded-lg ${getStatusColor(exp.status)}`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          {getStatusIcon(exp.status)}
                          <div>
                            <h4 className="font-medium">{exp.name}</h4>
                            <div className="text-sm text-muted-foreground">{exp.id}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline" className="mb-1">
                            {exp.status.toUpperCase()}
                          </Badge>
                          <div className="text-sm text-muted-foreground">
                            시작: {exp.started}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-3">
                        <div>
                          <span className="text-sm text-muted-foreground">예상 정확도</span>
                          <div className={`font-medium ${getMetricColor(exp.accuracy, 90)}`}>
                            {exp.accuracy}%
                          </div>
                        </div>
                        <div>
                          <span className="text-sm text-muted-foreground">진행률</span>
                          <div className="font-medium">{exp.progress}%</div>
                        </div>
                        <div>
                          <span className="text-sm text-muted-foreground">상태</span>
                          <div className="font-medium capitalize">{exp.status}</div>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span>진행률</span>
                          <span>{exp.progress}%</span>
                        </div>
                        <Progress value={exp.progress} className="h-1.5" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 실험 통계 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-600" />
                  <div className="text-2xl font-bold text-green-600">
                    {experiments.filter(e => e.status === 'completed').length}
                  </div>
                  <div className="text-sm text-muted-foreground">완료된 실험</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                  <div className="text-2xl font-bold text-yellow-600">
                    {experiments.filter(e => e.status === 'running').length}
                  </div>
                  <div className="text-sm text-muted-foreground">진행 중</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4 text-center">
                  <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-red-600" />
                  <div className="text-2xl font-bold text-red-600">
                    {experiments.filter(e => e.status === 'failed').length}
                  </div>
                  <div className="text-sm text-muted-foreground">실패한 실험</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="code" className="space-y-6">
            {/* 코드 품질 지표 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Code className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-blue-600">
                      {codeMetrics.linesOfCode.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">코드 라인 수</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Activity className="w-5 h-5 text-green-600" />
                    <span className={`font-medium ${getMetricColor(codeMetrics.maintainability * 10, 70)}`}>
                      {codeMetrics.maintainability}/10
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">유지보수성</div>
                  <Progress value={codeMetrics.maintainability * 10} className="h-2 mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Gauge className="w-5 h-5 text-purple-600" />
                    <span className="font-medium text-purple-600">
                      {codeMetrics.complexity}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">복잡도</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    목표: &lt;5.0
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <FileText className="w-5 h-5 text-orange-600" />
                    <span className="font-medium text-orange-600">
                      {codeMetrics.duplication}%
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">중복 코드</div>
                  <div className="text-xs text-muted-foreground mt-2">
                    목표: &lt;3%
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 코드 품질 상세 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">이슈 요약</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Bug className="w-4 h-4 text-red-600" />
                      <span className="font-medium">버그</span>
                    </div>
                    <span className="font-bold text-red-600">{codeMetrics.bugs}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-orange-600" />
                      <span className="font-medium">취약점</span>
                    </div>
                    <span className="font-bold text-orange-600">{codeMetrics.vulnerabilities}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-yellow-600" />
                      <span className="font-medium">코드 스멜</span>
                    </div>
                    <span className="font-bold text-yellow-600">{codeMetrics.codeSmells}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="font-medium">기술 부채</span>
                    </div>
                    <span className="font-bold text-blue-600">{codeMetrics.techDebt}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">품질 트렌드</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={performanceHistory}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                        <XAxis 
                          dataKey="date" 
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
                        <Line 
                          type="monotone" 
                          dataKey="errors" 
                          stroke="rgb(239, 68, 68)" 
                          strokeWidth={2}
                          name="에러 수"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 액션 버튼 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">코드 관리</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    품질 리포트
                  </Button>
                  <Button variant="outline" size="sm">
                    <Bug className="w-4 h-4 mr-2" />
                    이슈 분석
                  </Button>
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    품질 설정
                  </Button>
                  <Button size="sm">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    재분석
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}