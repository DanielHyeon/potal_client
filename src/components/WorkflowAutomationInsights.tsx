import { useState, useEffect } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { 
  Brain,
  Zap,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertTriangle,
  Target,
  Users,
  ArrowRight,
  Lightbulb,
  Settings,
  Plus,
  Play,
  Pause,
  RefreshCw,
  BarChart3
} from 'lucide-react';

// Mock automation data
const automationMetrics = {
  overallScore: 87.3,
  rulesActive: 124,
  rulesTriggered: 89,
  casesAutomated: 247,
  timesSaved: 156.8,
  accuracyRate: 94.6,
  costSavings: 12400000
};

const automationTrends = [
  { date: '12-10', automated: 45, manual: 23, efficiency: 66.2 },
  { date: '12-11', automated: 52, manual: 19, efficiency: 73.2 },
  { date: '12-12', automated: 48, manual: 21, efficiency: 69.6 },
  { date: '12-13', automated: 58, manual: 15, efficiency: 79.5 },
  { date: '12-14', automated: 61, manual: 14, efficiency: 81.3 },
  { date: '12-15', automated: 67, manual: 12, efficiency: 84.8 },
  { date: '12-16', automated: 72, manual: 10, efficiency: 87.8 }
];

const automationRules = [
  {
    id: 'RULE-001',
    name: '저위험 자동 승인',
    description: '신뢰도 95% 이상, 금액 500만원 이하 케이스 자동 승인',
    status: 'active',
    triggeredToday: 23,
    accuracy: 98.2,
    savings: 4.2,
    category: 'approval'
  },
  {
    id: 'RULE-002',
    name: '문서 검증 자동화',
    description: 'AI OCR을 통한 필수 문서 자동 검증 및 분류',
    status: 'active',
    triggeredToday: 67,
    accuracy: 94.8,
    savings: 2.8,
    category: 'validation'
  },
  {
    id: 'RULE-003',
    name: '사기 패턴 감지',
    description: '과거 사기 사례 패턴과 80% 이상 유사시 자동 플래그',
    status: 'active',
    triggeredToday: 5,
    accuracy: 92.1,
    savings: 8.5,
    category: 'fraud'
  },
  {
    id: 'RULE-004',
    name: '긴급 케이스 라우팅',
    description: '생명위험 또는 대형사고 케이스 전문팀 자동 배정',
    status: 'active',
    triggeredToday: 12,
    accuracy: 96.7,
    savings: 1.2,
    category: 'routing'
  },
  {
    id: 'RULE-005',
    name: '고객 정보 자동 매칭',
    description: '기존 고객 정보와 자동 매칭 및 이력 연동',
    status: 'paused',
    triggeredToday: 0,
    accuracy: 89.3,
    savings: 0.8,
    category: 'matching'
  }
];

const bottleneckAnalysis = [
  { stage: '접수', avgTime: 0.5, bottleneck: false, volume: 89 },
  { stage: '분석', avgTime: 2.3, bottleneck: false, volume: 78 },
  { stage: '조사', avgTime: 8.7, bottleneck: true, volume: 45 },
  { stage: '검토', avgTime: 3.2, bottleneck: false, volume: 38 },
  { stage: '결정', avgTime: 1.8, bottleneck: false, volume: 34 },
  { stage: '완료', avgTime: 0.3, bottleneck: false, volume: 32 }
];

const predictiveInsights = [
  {
    type: 'efficiency',
    title: '처리 효율성 예측',
    prediction: '다음 주 자동화율이 92%까지 상승할 것으로 예측됩니다.',
    confidence: 89,
    impact: 'high',
    timeframe: '7일'
  },
  {
    type: 'bottleneck',
    title: '병목 지점 발견',
    prediction: '조사 단계에서 평균 8.7시간 소요로 전체 프로세스 지연 발생',
    confidence: 94,
    impact: 'medium',
    timeframe: '현재'
  },
  {
    type: 'optimization',
    title: '최적화 기회',
    prediction: '문서 검증 규칙을 개선하면 추가로 15% 효율성 향상 가능',
    confidence: 76,
    impact: 'medium',
    timeframe: '30일'
  }
];

export function WorkflowAutomationInsights() {
  const [selectedTab, setSelectedTab] = useState('overview');
  const [isRealTime, setIsRealTime] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    if (!isRealTime) return;
    
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, [isRealTime]);

  const getRuleStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-success/10 text-success border-success/20">활성</Badge>;
      case 'paused':
        return <Badge className="bg-warning/10 text-warning border-warning/20">일시정지</Badge>;
      case 'error':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">오류</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'approval':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'validation':
        return <Target className="w-4 h-4 text-blue-600" />;
      case 'fraud':
        return <AlertTriangle className="w-4 h-4 text-destructive" />;
      case 'routing':
        return <ArrowRight className="w-4 h-4 text-purple-600" />;
      case 'matching':
        return <Users className="w-4 h-4 text-orange-600" />;
      default:
        return <Settings className="w-4 h-4 text-muted-foreground" />;
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'efficiency':
        return <TrendingUp className="w-4 h-4 text-success" />;
      case 'bottleneck':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'optimization':
        return <Lightbulb className="w-4 h-4 text-purple-600" />;
      default:
        return <Brain className="w-4 h-4 text-muted-foreground" />;
    }
  };

  return (
    <ResponsiveCard>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/10 to-indigo-600/10 flex items-center justify-center">
            <Brain className="w-5 h-5 text-purple-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">워크플로우 자동화 인사이트</h3>
            <p className="text-sm text-foreground-muted">AI 기반 프로세스 최적화 및 성능 분석</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <div className={`w-2 h-2 rounded-full ${isRealTime ? 'bg-success animate-pulse' : 'bg-muted'}`} />
            <span>{isRealTime ? '실시간' : '수동'}</span>
          </div>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsRealTime(!isRealTime)}
          >
            {isRealTime ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isRealTime ? '일시정지' : '시작'}
          </Button>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            새로고침
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        <div className="p-4 bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950/20 dark:to-indigo-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-4 h-4 text-purple-600" />
            <span className="text-xs text-foreground-muted">자동화 점수</span>
          </div>
          <div className="text-xl font-bold text-foreground">{automationMetrics.overallScore}%</div>
          <div className="text-xs text-success">+3.2% 전주 대비</div>
        </div>

        <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-green-600" />
            <span className="text-xs text-foreground-muted">활성 규칙</span>
          </div>
          <div className="text-xl font-bold text-foreground">{automationMetrics.rulesActive}</div>
          <div className="text-xs text-green-600">{automationMetrics.rulesTriggered} 실행됨</div>
        </div>

        <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-blue-600" />
            <span className="text-xs text-foreground-muted">자동 처리</span>
          </div>
          <div className="text-xl font-bold text-foreground">{automationMetrics.casesAutomated}</div>
          <div className="text-xs text-blue-600">오늘 72건</div>
        </div>

        <div className="p-4 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 rounded-lg border border-orange-200 dark:border-orange-800">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-orange-600" />
            <span className="text-xs text-foreground-muted">시간 절약</span>
          </div>
          <div className="text-xl font-bold text-foreground">{automationMetrics.timesSaved}h</div>
          <div className="text-xs text-orange-600">이번 주</div>
        </div>

        <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-indigo-600" />
            <span className="text-xs text-foreground-muted">정확도</span>
          </div>
          <div className="text-xl font-bold text-foreground">{automationMetrics.accuracyRate}%</div>
          <div className="text-xs text-indigo-600">평균</div>
        </div>

        <div className="p-4 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span className="text-xs text-foreground-muted">비용 절감</span>
          </div>
          <div className="text-xl font-bold text-foreground">₩{(automationMetrics.costSavings / 1000000).toFixed(1)}M</div>
          <div className="text-xs text-emerald-600">이번 달</div>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="rules">자동화 규칙</TabsTrigger>
          <TabsTrigger value="bottlenecks">병목 분석</TabsTrigger>
          <TabsTrigger value="insights">AI 인사이트</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Automation Trends Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="text-sm font-medium text-foreground">자동화 추이</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={automationTrends}>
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
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'rgb(255, 255, 255)',
                        border: '1px solid rgb(226, 232, 240)',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="automated" 
                      stackId="1"
                      stroke="rgb(34, 197, 94)" 
                      fill="rgb(34, 197, 94)" 
                      fillOpacity={0.6}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="manual" 
                      stackId="1"
                      stroke="rgb(239, 68, 68)" 
                      fill="rgb(239, 68, 68)" 
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-medium text-foreground">효율성 지표</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={automationTrends}>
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
                      dataKey="efficiency" 
                      stroke="rgb(139, 92, 246)" 
                      strokeWidth={3}
                      dot={{ fill: 'rgb(139, 92, 246)', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="rules" className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">자동화 규칙 관리</h4>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              새 규칙 추가
            </Button>
          </div>
          
          <div className="space-y-3">
            {automationRules.map((rule) => (
              <div key={rule.id} className="p-4 bg-muted/30 rounded-lg border border-border">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getCategoryIcon(rule.category)}
                    <div>
                      <h5 className="font-medium text-foreground">{rule.name}</h5>
                      <p className="text-sm text-muted-foreground">{rule.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getRuleStatusBadge(rule.status)}
                    <Button variant="ghost" size="sm">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <span className="text-xs text-muted-foreground">오늘 실행</span>
                    <div className="text-lg font-bold text-foreground">{rule.triggeredToday}</div>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">정확도</span>
                    <div className="text-lg font-bold text-foreground">{rule.accuracy}%</div>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">시간 절약</span>
                    <div className="text-lg font-bold text-foreground">{rule.savings}h</div>
                  </div>
                  <div>
                    <span className="text-xs text-muted-foreground">카테고리</span>
                    <div className="text-sm font-medium text-foreground capitalize">{rule.category}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="bottlenecks" className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">프로세스 병목 분석</h4>
          
          <div className="h-64 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bottleneckAnalysis}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                <XAxis 
                  dataKey="stage"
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
                <Bar 
                  dataKey="avgTime" 
                  fill={(entry) => entry.bottleneck ? 'rgb(239, 68, 68)' : 'rgb(59, 130, 246)'}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {bottleneckAnalysis.map((stage, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg border ${
                  stage.bottleneck 
                    ? 'bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800' 
                    : 'bg-muted/30 border-border'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-medium text-foreground">{stage.stage}</h5>
                  {stage.bottleneck && (
                    <AlertTriangle className="w-4 h-4 text-destructive" />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">평균 시간</span>
                    <span className="font-medium">{stage.avgTime}시간</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">처리량</span>
                    <span className="font-medium">{stage.volume}건/일</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <h4 className="text-sm font-medium text-foreground">AI 예측 인사이트</h4>
          
          <div className="space-y-4">
            {predictiveInsights.map((insight, index) => (
              <div key={index} className="p-4 bg-muted/30 rounded-lg border border-border">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-1">
                    {getInsightIcon(insight.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-foreground">{insight.title}</h5>
                      <div className="flex items-center gap-2">
                        <Badge className={`${
                          insight.impact === 'high' 
                            ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                            : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                        }`}>
                          {insight.impact === 'high' ? '높음' : '보통'}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{insight.timeframe}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{insight.prediction}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">신뢰도</span>
                        <span className="text-sm font-medium">{insight.confidence}%</span>
                      </div>
                      <Button size="sm" variant="outline">
                        상세보기
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Footer */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            마지막 업데이트: {lastUpdate.toLocaleTimeString()}
          </span>
          <Button variant="outline" size="sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            상세 분석 보고서
          </Button>
        </div>
      </div>
    </ResponsiveCard>
  );
}