import { useState, useEffect, useMemo } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  BarChart, Bar, AreaChart, Area, ScatterChart, Scatter, PieChart, Pie, Cell
} from 'recharts';
import { 
  AlertTriangle, TrendingUp, TrendingDown, RefreshCw, Play, Pause, Square, 
  Settings, GitBranch, Shield, Activity, Zap, CheckCircle, X, 
  Clock, Database, Server, Target, Users, BarChart3, 
  Upload, Download, Eye, AlertCircle, Info, Lightbulb, 
  PlayCircle, PauseCircle, RotateCcw, Filter, Search
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// 드리프트 모니터링 데이터
const driftMetrics = [
  {
    id: 'data_drift',
    title: '데이터 드리프트',
    value: 0.28,
    threshold: 0.25,
    status: 'critical',
    trend: 'up',
    lastUpdated: '2분 전',
    description: '입력 데이터 분포 변화',
    impactedFeatures: ['고객연령', '지역분포', '소득수준']
  },
  {
    id: 'model_drift',
    title: '모델 드리프트',
    value: 0.22,
    threshold: 0.30,
    status: 'warning',
    trend: 'up',
    lastUpdated: '5분 전',
    description: '모델 예측 성능 변화',
    impactedFeatures: ['신뢰도점수', '분류정확도']
  },
  {
    id: 'performance_drift',
    title: '성능 드리프트',
    value: 0.19,
    threshold: 0.20,
    status: 'good',
    trend: 'stable',
    lastUpdated: '1분 전',
    description: '전체 시스템 성능 지표',
    impactedFeatures: ['응답시간', '처리량']
  }
];

// 드리프트 트렌드 데이터
const driftTrendData = [
  { time: '00:00', dataDrift: 0.05, modelDrift: 0.04, perfDrift: 0.03 },
  { time: '04:00', dataDrift: 0.08, modelDrift: 0.06, perfDrift: 0.05 },
  { time: '08:00', dataDrift: 0.12, modelDrift: 0.09, perfDrift: 0.08 },
  { time: '12:00', dataDrift: 0.15, modelDrift: 0.12, perfDrift: 0.11 },
  { time: '16:00', dataDrift: 0.18, modelDrift: 0.15, perfDrift: 0.14 },
  { time: '20:00', dataDrift: 0.22, modelDrift: 0.18, perfDrift: 0.17 },
  { time: '24:00', dataDrift: 0.28, modelDrift: 0.22, perfDrift: 0.19 }
];

// 자동 재학습 설정
const retrainingConfigs = [
  {
    id: 'auto_insurance_model',
    name: '자동차보험 모델',
    status: 'active',
    trigger: 'data_drift',
    threshold: 0.25,
    schedule: 'weekly',
    lastRun: '2024-12-08',
    nextRun: '2024-12-15',
    enabled: true
  },
  {
    id: 'fire_insurance_model',
    name: '화재보험 모델',
    status: 'pending',
    trigger: 'performance_drop',
    threshold: 0.85,
    schedule: 'monthly',
    lastRun: '2024-11-20',
    nextRun: '2024-12-20',
    enabled: true
  },
  {
    id: 'health_insurance_model',
    name: '건강보험 모델',
    status: 'training',
    trigger: 'manual',
    threshold: null,
    schedule: 'on_demand',
    lastRun: '진행중',
    nextRun: '수동 실행',
    enabled: false,
    progress: 67
  }
];

// 배포 게이트 체크리스트
const deploymentGates = [
  {
    id: 'performance_gate',
    name: '성능 검증',
    status: 'passed',
    checks: [
      { name: '정확도', status: 'passed', value: '94.6%', threshold: '90%' },
      { name: '응답시간', status: 'passed', value: '125ms', threshold: '200ms' },
      { name: '처리량', status: 'passed', value: '1,240 TPS', threshold: '1,000 TPS' }
    ]
  },
  {
    id: 'drift_gate',
    name: '드리프트 검증',
    status: 'warning',
    checks: [
      { name: '데이터 드리프트', status: 'failed', value: '0.28', threshold: '0.25' },
      { name: '모델 드리프트', status: 'passed', value: '0.22', threshold: '0.30' },
      { name: '개념 드리프트', status: 'passed', value: '0.15', threshold: '0.20' }
    ]
  },
  {
    id: 'security_gate',
    name: '보안 검증',
    status: 'passed',
    checks: [
      { name: '취약점 스캔', status: 'passed', value: '0개', threshold: '0개' },
      { name: '권한 검증', status: 'passed', value: '완료', threshold: '완료' },
      { name: '데이터 암호화', status: 'passed', value: '완료', threshold: '완료' }
    ]
  }
];

// 섀도우 배포 현황
const shadowDeployments = [
  {
    id: 'canary_auto_v2_3',
    modelName: '자동차보험 v2.3',
    traffic: 15,
    duration: '3일 12시간',
    metrics: {
      accuracy: 95.2,
      latency: 118,
      errorRate: 0.02
    },
    comparison: {
      accuracyDiff: +0.6,
      latencyDiff: -7,
      errorDiff: -0.01
    },
    status: 'monitoring'
  },
  {
    id: 'canary_fire_v1_9',
    modelName: '화재보험 v1.9',
    traffic: 5,
    duration: '1일 8시간',
    metrics: {
      accuracy: 92.8,
      latency: 142,
      errorRate: 0.03
    },
    comparison: {
      accuracyDiff: +1.6,
      latencyDiff: +12,
      errorDiff: +0.01
    },
    status: 'evaluation'
  }
];

// 실시간 작업 현황
const activeJobs = [
  {
    id: 'retrain_001',
    type: 'retraining',
    model: '자동차보험 모델',
    progress: 85,
    startTime: '14:20',
    estimatedCompletion: '16:45',
    status: 'running'
  },
  {
    id: 'deploy_002',
    type: 'deployment',
    model: '화재보험 모델',
    progress: 45,
    startTime: '15:30',
    estimatedCompletion: '16:15',
    status: 'running'
  }
];

export function MLOpsPage() {
  const [selectedModel, setSelectedModel] = useState('auto_insurance_model');
  const [retrainingProgress, setRetrainingProgress] = useState(0);
  const [isRetraining, setIsRetraining] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h');
  const [selectedMetric, setSelectedMetric] = useState('all');

  // 실시간 데이터 업데이트 시뮬레이션
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      // 드리프트 메트릭 업데이트 시뮬레이션
      if (Math.random() > 0.8) {
        toast.info('드리프트 메트릭이 업데이트되었습니다.');
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  // 재학습 진행 시뮬레이션
  useEffect(() => {
    if (!isRetraining) return;

    const interval = setInterval(() => {
      setRetrainingProgress(prev => {
        if (prev >= 100) {
          setIsRetraining(false);
          toast.success('모델 재학습이 완료되었습니다!');
          return 0;
        }
        return prev + Math.random() * 10;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isRetraining]);

  const startRetraining = (modelId: string) => {
    setIsRetraining(true);
    setRetrainingProgress(0);
    toast.info(`${modelId} 재학습을 시작합니다...`);
  };

  const stopRetraining = () => {
    setIsRetraining(false);
    setRetrainingProgress(0);
    toast.warning('재학습이 중단되었습니다.');
  };

  const getDriftStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'warning': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'good': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getGateStatusIcon = (status: string) => {
    switch (status) {
      case 'passed': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'failed': return <X className="w-4 h-4 text-red-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      default: return <Clock className="w-4 h-4 text-gray-600" />;
    }
  };

  const filteredDriftData = useMemo(() => {
    if (selectedMetric === 'all') return driftTrendData;
    
    return driftTrendData.map(item => ({
      time: item.time,
      [selectedMetric]: item[selectedMetric as keyof typeof item]
    }));
  }, [selectedMetric]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            MLOps 운영 관리
          </h1>
          <p className="text-muted-foreground">
            모델 라이프사이클 자동화 및 드리프트 모니터링
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">자동 새로고침</span>
            <Switch 
              checked={autoRefresh} 
              onCheckedChange={setAutoRefresh}
            />
          </div>
          <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1h">1시간</SelectItem>
              <SelectItem value="6h">6시간</SelectItem>
              <SelectItem value="24h">24시간</SelectItem>
              <SelectItem value="7d">7일</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <RefreshCw className="w-4 h-4 mr-2" />
            새로고침
          </Button>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="drift-monitoring" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="drift-monitoring">드리프트 모니터링</TabsTrigger>
          <TabsTrigger value="auto-retraining">자동 재학습</TabsTrigger>
          <TabsTrigger value="deployment-gates">배포 게이트</TabsTrigger>
          <TabsTrigger value="shadow-deployment">섀도우 배포</TabsTrigger>
        </TabsList>

        {/* 드리프트 모니터링 */}
        <TabsContent value="drift-monitoring" className="space-y-6">
          {/* 실시간 드리프트 메트릭 */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {driftMetrics.map((metric) => (
              <Card key={metric.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
                    <Badge className={getDriftStatusColor(metric.status)}>
                      {metric.status === 'critical' ? '위험' : 
                       metric.status === 'warning' ? '주의' : '정상'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{metric.value.toFixed(3)}</span>
                      <div className="flex items-center gap-1">
                        {metric.trend === 'up' ? (
                          <TrendingUp className="w-4 h-4 text-red-500" />
                        ) : metric.trend === 'down' ? (
                          <TrendingDown className="w-4 h-4 text-green-500" />
                        ) : (
                          <Activity className="w-4 h-4 text-gray-500" />
                        )}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>임계값</span>
                        <span>{metric.threshold.toFixed(3)}</span>
                      </div>
                      <Progress 
                        value={(metric.value / metric.threshold) * 100} 
                        className="h-2"
                      />
                    </div>

                    <div className="text-xs text-muted-foreground">
                      <p>{metric.description}</p>
                      <p className="mt-1">업데이트: {metric.lastUpdated}</p>
                    </div>

                    <div className="border-t pt-2">
                      <p className="text-xs font-medium mb-1">영향받는 특성:</p>
                      <div className="flex flex-wrap gap-1">
                        {metric.impactedFeatures.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 드리프트 트렌드 차트 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  드리프트 트렌드 분석
                </CardTitle>
                <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 메트릭</SelectItem>
                    <SelectItem value="dataDrift">데이터 드리프트</SelectItem>
                    <SelectItem value="modelDrift">모델 드리프트</SelectItem>
                    <SelectItem value="perfDrift">성능 드리프트</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={filteredDriftData}>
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
                    <Tooltip />
                    {selectedMetric === 'all' ? (
                      <>
                        <Line 
                          type="monotone" 
                          dataKey="dataDrift" 
                          stroke="rgb(239, 68, 68)" 
                          strokeWidth={2}
                          name="데이터 드리프트"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="modelDrift" 
                          stroke="rgb(245, 158, 11)" 
                          strokeWidth={2}
                          name="모델 드리프트"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="perfDrift" 
                          stroke="rgb(34, 197, 94)" 
                          strokeWidth={2}
                          name="성능 드리프트"
                        />
                      </>
                    ) : (
                      <Line 
                        type="monotone" 
                        dataKey={selectedMetric} 
                        stroke="rgb(59, 130, 246)" 
                        strokeWidth={2}
                      />
                    )}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 자동 재학습 */}
        <TabsContent value="auto-retraining" className="space-y-6">
          {/* 활성 작업 */}
          {activeJobs.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  실시간 작업 현황
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeJobs.map((job) => (
                    <div key={job.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{job.model}</h4>
                          <p className="text-sm text-muted-foreground">
                            {job.type === 'retraining' ? '재학습' : '배포'} | 
                            시작: {job.startTime} | 완료 예정: {job.estimatedCompletion}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button size="sm" variant="outline">
                            <Pause className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Square className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>진행률</span>
                          <span>{job.progress}%</span>
                        </div>
                        <Progress value={job.progress} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* 재학습 설정 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  재학습 설정 관리
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {retrainingConfigs.map((config) => (
                    <div key={config.id} className="p-4 border rounded-lg space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{config.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            트리거: {config.trigger} | 일정: {config.schedule}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch checked={config.enabled} />
                          <Badge className={
                            config.status === 'active' ? 'bg-green-100 text-green-800' :
                            config.status === 'training' ? 'bg-blue-100 text-blue-800' :
                            'bg-orange-100 text-orange-800'
                          }>
                            {config.status === 'active' ? '활성' :
                             config.status === 'training' ? '학습중' : '대기'}
                          </Badge>
                        </div>
                      </div>

                      {config.status === 'training' && (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>학습 진행률</span>
                            <span>{config.progress}%</span>
                          </div>
                          <Progress value={config.progress} className="h-2" />
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">마지막 실행</span>
                          <div className="font-medium">{config.lastRun}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">다음 실행</span>
                          <div className="font-medium">{config.nextRun}</div>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          onClick={() => startRetraining(config.name)}
                          disabled={config.status === 'training'}
                        >
                          <PlayCircle className="w-4 h-4 mr-1" />
                          수동 실행
                        </Button>
                        <Button size="sm" variant="outline">
                          <Settings className="w-4 h-4 mr-1" />
                          설정
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 재학습 트리거 설정 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  트리거 임계값 설정
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-medium">데이터 드리프트 임계값</label>
                    <div className="mt-2">
                      <Slider defaultValue={[0.25]} max={1} step={0.01} />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>0.0</span>
                        <span>현재: 0.25</span>
                        <span>1.0</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">성능 하락 임계값 (%)</label>
                    <div className="mt-2">
                      <Slider defaultValue={[85]} max={100} step={1} />
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>70%</span>
                        <span>현재: 85%</span>
                        <span>100%</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">재학습 스케줄</label>
                    <Select defaultValue="weekly">
                      <SelectTrigger className="mt-2">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">매일</SelectItem>
                        <SelectItem value="weekly">매주</SelectItem>
                        <SelectItem value="monthly">매월</SelectItem>
                        <SelectItem value="on_demand">수동</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    설정 저장
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 수동 재학습 실행 */}
          {isRetraining && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  재학습 진행 중
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>진행률</span>
                    <span>{Math.round(retrainingProgress)}%</span>
                  </div>
                  <Progress value={retrainingProgress} className="h-3" />
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={stopRetraining}>
                      <Square className="w-4 h-4 mr-2" />
                      중지
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* 배포 게이트 */}
        <TabsContent value="deployment-gates" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {deploymentGates.map((gate) => (
              <Card key={gate.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5" />
                      {gate.name}
                    </CardTitle>
                    {getGateStatusIcon(gate.status)}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {gate.checks.map((check, index) => (
                      <div key={index} className="flex items-center justify-between p-2 border rounded">
                        <div className="flex items-center gap-2">
                          {getGateStatusIcon(check.status)}
                          <span className="text-sm">{check.name}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{check.value}</div>
                          <div className="text-xs text-muted-foreground">
                            기준: {check.threshold}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    <Button 
                      className="w-full" 
                      variant={gate.status === 'passed' ? 'default' : 'outline'}
                      disabled={gate.status !== 'passed'}
                    >
                      {gate.status === 'passed' ? '승인' : '검토 필요'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 전체 배포 승인 상태 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="w-5 h-5" />
                배포 승인 현황
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-green-700 dark:text-green-300">2</div>
                  <div className="text-sm text-green-600 dark:text-green-400">통과한 게이트</div>
                </div>
                <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                  <AlertTriangle className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-orange-700 dark:text-orange-300">1</div>
                  <div className="text-sm text-orange-600 dark:text-orange-400">검토 필요</div>
                </div>
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <Clock className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-blue-700 dark:text-blue-300">67%</div>
                  <div className="text-sm text-blue-600 dark:text-blue-400">전체 진행률</div>
                </div>
              </div>
              
              <div className="flex gap-2">
                <Button className="flex-1" disabled>
                  배포 승인 대기
                </Button>
                <Button variant="outline">
                  게이트 재실행
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 섀도우 배포 */}
        <TabsContent value="shadow-deployment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {shadowDeployments.map((deployment) => (
              <Card key={deployment.id}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <GitBranch className="w-5 h-5" />
                      {deployment.modelName}
                    </CardTitle>
                    <Badge className={
                      deployment.status === 'monitoring' ? 'bg-blue-100 text-blue-800' :
                      'bg-orange-100 text-orange-800'
                    }>
                      {deployment.status === 'monitoring' ? '모니터링' : '평가중'}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    트래픽: {deployment.traffic}% | 기간: {deployment.duration}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* 트래픽 분할 */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>카나리 트래픽</span>
                        <span>{deployment.traffic}%</span>
                      </div>
                      <Progress value={deployment.traffic} className="h-2" />
                    </div>

                    {/* 성능 메트릭 비교 */}
                    <div className="space-y-3">
                      <h4 className="font-medium">성능 비교</h4>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">정확도</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">
                              {deployment.metrics.accuracy}%
                            </span>
                            <Badge className={
                              deployment.comparison.accuracyDiff > 0 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }>
                              {deployment.comparison.accuracyDiff > 0 ? '+' : ''}{deployment.comparison.accuracyDiff}%
                            </Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-sm">응답시간</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">
                              {deployment.metrics.latency}ms
                            </span>
                            <Badge className={
                              deployment.comparison.latencyDiff < 0 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }>
                              {deployment.comparison.latencyDiff > 0 ? '+' : ''}{deployment.comparison.latencyDiff}ms
                            </Badge>
                          </div>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-sm">오류율</span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">
                              {deployment.metrics.errorRate}%
                            </span>
                            <Badge className={
                              deployment.comparison.errorDiff < 0 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-red-100 text-red-800'
                            }>
                              {deployment.comparison.errorDiff > 0 ? '+' : ''}{deployment.comparison.errorDiff}%
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 액션 버튼 */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        상세보기
                      </Button>
                      <Button size="sm" variant="outline">
                        <Target className="w-4 h-4 mr-1" />
                        트래픽 조정
                      </Button>
                      {deployment.status === 'evaluation' && (
                        <Button size="sm">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          승격
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 새 섀도우 배포 시작 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                새 섀도우 배포 시작
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">모델 선택</label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="배포할 모델 선택" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto_v2_4">자동차보험 v2.4</SelectItem>
                      <SelectItem value="fire_v2_0">화재보험 v2.0</SelectItem>
                      <SelectItem value="health_v1_5">건강보험 v1.5</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium">트래픽 비율 (%)</label>
                  <div className="mt-2">
                    <Slider defaultValue={[5]} max={50} step={5} />
                    <div className="flex justify-between text-xs text-muted-foreground mt-1">
                      <span>5%</span>
                      <span>25%</span>
                      <span>50%</span>
                    </div>
                  </div>
                </div>
              </div>

              <Button className="mt-4">
                <Upload className="w-4 h-4 mr-2" />
                섀도우 배포 시작
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}