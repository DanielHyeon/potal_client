import { useState, useMemo } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, PieChart, Pie, Cell,
  ScatterChart, Scatter, LineChart, Line, AreaChart, Area
} from 'recharts';
import { 
  Brain, Search, Eye, Download, FileText, TrendingUp, AlertTriangle, 
  Shield, Users, Target, BarChart3, PieChart as PieChartIcon, Activity,
  CheckCircle, X, Info, Lightbulb, Star, Zap, Filter, RefreshCw
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// 케이스별 설명 데이터
const caseExplanations = [
  {
    id: 'CASE-2024-15892',
    type: '자동차보험',
    decision: 'auto_approve',
    confidence: 94.6,
    amount: '2,450,000',
    shapValues: [
      { feature: '고객 신용도', value: 0.32, impact: 'positive', description: '우수한 신용 등급 (AAA)' },
      { feature: '사고 이력', value: 0.28, impact: 'positive', description: '최근 3년간 무사고' },
      { feature: '차량 가치', value: 0.18, impact: 'positive', description: '정상 시세 범위 내' },
      { feature: '수리비 적정성', value: 0.15, impact: 'positive', description: '견적서 검증 완료' },
      { feature: '목격자 진술', value: 0.12, impact: 'positive', description: '일관된 사고 경위' },
      { feature: '사고 장소', value: -0.05, impact: 'negative', description: '사고 다발 지역' }
    ],
    riskFactors: ['없음'],
    recommendation: '즉시 승인 권장'
  },
  {
    id: 'CASE-2024-15893',
    type: '화재보험',
    decision: 'manual_review',
    confidence: 67.3,
    amount: '15,800,000',
    shapValues: [
      { feature: '화재 원인', value: -0.45, impact: 'negative', description: '원인 불명확' },
      { feature: '손해 규모', value: -0.28, impact: 'negative', description: '추정액 대비 과다' },
      { feature: '고객 이력', value: 0.22, impact: 'positive', description: '장기 우량 고객' },
      { feature: '증거 자료', value: -0.18, impact: 'negative', description: '제출 서류 불충분' },
      { feature: '신고 시점', value: -0.15, impact: 'negative', description: '발생 후 늦은 신고' },
      { feature: '보험 가입일', value: 0.12, impact: 'positive', description: '충분한 가입 기간' }
    ],
    riskFactors: ['화재 원인 미확인', '과다 손해 추정', '늦은 신고'],
    recommendation: '전문가 검토 후 결정'
  }
];

// 전역 특성 중요도
const globalFeatureImportance = [
  { feature: '고객 신용도', importance: 0.28, category: '고객 정보' },
  { feature: '사고 이력', importance: 0.24, category: '위험 평가' },
  { feature: '손해 규모', importance: 0.18, category: '청구 정보' },
  { feature: '증거 자료', importance: 0.12, category: '서류 검증' },
  { feature: '신고 시점', importance: 0.08, category: '절차 준수' },
  { feature: '보험 기간', importance: 0.06, category: '계약 정보' },
  { feature: '사고 장소', importance: 0.04, category: '환경 요인' }
];

// 모델 카드 데이터
const modelCards = [
  {
    id: 'auto_insurance_v2.1',
    name: '자동차보험 AI 모델',
    version: 'v2.1',
    accuracy: 94.6,
    precision: 92.8,
    recall: 89.4,
    f1Score: 91.1,
    auc: 96.2,
    fairnessMetrics: {
      demographicParity: 0.92,
      equalizedOdds: 0.89,
      equalOpportunity: 0.94,
      calibration: 0.91
    },
    biasAnalysis: {
      age: { score: 0.95, status: 'excellent' },
      gender: { score: 0.92, status: 'good' },
      region: { score: 0.88, status: 'fair' },
      income: { score: 0.94, status: 'excellent' }
    },
    lastUpdated: '2024-12-15',
    trainingData: '2,458,392건',
    deploymentDate: '2024-11-20'
  },
  {
    id: 'fire_insurance_v1.8',
    name: '화재보험 AI 모델',
    version: 'v1.8',
    accuracy: 91.2,
    precision: 88.7,
    recall: 86.3,
    f1Score: 87.5,
    auc: 93.8,
    fairnessMetrics: {
      demographicParity: 0.89,
      equalizedOdds: 0.86,
      equalOpportunity: 0.91,
      calibration: 0.88
    },
    biasAnalysis: {
      age: { score: 0.91, status: 'good' },
      gender: { score: 0.89, status: 'fair' },
      region: { score: 0.85, status: 'needs_improvement' },
      income: { score: 0.92, status: 'good' }
    },
    lastUpdated: '2024-12-10',
    trainingData: '892,547건',
    deploymentDate: '2024-10-15'
  }
];

// 편향성 분석 데이터
const biasAnalysisData = {
  age: [
    { group: '20-30세', approval_rate: 78.2, sample_size: 12450, fairness_score: 0.94 },
    { group: '31-40세', approval_rate: 81.5, sample_size: 18930, fairness_score: 0.96 },
    { group: '41-50세', approval_rate: 79.8, sample_size: 15680, fairness_score: 0.95 },
    { group: '51-60세', approval_rate: 76.3, sample_size: 9820, fairness_score: 0.92 },
    { group: '60세+', approval_rate: 74.1, sample_size: 6740, fairness_score: 0.89 }
  ],
  gender: [
    { group: '남성', approval_rate: 78.9, sample_size: 34520, fairness_score: 0.93 },
    { group: '여성', approval_rate: 79.2, sample_size: 29100, fairness_score: 0.94 }
  ],
  region: [
    { group: '수도권', approval_rate: 82.1, sample_size: 28940, fairness_score: 0.91 },
    { group: '부산/경남', approval_rate: 77.3, sample_size: 12350, fairness_score: 0.88 },
    { group: '대구/경북', approval_rate: 76.8, sample_size: 8920, fairness_score: 0.87 },
    { group: '기타 지역', approval_rate: 75.2, sample_size: 13410, fairness_score: 0.85 }
  ]
};

// 공정성 레이더 차트 데이터
const fairnessRadarData = [
  { metric: '인구통계학적 패리티', auto: 92, fire: 89, ideal: 95 },
  { metric: '등화된 확률', auto: 89, fire: 86, ideal: 95 },
  { metric: '동등한 기회', auto: 94, fire: 91, ideal: 95 },
  { metric: '보정', auto: 91, fire: 88, ideal: 95 },
  { metric: '예측 패리티', auto: 93, fire: 87, ideal: 95 },
  { metric: '개별 공정성', auto: 88, fire: 84, ideal: 95 }
];

export function XAIPage() {
  const [selectedCase, setSelectedCase] = useState(caseExplanations[0]);
  const [selectedModel, setSelectedModel] = useState(modelCards[0]);
  const [selectedBiasCategory, setSelectedBiasCategory] = useState('age');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCases = useMemo(() => {
    return caseExplanations.filter(case_ => 
      case_.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      case_.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const getImpactColor = (impact: string) => {
    return impact === 'positive' ? 'text-green-600' : 'text-red-600';
  };

  const getBiasStatusColor = (status: string) => {
    switch (status) {
      case 'excellent': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'good': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'fair': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'needs_improvement': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getBiasStatusLabel = (status: string) => {
    switch (status) {
      case 'excellent': return '우수';
      case 'good': return '양호';
      case 'fair': return '보통';
      case 'needs_improvement': return '개선필요';
      default: return '알 수 없음';
    }
  };

  const exportExplanation = () => {
    toast.success('설명 보고서가 다운로드되었습니다.');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            설명가능한 AI (XAI)
          </h1>
          <p className="text-muted-foreground">
            AI 의사결정의 투명성과 책임 가능성 분석
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            모델 문서
          </Button>
          <Button variant="outline" onClick={exportExplanation}>
            <Download className="w-4 h-4 mr-2" />
            설명 보고서
          </Button>
          <Button>
            <RefreshCw className="w-4 h-4 mr-2" />
            분석 업데이트
          </Button>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="case-analysis" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="case-analysis">케이스별 설명</TabsTrigger>
          <TabsTrigger value="feature-importance">특성 중요도</TabsTrigger>
          <TabsTrigger value="model-cards">모델 카드</TabsTrigger>
          <TabsTrigger value="bias-analysis">편향성 분석</TabsTrigger>
        </TabsList>

        {/* 케이스별 설명 */}
        <TabsContent value="case-analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 케이스 선택 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  케이스 검색
                </CardTitle>
                <Input 
                  placeholder="케이스 ID 또는 유형으로 검색"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredCases.map((case_) => (
                  <div 
                    key={case_.id}
                    onClick={() => setSelectedCase(case_)}
                    className={`p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedCase.id === case_.id 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm">{case_.id}</span>
                      <Badge className={
                        case_.decision === 'auto_approve' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-orange-100 text-orange-800'
                      }>
                        {case_.decision === 'auto_approve' ? '자동승인' : '수동검토'}
                      </Badge>
                    </div>
                    <div className="text-sm text-muted-foreground">{case_.type}</div>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">신뢰도</span>
                      <span className="text-sm font-medium">{case_.confidence}%</span>
                    </div>
                    <Progress value={case_.confidence} className="h-1 mt-1" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* SHAP 값 분석 */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  SHAP 값 분석 - {selectedCase.id}
                </CardTitle>
                <div className="flex items-center justify-between">
                  <Badge className={
                    selectedCase.decision === 'auto_approve' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-orange-100 text-orange-800'
                  }>
                    {selectedCase.decision === 'auto_approve' ? '자동 승인' : '수동 검토'}
                  </Badge>
                  <div className="text-sm text-muted-foreground">
                    청구액: ₩{selectedCase.amount}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {selectedCase.shapValues.map((shap, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{shap.feature}</span>
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-medium ${getImpactColor(shap.impact)}`}>
                            {shap.value > 0 ? '+' : ''}{(shap.value * 100).toFixed(1)}%
                          </span>
                          <div className={`w-2 h-2 rounded-full ${
                            shap.impact === 'positive' ? 'bg-green-500' : 'bg-red-500'
                          }`} />
                        </div>
                      </div>
                      <div className="relative">
                        <div className="w-full bg-muted h-2 rounded-full">
                          <div 
                            className={`h-2 rounded-full ${
                              shap.impact === 'positive' ? 'bg-green-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${Math.abs(shap.value) * 100}%` }}
                          />
                        </div>
                      </div>
                      <p className="text-xs text-muted-foreground">{shap.description}</p>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <div>
                  <h4 className="font-medium mb-3">위험 요소</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedCase.riskFactors.map((risk, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {risk}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Lightbulb className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">
                      AI 권장사항
                    </span>
                  </div>
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    {selectedCase.recommendation}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 특성 중요도 */}
        <TabsContent value="feature-importance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  전역 특성 중요도
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  모델 전체에서 각 특성이 의사결정에 미치는 영향력
                </p>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={globalFeatureImportance} layout="horizontal">
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                      <XAxis 
                        type="number" 
                        domain={[0, 0.3]}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                      />
                      <YAxis 
                        type="category" 
                        dataKey="feature"
                        width={100}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: 'rgb(100, 116, 139)' }}
                      />
                      <Tooltip 
                        formatter={(value: any) => [`${(value * 100).toFixed(1)}%`, '중요도']}
                        labelFormatter={(label) => `특성: ${label}`}
                      />
                      <Bar dataKey="importance" fill="rgb(59, 130, 246)" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="w-5 h-5" />
                  카테고리별 분포
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  특성 카테고리별 중요도 분포
                </p>
              </CardHeader>
              <CardContent>
                <div className="h-64 mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={globalFeatureImportance}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="importance"
                      >
                        {globalFeatureImportance.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={`hsl(${index * 50}, 70%, 50%)`} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(value: any) => [`${(value * 100).toFixed(1)}%`, '중요도']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="space-y-2">
                  {globalFeatureImportance.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: `hsl(${index * 50}, 70%, 50%)` }}
                        />
                        <span>{item.feature}</span>
                      </div>
                      <span className="font-medium">{(item.importance * 100).toFixed(1)}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 모델 카드 */}
        <TabsContent value="model-cards" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {modelCards.map((model) => (
              <Card key={model.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      {model.name}
                    </CardTitle>
                    <Badge variant="outline">{model.version}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    배포일: {model.deploymentDate} | 학습데이터: {model.trainingData}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* 성능 지표 */}
                  <div>
                    <h4 className="font-medium mb-3">성능 지표</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-2 bg-muted/50 rounded">
                        <div className="text-lg font-bold text-primary">{model.accuracy}%</div>
                        <div className="text-xs text-muted-foreground">정확도</div>
                      </div>
                      <div className="text-center p-2 bg-muted/50 rounded">
                        <div className="text-lg font-bold text-primary">{model.precision}%</div>
                        <div className="text-xs text-muted-foreground">정밀도</div>
                      </div>
                      <div className="text-center p-2 bg-muted/50 rounded">
                        <div className="text-lg font-bold text-primary">{model.recall}%</div>
                        <div className="text-xs text-muted-foreground">재현율</div>
                      </div>
                      <div className="text-center p-2 bg-muted/50 rounded">
                        <div className="text-lg font-bold text-primary">{model.auc}%</div>
                        <div className="text-xs text-muted-foreground">AUC</div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* 공정성 메트릭 */}
                  <div>
                    <h4 className="font-medium mb-3">공정성 메트릭</h4>
                    <div className="space-y-2">
                      {Object.entries(model.fairnessMetrics).map(([metric, score]) => (
                        <div key={metric} className="flex items-center justify-between">
                          <span className="text-sm capitalize">
                            {metric.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{(score * 100).toFixed(0)}%</span>
                            <div className="w-16 h-1 bg-muted rounded-full">
                              <div 
                                className="h-1 bg-primary rounded-full" 
                                style={{ width: `${score * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* 편향성 평가 */}
                  <div>
                    <h4 className="font-medium mb-3">편향성 평가</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {Object.entries(model.biasAnalysis).map(([category, data]) => (
                        <div key={category} className="text-center p-2 border rounded">
                          <div className="text-sm font-medium capitalize">{category}</div>
                          <Badge className={`mt-1 ${getBiasStatusColor(data.status)}`}>
                            {getBiasStatusLabel(data.status)}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 편향성 분석 */}
        <TabsContent value="bias-analysis" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 그룹별 공정성 평가 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  그룹별 공정성 평가
                </CardTitle>
                <Select value={selectedBiasCategory} onValueChange={setSelectedBiasCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="age">연령별</SelectItem>
                    <SelectItem value="gender">성별</SelectItem>
                    <SelectItem value="region">지역별</SelectItem>
                  </SelectContent>
                </Select>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {biasAnalysisData[selectedBiasCategory].map((group, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{group.group}</span>
                        <Badge className={
                          group.fairness_score >= 0.9 
                            ? 'bg-green-100 text-green-800' 
                            : group.fairness_score >= 0.85
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }>
                          공정성: {(group.fairness_score * 100).toFixed(0)}%
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">승인률</span>
                          <div className="font-medium">{group.approval_rate}%</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">표본 크기</span>
                          <div className="font-medium">{group.sample_size.toLocaleString()}</div>
                        </div>
                      </div>
                      <Progress value={group.approval_rate} className="h-1 mt-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 공정성 레이더 차트 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  공정성 지표 종합 분석
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  다양한 공정성 메트릭의 레이더 차트 비교
                </p>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={fairnessRadarData}>
                      <PolarGrid />
                      <PolarAngleAxis 
                        dataKey="metric" 
                        tick={{ fontSize: 10, fill: 'rgb(100, 116, 139)' }}
                      />
                      <PolarRadiusAxis 
                        angle={90} 
                        domain={[0, 100]}
                        tick={{ fontSize: 8, fill: 'rgb(100, 116, 139)' }}
                      />
                      <Radar
                        name="자동차보험"
                        dataKey="auto"
                        stroke="rgb(59, 130, 246)"
                        fill="rgb(59, 130, 246)"
                        fillOpacity={0.2}
                        strokeWidth={2}
                      />
                      <Radar
                        name="화재보험"
                        dataKey="fire"
                        stroke="rgb(239, 68, 68)"
                        fill="rgb(239, 68, 68)"
                        fillOpacity={0.2}
                        strokeWidth={2}
                      />
                      <Radar
                        name="이상적 목표"
                        dataKey="ideal"
                        stroke="rgb(34, 197, 94)"
                        fill="transparent"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                      />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
                
                <div className="flex justify-center gap-4 mt-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span>자동차보험</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>화재보험</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 border-2 border-green-500 rounded"></div>
                    <span>이상적 목표</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 개선 권장사항 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5" />
                편향성 개선 권장사항
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-orange-500" />
                    <span className="font-medium">지역별 편향성</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    일부 지역에서 승인률 격차가 발견되었습니다.
                  </p>
                  <div className="space-y-1 text-xs">
                    <div>• 지역별 데이터 재균형화</div>
                    <div>• 지역 특성 변수 재검토</div>
                    <div>• 추가 학습 데이터 수집</div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <span className="font-medium">연령별 공정성</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    연령별 공정성 지표가 우수한 수준입니다.
                  </p>
                  <div className="space-y-1 text-xs">
                    <div>• 현재 수준 유지</div>
                    <div>• 정기적 모니터링 지속</div>
                    <div>• 베스트 프랙티스 문서화</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}