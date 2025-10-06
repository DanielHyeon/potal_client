import { useState, useMemo, useCallback } from 'react';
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
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, ScatterPlot, Scatter,
  ComposedChart, RadialBarChart, RadialBar, Treemap
} from 'recharts';
import { 
  Search, Filter, Download, Eye, TrendingUp, TrendingDown, AlertTriangle,
  Clock, Target, Zap, Brain, BarChart3, Activity, Settings, MoreHorizontal,
  CheckCircle, XCircle, AlertCircle, Info, FileText, Calendar, Users,
  PieChart as PieChartIcon, LineChart as LineChartIcon, Database, Cpu,
  Layers, Hash, RefreshCw, Upload, Share2, Bookmark, Star, Flag
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// 예측 결과 데이터
const predictionResults = [
  {
    id: 'PRED-2024-4001',
    caseId: 'CLAIM-2024-59302',
    timestamp: '2024-12-16 14:23:15',
    prediction: 'auto_approve',
    confidence: 94.2,
    riskScore: 15.8,
    fraudProbability: 8.1,
    claimAmount: 2850000,
    estimatedAmount: 2650000,
    variance: -7.0,
    processingTime: 2.45,
    model: 'FraudDetection-v3.2',
    modelVersion: '3.2.1',
    category: 'auto',
    submitter: '김손해사정',
    reviewer: null,
    status: 'completed',
    qualityScore: 98.5,
    factors: [
      { name: '청구 금액', impact: 0.35, value: 2850000, weight: 'high' },
      { name: '고객 이력', impact: 0.28, value: '우수', weight: 'medium' },
      { name: '사고 패턴', impact: 0.22, value: '일반', weight: 'medium' },
      { name: '지역 요인', impact: 0.15, value: '안전', weight: 'low' }
    ],
    evidenceItems: [
      { type: 'document', name: '사고경위서', score: 95 },
      { type: 'image', name: '차량 손상 사진', score: 92 },
      { type: 'report', name: '경찰서 신고서', score: 98 }
    ],
    aiExplanation: {
      summary: '모든 지표가 정상 범위 내에 있으며, 사기 위험이 낮아 자동 승인을 권장합니다.',
      keyPoints: [
        '고객의 과거 청구 이력이 우수함',
        '청구 금액이 적정 범위 내',
        '제출된 증빙 자료가 완전함',
        '사고 패턴이 일반적임'
      ],
      riskFactors: [],
      recommendations: ['신속한 지급 처리', '고객 만족도 조사']
    }
  },
  {
    id: 'PRED-2024-4002',
    caseId: 'CLAIM-2024-59301',
    timestamp: '2024-12-16 14:18:42',
    prediction: 'manual_review',
    confidence: 76.8,
    riskScore: 68.4,
    fraudProbability: 72.3,
    claimAmount: 15000000,
    estimatedAmount: 12500000,
    variance: -16.7,
    processingTime: 3.12,
    model: 'PropertyClaim-v2.1',
    modelVersion: '2.1.3',
    category: 'property',
    submitter: '박조사원',
    reviewer: '이검토자',
    status: 'under_review',
    qualityScore: 76.2,
    factors: [
      { name: '피해 규모', impact: 0.42, value: 15000000, weight: 'critical' },
      { name: '사고 원인', impact: 0.31, value: '전기합선', weight: 'high' },
      { name: '과거 이력', impact: 0.18, value: '의심', weight: 'medium' },
      { name: '시간적 요인', impact: 0.09, value: '야간', weight: 'low' }
    ],
    evidenceItems: [
      { type: 'document', name: '소방서 출동보고서', score: 85 },
      { type: 'image', name: '화재 현장 사진', score: 78 },
      { type: 'estimate', name: '수리 견적서', score: 82 }
    ],
    aiExplanation: {
      summary: '높은 청구 금액과 과거 의심 이력으로 인해 수동 검토가 필요합니다.',
      keyPoints: [
        '청구 금액이 평균보다 높음',
        '과거 의심스러운 청구 이력 존재',
        '야간 시간대 사고 발생',
        '증빙 자료의 일부 불완전함'
      ],
      riskFactors: ['고액 청구', '과거 이력', '시간대 위험'],
      recommendations: ['현장 조사', '추가 증빙 요청', '전문가 검토']
    }
  },
  {
    id: 'PRED-2024-4003',
    caseId: 'CLAIM-2024-59299',
    timestamp: '2024-12-16 13:45:28',
    prediction: 'reject',
    confidence: 91.7,
    riskScore: 94.2,
    fraudProbability: 96.8,
    claimAmount: 8500000,
    estimatedAmount: 0,
    variance: -100.0,
    processingTime: 1.89,
    model: 'FraudDetection-v3.2',
    modelVersion: '3.2.1',
    category: 'auto',
    submitter: '정조사관',
    reviewer: '최팀장',
    status: 'rejected',
    qualityScore: 94.3,
    factors: [
      { name: '사기 패턴', impact: 0.45, value: '매우높음', weight: 'critical' },
      { name: '증빙 일치도', impact: 0.35, value: '불일치', weight: 'critical' },
      { name: '행동 패턴', impact: 0.15, value: '의심', weight: 'high' },
      { name: '시간 패턴', impact: 0.05, value: '이상', weight: 'medium' }
    ],
    evidenceItems: [
      { type: 'document', name: '허위 진단서', score: 15 },
      { type: 'image', name: '조작된 사진', score: 22 },
      { type: 'report', name: '허위 경위서', score: 18 }
    ],
    aiExplanation: {
      summary: '명백한 사기 패턴이 감지되어 청구를 거부합니다.',
      keyPoints: [
        '제출된 서류에서 조작 흔적 발견',
        '과거 유사한 사기 패턴과 일치',
        '증빙 자료 간 불일치 발견',
        '비정상적인 행동 패턴 감지'
      ],
      riskFactors: ['서류 조작', '사기 패턴', '증빙 불일치'],
      recommendations: ['거부 통보', '수사기관 신고', '블랙리스트 등록']
    }
  }
];

// 성능 메트릭 데이터
const performanceMetrics = [
  { name: '정확도', current: 94.6, target: 95.0, trend: 'up' },
  { name: '정밀도', current: 92.1, target: 90.0, trend: 'up' },
  { name: '재현율', current: 89.7, target: 88.0, trend: 'up' },
  { name: 'F1-Score', current: 90.9, target: 89.0, trend: 'up' },
  { name: '처리속도', current: 2.3, target: 3.0, trend: 'down' },
  { name: 'AUC-ROC', current: 96.8, target: 95.0, trend: 'up' }
];

// 시간대별 성능 트렌드
const performanceTrend = [
  { date: '12-10', accuracy: 93.2, precision: 91.8, recall: 88.9, f1: 90.3, processing_time: 2.8 },
  { date: '12-11', accuracy: 93.8, precision: 92.1, recall: 89.2, f1: 90.6, processing_time: 2.6 },
  { date: '12-12', accuracy: 94.1, precision: 92.3, recall: 89.5, f1: 90.9, processing_time: 2.5 },
  { date: '12-13', accuracy: 94.3, precision: 92.0, recall: 89.8, f1: 90.9, processing_time: 2.4 },
  { date: '12-14', accuracy: 94.5, precision: 92.2, recall: 89.6, f1: 90.9, processing_time: 2.3 },
  { date: '12-15', accuracy: 94.6, precision: 92.1, recall: 89.7, f1: 90.9, processing_time: 2.3 },
  { date: '12-16', accuracy: 94.6, precision: 92.1, recall: 89.7, f1: 90.9, processing_time: 2.3 }
];

// 카테고리별 성능 분석
const categoryPerformance = [
  { category: '자동차', accuracy: 95.2, count: 1247, avg_confidence: 91.8 },
  { category: '재산', accuracy: 92.8, count: 456, avg_confidence: 88.4 },
  { category: '상해', accuracy: 96.1, count: 789, avg_confidence: 93.2 },
  { category: '화재', accuracy: 89.7, count: 123, avg_confidence: 85.6 }
];

// 신뢰도 분포
const confidenceDistribution = [
  { range: '90-100%', count: 1876, percentage: 62.5 },
  { range: '80-90%', count: 743, percentage: 24.8 },
  { range: '70-80%', count: 287, percentage: 9.6 },
  { range: '60-70%', count: 94, percentage: 3.1 }
];

export function ResultsPage() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('7d');
  const [selectedModel, setSelectedModel] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyErrors, setShowOnlyErrors] = useState(false);
  const [sortBy, setSortBy] = useState('timestamp');
  const [sortOrder, setSortOrder] = useState('desc');

  const filteredResults = useMemo(() => {
    return predictionResults.filter(result => {
      const matchesModel = selectedModel === 'all' || result.model.includes(selectedModel);
      const matchesCategory = selectedCategory === 'all' || result.category === selectedCategory;
      const matchesStatus = selectedStatus === 'all' || result.status === selectedStatus;
      const matchesSearch = searchQuery === '' || 
        result.caseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesErrors = !showOnlyErrors || result.confidence < 80;
      
      return matchesModel && matchesCategory && matchesStatus && matchesSearch && matchesErrors;
    }).sort((a, b) => {
      const aValue = a[sortBy];
      const bValue = b[sortBy];
      const modifier = sortOrder === 'asc' ? 1 : -1;
      
      if (typeof aValue === 'string') {
        return aValue.localeCompare(bValue) * modifier;
      }
      return (aValue - bValue) * modifier;
    });
  }, [selectedModel, selectedCategory, selectedStatus, searchQuery, showOnlyErrors, sortBy, sortOrder]);

  const getPredictionColor = (prediction: string) => {
    switch (prediction) {
      case 'auto_approve': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'manual_review': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'reject': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getPredictionIcon = (prediction: string) => {
    switch (prediction) {
      case 'auto_approve': return <CheckCircle className="w-4 h-4" />;
      case 'manual_review': return <AlertCircle className="w-4 h-4" />;
      case 'reject': return <XCircle className="w-4 h-4" />;
      default: return <Info className="w-4 h-4" />;
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-600';
    if (confidence >= 80) return 'text-yellow-600';
    if (confidence >= 70) return 'text-orange-600';
    return 'text-red-600';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };

  const exportResults = useCallback(() => {
    toast.success('예측 결과가 내보내기되었습니다.');
  }, []);

  const refreshData = useCallback(() => {
    toast.info('데이터를 새로고침합니다...');
  }, []);

  const bookmarkResult = useCallback((id: string) => {
    toast.success('결과가 북마크되었습니다.');
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            예측 결과 분석
          </h1>
          <p className="text-muted-foreground">
            AI 모델 실행 결과 상세 분석 및 성능 모니터링
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={refreshData}>
            <RefreshCw className="w-4 h-4 mr-2" />
            새로고침
          </Button>
          <Button variant="outline">
            <Upload className="w-4 h-4 mr-2" />
            데이터 업로드
          </Button>
          <Button variant="outline" onClick={exportResults}>
            <Download className="w-4 h-4 mr-2" />
            결과 내보내기
          </Button>
          <Button>
            <BarChart3 className="w-4 h-4 mr-2" />
            대시보드 생성
          </Button>
        </div>
      </div>

      {/* 주요 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">총 예측 수</p>
                <p className="text-2xl font-bold">{predictionResults.length.toLocaleString()}</p>
              </div>
              <Target className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">평균 신뢰도</p>
                <p className="text-2xl font-bold">87.6%</p>
              </div>
              <Brain className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">평균 처리시간</p>
                <p className="text-2xl font-bold">2.3분</p>
              </div>
              <Clock className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">자동 승인율</p>
                <p className="text-2xl font-bold">33%</p>
              </div>
              <Zap className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="results" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="results">예측 결과</TabsTrigger>
          <TabsTrigger value="performance">성능 분석</TabsTrigger>
          <TabsTrigger value="trends">트렌드 분석</TabsTrigger>
          <TabsTrigger value="insights">인사이트</TabsTrigger>
        </TabsList>

        {/* 예측 결과 */}
        <TabsContent value="results" className="space-y-6">
          {/* 필터 및 검색 */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                <div>
                  <Input
                    placeholder="케이스 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="기간" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1d">최근 1일</SelectItem>
                    <SelectItem value="7d">최근 7일</SelectItem>
                    <SelectItem value="30d">최근 30일</SelectItem>
                    <SelectItem value="90d">최근 90일</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedModel} onValueChange={setSelectedModel}>
                  <SelectTrigger>
                    <SelectValue placeholder="모델" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 모델</SelectItem>
                    <SelectItem value="FraudDetection">사기 탐지</SelectItem>
                    <SelectItem value="PropertyClaim">재산 청구</SelectItem>
                    <SelectItem value="AutoClaim">자동차 청구</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="카테고리" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 카테고리</SelectItem>
                    <SelectItem value="auto">자동차</SelectItem>
                    <SelectItem value="property">재산</SelectItem>
                    <SelectItem value="health">상해</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="상태" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 상태</SelectItem>
                    <SelectItem value="completed">완료</SelectItem>
                    <SelectItem value="under_review">검토중</SelectItem>
                    <SelectItem value="rejected">거부</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="정렬" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="timestamp">시간순</SelectItem>
                    <SelectItem value="confidence">신뢰도순</SelectItem>
                    <SelectItem value="riskScore">위험도순</SelectItem>
                    <SelectItem value="claimAmount">금액순</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="errors-only"
                    checked={showOnlyErrors}
                    onCheckedChange={setShowOnlyErrors}
                  />
                  <label htmlFor="errors-only" className="text-sm">
                    오류만
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 예측 결과 목록 */}
          <div className="space-y-4">
            {filteredResults.map((result) => (
              <Card key={result.id}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Hash className="w-4 h-4 text-muted-foreground" />
                          <span className="font-medium">{result.caseId}</span>
                          <Badge className={getPredictionColor(result.prediction)}>
                            {getPredictionIcon(result.prediction)}
                            <span className="ml-1">
                              {result.prediction === 'auto_approve' ? '자동승인' :
                               result.prediction === 'manual_review' ? '수동검토' : '거부'}
                            </span>
                          </Badge>
                          <Badge variant="outline">
                            {result.category === 'auto' ? '자동차' :
                             result.category === 'property' ? '재산' : '상해'}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {result.timestamp} | {result.model} | 처리시간: {result.processingTime}분
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline" onClick={() => bookmarkResult(result.id)}>
                          <Bookmark className="w-4 h-4" />
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>예측 결과 상세 정보</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-6">
                              {/* 기본 정보 */}
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <label className="text-sm font-medium">케이스 ID</label>
                                  <div className="text-lg">{result.caseId}</div>
                                </div>
                                <div>
                                  <label className="text-sm font-medium">예측 결과</label>
                                  <div className="flex items-center gap-2">
                                    {getPredictionIcon(result.prediction)}
                                    <span>
                                      {result.prediction === 'auto_approve' ? '자동승인' :
                                       result.prediction === 'manual_review' ? '수동검토' : '거부'}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              {/* 신뢰도 지표 */}
                              <div className="grid grid-cols-3 gap-4">
                                <div className="text-center p-4 bg-muted rounded-lg">
                                  <div className="text-2xl font-bold text-blue-600">
                                    {result.confidence}%
                                  </div>
                                  <div className="text-sm text-muted-foreground">신뢰도</div>
                                </div>
                                <div className="text-center p-4 bg-muted rounded-lg">
                                  <div className="text-2xl font-bold text-orange-600">
                                    {result.riskScore}
                                  </div>
                                  <div className="text-sm text-muted-foreground">위험점수</div>
                                </div>
                                <div className="text-center p-4 bg-muted rounded-lg">
                                  <div className="text-2xl font-bold text-red-600">
                                    {result.fraudProbability}%
                                  </div>
                                  <div className="text-sm text-muted-foreground">사기확률</div>
                                </div>
                              </div>

                              {/* 영향 요소 */}
                              <div>
                                <h4 className="font-medium mb-3">영향 요소 분석</h4>
                                <div className="space-y-3">
                                  {result.factors.map((factor, index) => (
                                    <div key={index} className="space-y-1">
                                      <div className="flex justify-between text-sm">
                                        <span>{factor.name}</span>
                                        <span>{(factor.impact * 100).toFixed(1)}%</span>
                                      </div>
                                      <Progress value={factor.impact * 100} className="h-2" />
                                    </div>
                                  ))}
                                </div>
                              </div>

                              {/* AI 설명 */}
                              <div>
                                <h4 className="font-medium mb-3">AI 결정 설명</h4>
                                <div className="space-y-4">
                                  <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                                    <h5 className="font-medium mb-2">요약</h5>
                                    <p className="text-sm">{result.aiExplanation.summary}</p>
                                  </div>
                                  
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                      <h5 className="font-medium mb-2">주요 판단 근거</h5>
                                      <ul className="space-y-1">
                                        {result.aiExplanation.keyPoints.map((point, index) => (
                                          <li key={index} className="flex items-center gap-2 text-sm">
                                            <CheckCircle className="w-3 h-3 text-green-600" />
                                            {point}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                    
                                    <div>
                                      <h5 className="font-medium mb-2">권장 조치</h5>
                                      <ul className="space-y-1">
                                        {result.aiExplanation.recommendations.map((rec, index) => (
                                          <li key={index} className="flex items-center gap-2 text-sm">
                                            <Target className="w-3 h-3 text-blue-600" />
                                            {rec}
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button size="sm" variant="outline">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* 지표 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">신뢰도</span>
                        <div className={`font-medium ${getConfidenceColor(result.confidence)}`}>
                          {result.confidence}%
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">청구금액</span>
                        <div className="font-medium">₩{result.claimAmount.toLocaleString()}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">예상금액</span>
                        <div className="font-medium">₩{result.estimatedAmount.toLocaleString()}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">처리시간</span>
                        <div className="font-medium">{result.processingTime}분</div>
                      </div>
                    </div>

                    {/* 주요 영향 요소 */}
                    <div>
                      <span className="text-sm text-muted-foreground mb-2 block">주요 영향 요소</span>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {result.factors.slice(0, 4).map((factor, index) => (
                          <div key={index} className="text-center p-2 bg-muted rounded">
                            <div className="text-xs text-muted-foreground">{factor.name}</div>
                            <div className="text-sm font-medium">{(factor.impact * 100).toFixed(0)}%</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 액션 버튼 */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button size="sm" variant="outline">
                        <FileText className="w-4 h-4 mr-1" />
                        보고서
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="w-4 h-4 mr-1" />
                        공유
                      </Button>
                      <Button size="sm" variant="outline">
                        <Flag className="w-4 h-4 mr-1" />
                        피드백
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 성능 분석 */}
        <TabsContent value="performance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 성능 메트릭 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  모델 성능 지표
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceMetrics.map((metric, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{metric.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">
                            {metric.name === '처리속도' ? `${metric.current}분` : `${metric.current}%`}
                          </span>
                          {getTrendIcon(metric.trend)}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress 
                          value={metric.name === '처리속도' ? ((3 - metric.current) / 3) * 100 : metric.current} 
                          className="flex-1 h-2" 
                        />
                        <span className="text-xs text-muted-foreground w-16">
                          목표: {metric.name === '처리속도' ? `${metric.target}분` : `${metric.target}%`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 카테고리별 성능 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5" />
                  카테고리별 성능
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryPerformance}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                      <XAxis 
                        dataKey="category" 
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
                      <Bar dataKey="accuracy" fill="rgb(59, 130, 246)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 신뢰도 분포 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                신뢰도 분포 분석
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={confidenceDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="count"
                      >
                        {confidenceDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={
                            index === 0 ? '#10b981' :
                            index === 1 ? '#3b82f6' :
                            index === 2 ? '#f59e0b' : '#ef4444'
                          } />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {confidenceDistribution.map((dist, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: 
                            index === 0 ? '#10b981' :
                            index === 1 ? '#3b82f6' :
                            index === 2 ? '#f59e0b' : '#ef4444'
                          }}
                        />
                        <span className="font-medium">{dist.range}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{dist.count.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">{dist.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 트렌드 분석 */}
        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChartIcon className="w-5 h-5" />
                성능 트렌드 분석
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceTrend}>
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
                      dataKey="accuracy" 
                      stroke="rgb(59, 130, 246)" 
                      strokeWidth={2}
                      name="정확도"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="precision" 
                      stroke="rgb(34, 197, 94)" 
                      strokeWidth={2}
                      name="정밀도"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="recall" 
                      stroke="rgb(245, 158, 11)" 
                      strokeWidth={2}
                      name="재현율"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="f1" 
                      stroke="rgb(139, 92, 246)" 
                      strokeWidth={2}
                      name="F1-Score"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* 처리 시간 트렌드 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                처리 시간 트렌드
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={performanceTrend}>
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
                    <Area 
                      type="monotone" 
                      dataKey="processing_time" 
                      stroke="rgb(59, 130, 246)" 
                      fill="rgb(59, 130, 246)"
                      fillOpacity={0.3}
                      name="처리시간 (분)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 인사이트 */}
        <TabsContent value="insights" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* 주요 인사이트 카드들 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                  성능 개선점
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <h4 className="font-medium text-green-800 dark:text-green-300">정확도 향상</h4>
                    <p className="text-sm text-green-600 dark:text-green-400">
                      지난 주 대비 정확도가 1.4% 향상되었습니다.
                    </p>
                  </div>
                  <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <h4 className="font-medium text-blue-800 dark:text-blue-300">처리 속도 개선</h4>
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      평균 처리 시간이 0.5분 단축되었습니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  개선 필요 영역
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                    <h4 className="font-medium text-orange-800 dark:text-orange-300">화재 청구 성능</h4>
                    <p className="text-sm text-orange-600 dark:text-orange-400">
                      화재 카테고리에서 89.7%로 다른 영역보다 낮음.
                    </p>
                  </div>
                  <div className="p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <h4 className="font-medium text-yellow-800 dark:text-yellow-300">낮은 신뢰도 케이스</h4>
                    <p className="text-sm text-yellow-600 dark:text-yellow-400">
                      70% 미만 신뢰도 케이스가 12.7% 존재.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  권장 조치사항
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                    <h4 className="font-medium text-purple-800 dark:text-purple-300">모델 재학습</h4>
                    <p className="text-sm text-purple-600 dark:text-purple-400">
                      화재 카테고리 데이터 보강 및 재학습 권장.
                    </p>
                  </div>
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-950/20 rounded-lg">
                    <h4 className="font-medium text-indigo-800 dark:text-indigo-300">임계값 조정</h4>
                    <p className="text-sm text-indigo-600 dark:text-indigo-400">
                      신뢰도 임계값 75%로 상향 조정 검토.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 상세 분석 리포트 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                주간 성능 분석 리포트
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">총 처리 건수</h4>
                    <div className="text-2xl font-bold text-blue-600">2,615건</div>
                    <div className="text-sm text-muted-foreground">전주 대비 +12%</div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">자동 승인율</h4>
                    <div className="text-2xl font-bold text-green-600">72.4%</div>
                    <div className="text-sm text-muted-foreground">전주 대비 +3.1%</div>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2">평균 신뢰도</h4>
                    <div className="text-2xl font-bold text-purple-600">87.6%</div>
                    <div className="text-sm text-muted-foreground">전주 대비 +1.8%</div>
                  </div>
                </div>
                
                <Separator />
                
                <div>
                  <h4 className="font-medium mb-3">주요 발견사항</h4>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span className="text-sm">자동차 청구 카테고리에서 95.2%의 높은 정확도 달성</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5" />
                      <span className="text-sm">평균 처리 시간이 목표 대비 23% 단축</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 text-orange-600 mt-0.5" />
                      <span className="text-sm">화재 관련 케이스에서 추가 학습 데이터 필요</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Info className="w-4 h-4 text-blue-600 mt-0.5" />
                      <span className="text-sm">신뢰도 90% 이상 케이스의 정확도가 99.2%에 달함</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}