import { useState, useEffect } from 'react';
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
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { 
  Play, RotateCcw, FileText, TrendingUp, AlertCircle, Zap, Target, 
  Brain, Eye, Settings, CheckCircle, XCircle, Clock, Info, 
  Users, Car, Home, Heart, Shield, DollarSign, Calendar,
  BarChart3, Activity, Lightbulb, Cpu, Database, Network,
  FlaskConical, TestTube, Shuffle, Download, Upload, Share2
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// 시나리오 데이터
const demoScenarios = [
  {
    id: 'auto_normal',
    category: 'auto',
    name: '일반 자동차 사고',
    description: '일반적인 추돌 사고 케이스',
    icon: Car,
    complexity: 'low',
    expectedResult: 'auto_approve',
    data: {
      claimAmount: 2850000,
      customerAge: 35,
      drivingExperience: 15,
      location: '서울시 강남구',
      vehicleAge: 3,
      vehicleValue: 35000000,
      accidentType: '추돌',
      severity: 'minor',
      previousClaims: 0,
      creditScore: 750,
      timeOfAccident: '14:30',
      weatherCondition: '맑음',
      roadCondition: '양호',
      policeReport: true,
      witnessCount: 2
    }
  },
  {
    id: 'auto_suspicious',
    category: 'auto',
    name: '의심스러운 자동차 사고',
    description: '사기 의심 케이스',
    icon: Car,
    complexity: 'high',
    expectedResult: 'manual_review',
    data: {
      claimAmount: 8500000,
      customerAge: 42,
      drivingExperience: 8,
      location: '인천시 중구',
      vehicleAge: 12,
      vehicleValue: 15000000,
      accidentType: '단독사고',
      severity: 'major',
      previousClaims: 3,
      creditScore: 520,
      timeOfAccident: '02:15',
      weatherCondition: '비',
      roadCondition: '불량',
      policeReport: false,
      witnessCount: 0
    }
  },
  {
    id: 'property_fire',
    category: 'property',
    name: '주택 화재',
    description: '전기 합선으로 인한 화재',
    icon: Home,
    complexity: 'medium',
    expectedResult: 'auto_approve',
    data: {
      claimAmount: 15000000,
      customerAge: 45,
      location: '부산시 해운대구',
      propertyAge: 15,
      propertyValue: 450000000,
      fireType: '전기합선',
      damageExtent: '부분손실',
      previousClaims: 0,
      smokeDetector: true,
      fireExtinguisher: true,
      timeOfFire: '03:45',
      responseTime: '12분',
      neighbourReport: true
    }
  },
  {
    id: 'health_surgery',
    category: 'health',
    name: '응급 수술',
    description: '응급실 수술 케이스',
    icon: Heart,
    complexity: 'medium',
    expectedResult: 'auto_approve',
    data: {
      claimAmount: 3200000,
      customerAge: 38,
      location: '서울시 종로구',
      treatmentType: '응급수술',
      hospitalClass: '상급종합',
      hospitalStay: 5,
      surgeryType: '맹장수술',
      doctorGrade: '전문의',
      previousClaims: 1,
      preExistingCondition: false,
      emergencyRoom: true,
      referralLetter: true
    }
  },
  {
    id: 'custom',
    category: 'custom',
    name: '커스텀 시나리오',
    description: '사용자 정의 테스트 케이스',
    icon: TestTube,
    complexity: 'variable',
    expectedResult: 'variable',
    data: {}
  }
];

// AI 모델 정보
const aiModels = [
  {
    id: 'fraud_detection_v3',
    name: 'Fraud Detection v3.2',
    description: '사기 탐지 전문 모델',
    accuracy: 94.6,
    category: 'fraud',
    features: ['행동 패턴 분석', '이상 거래 탐지', '네트워크 분석']
  },
  {
    id: 'damage_assessment_v2',
    name: 'Damage Assessment v2.1',
    description: '손해 평가 모델',
    accuracy: 91.2,
    category: 'assessment',
    features: ['이미지 분석', '비용 예측', '수리 견적']
  },
  {
    id: 'risk_scoring_v4',
    name: 'Risk Scoring v4.0',
    description: '위험도 평가 모델',
    accuracy: 89.8,
    category: 'risk',
    features: ['위험 요소 분석', '확률 계산', '예측 모델링']
  }
];

// 예측 결과 타입
interface PredictionResult {
  decision: 'auto_approve' | 'manual_review' | 'reject';
  confidence: number;
  riskScore: number;
  fraudProbability: number;
  estimatedProcessingTime: number;
  reasons: string[];
  recommendations: string[];
  detailedAnalysis: {
    factors: Array<{ name: string; impact: number; description: string }>;
    riskFactors: string[];
    positiveFactors: string[];
  };
}

export function DemoPage() {
  const [selectedScenario, setSelectedScenario] = useState(demoScenarios[0]);
  const [selectedModel, setSelectedModel] = useState(aiModels[0]);
  const [isRunning, setIsRunning] = useState(false);
  const [predictionResult, setPredictionResult] = useState<PredictionResult | null>(null);
  const [progress, setProgress] = useState(0);
  const [customData, setCustomData] = useState<Record<string, any>>({});
  const [realTimeMode, setRealTimeMode] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true);

  // 실시간 예측 시뮬레이션
  useEffect(() => {
    if (realTimeMode && selectedScenario.id !== 'custom') {
      const interval = setInterval(() => {
        runPrediction(true);
      }, 10000);
      return () => clearInterval(interval);
    }
  }, [realTimeMode, selectedScenario]);

  const runPrediction = async (isRealTime = false) => {
    if (!isRealTime) {
      setIsRunning(true);
      setProgress(0);
      setPredictionResult(null);
    }

    // 진행률 시뮬레이션
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 200);

    // 예측 실행 시뮬레이션
    setTimeout(() => {
      clearInterval(progressInterval);
      setProgress(100);
      
      const result = generatePredictionResult();
      setPredictionResult(result);
      setIsRunning(false);

      if (!isRealTime) {
        toast.success('예측이 완료되었습니다.');
      }
    }, 3000);
  };

  const generatePredictionResult = (): PredictionResult => {
    const data = selectedScenario.id === 'custom' ? customData : selectedScenario.data;
    
    // 시나리오별 예측 결과 생성
    let decision: 'auto_approve' | 'manual_review' | 'reject';
    let confidence: number;
    let riskScore: number;
    let fraudProbability: number;
    
    switch (selectedScenario.id) {
      case 'auto_normal':
        decision = 'auto_approve';
        confidence = 92.5;
        riskScore = 15.2;
        fraudProbability = 3.1;
        break;
      case 'auto_suspicious':
        decision = 'manual_review';
        confidence = 87.3;
        riskScore = 78.5;
        fraudProbability = 76.2;
        break;
      case 'property_fire':
        decision = 'auto_approve';
        confidence = 89.7;
        riskScore = 22.1;
        fraudProbability = 8.3;
        break;
      case 'health_surgery':
        decision = 'auto_approve';
        confidence = 94.2;
        riskScore = 12.8;
        fraudProbability = 2.7;
        break;
      default:
        decision = 'manual_review';
        confidence = 75.0 + Math.random() * 20;
        riskScore = Math.random() * 100;
        fraudProbability = Math.random() * 100;
    }

    return {
      decision,
      confidence,
      riskScore,
      fraudProbability,
      estimatedProcessingTime: 2.3,
      reasons: getDecisionReasons(decision, selectedScenario),
      recommendations: getRecommendations(decision, selectedScenario),
      detailedAnalysis: {
        factors: getAnalysisFactors(selectedScenario),
        riskFactors: getRiskFactors(selectedScenario),
        positiveFactors: getPositiveFactors(selectedScenario)
      }
    };
  };

  const getDecisionReasons = (decision: string, scenario: any): string[] => {
    const baseReasons = {
      auto_approve: [
        '모든 필수 서류가 제출됨',
        '과거 클레임 이력이 양호함',
        '사기 패턴이 감지되지 않음',
        '손해액이 적정 범위 내에 있음'
      ],
      manual_review: [
        '높은 사기 확률이 감지됨',
        '비정상적인 패턴이 발견됨',
        '추가 조사가 필요함',
        '전문가 검토가 권장됨'
      ],
      reject: [
        '명백한 사기 패턴 감지',
        '허위 정보 제공 의심',
        '정책 위반 사항 발견',
        '증빙 자료 부족'
      ]
    };
    return baseReasons[decision] || [];
  };

  const getRecommendations = (decision: string, scenario: any): string[] => {
    const baseRecommendations = {
      auto_approve: [
        '신속한 지급 처리 진행',
        '고객 만족도 조사 실시',
        '케이스 데이터 학습에 활용'
      ],
      manual_review: [
        '전문 조사관 배정',
        '추가 증빙 자료 요청',
        '현장 조사 검토',
        '고객과의 면담 진행'
      ],
      reject: [
        '거부 사유 명확히 전달',
        '법적 검토 진행',
        '재신청 조건 안내'
      ]
    };
    return baseRecommendations[decision] || [];
  };

  const getAnalysisFactors = (scenario: any) => {
    const commonFactors = [
      { name: '클레임 금액', impact: Math.random() * 100, description: '요청된 보상 금액의 적정성' },
      { name: '고객 이력', impact: Math.random() * 100, description: '과거 클레임 및 신용 이력' },
      { name: '사고 정황', impact: Math.random() * 100, description: '사고 발생 상황의 합리성' },
      { name: '증빙 자료', impact: Math.random() * 100, description: '제출된 서류의 완전성' },
      { name: '시간적 요소', impact: Math.random() * 100, description: '신고 시점 및 처리 시간' }
    ];
    return commonFactors;
  };

  const getRiskFactors = (scenario: any): string[] => {
    const factors = {
      auto_suspicious: [
        '다수의 과거 클레임 이력',
        '야간 시간대 사고 발생',
        '목격자 부재',
        '낮은 신용 점수'
      ],
      default: [
        '새로운 고객',
        '고액 클레임',
        '복잡한 사고 정황'
      ]
    };
    return factors[scenario.id] || factors.default;
  };

  const getPositiveFactors = (scenario: any): string[] => {
    const factors = {
      auto_normal: [
        '우수한 신용 점수',
        '장기간 무사고 이력',
        '완전한 증빙 서류',
        '신속한 신고'
      ],
      default: [
        '적정한 클레임 금액',
        '합리적인 사고 정황',
        '협조적인 고객'
      ]
    };
    return factors[scenario.id] || factors.default;
  };

  const resetDemo = () => {
    setPredictionResult(null);
    setProgress(0);
    setCustomData({});
    toast.info('데모가 초기화되었습니다.');
  };

  const exportResults = () => {
    toast.success('결과가 내보내기되었습니다.');
  };

  const getDecisionColor = (decision: string) => {
    switch (decision) {
      case 'auto_approve': return 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300';
      case 'manual_review': return 'text-orange-600 bg-orange-100 dark:bg-orange-900 dark:text-orange-300';
      case 'reject': return 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300';
      default: return 'text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getDecisionIcon = (decision: string) => {
    switch (decision) {
      case 'auto_approve': return <CheckCircle className="w-5 h-5" />;
      case 'manual_review': return <Clock className="w-5 h-5" />;
      case 'reject': return <XCircle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            AI 모델 데모 시스템
          </h1>
          <p className="text-muted-foreground">
            실시간 예측 및 결과 해석 테스트 환경
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <Switch 
              checked={realTimeMode} 
              onCheckedChange={setRealTimeMode}
            />
            <Label>실시간 모드</Label>
          </div>
          <Button variant="outline" onClick={resetDemo}>
            <RotateCcw className="w-4 h-4 mr-2" />
            초기화
          </Button>
          <Button variant="outline" onClick={exportResults}>
            <Download className="w-4 h-4 mr-2" />
            결과 내보내기
          </Button>
          <Button onClick={() => runPrediction()} disabled={isRunning}>
            <Play className="w-4 h-4 mr-2" />
            {isRunning ? '실행 중...' : '예측 실행'}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Configuration */}
        <div className="space-y-6">
          {/* 시나리오 선택 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FlaskConical className="w-5 h-5" />
                테스트 시나리오
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {demoScenarios.map((scenario) => (
                  <div
                    key={scenario.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedScenario.id === scenario.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedScenario(scenario)}
                  >
                    <div className="flex items-start gap-3">
                      <scenario.icon className="w-5 h-5 mt-1 text-primary" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium">{scenario.name}</h4>
                          <Badge variant="outline" className="text-xs">
                            {scenario.complexity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {scenario.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 모델 선택 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                AI 모델 선택
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {aiModels.map((model) => (
                  <div
                    key={model.id}
                    className={`p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedModel.id === model.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedModel(model)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{model.name}</h4>
                      <Badge variant="outline">{model.accuracy}% 정확도</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {model.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {model.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 커스텀 데이터 입력 */}
          {selectedScenario.id === 'custom' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  커스텀 데이터
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label>클레임 금액</Label>
                    <Input
                      type="number"
                      placeholder="예: 2850000"
                      value={customData.claimAmount || ''}
                      onChange={(e) => setCustomData(prev => ({...prev, claimAmount: Number(e.target.value)}))}
                    />
                  </div>
                  <div>
                    <Label>고객 나이</Label>
                    <Input
                      type="number"
                      placeholder="예: 35"
                      value={customData.customerAge || ''}
                      onChange={(e) => setCustomData(prev => ({...prev, customerAge: Number(e.target.value)}))}
                    />
                  </div>
                  <div>
                    <Label>과거 클레임 수</Label>
                    <Slider
                      value={[customData.previousClaims || 0]}
                      onValueChange={(value) => setCustomData(prev => ({...prev, previousClaims: value[0]}))}
                      max={10}
                      step={1}
                      className="w-full"
                    />
                    <div className="text-sm text-muted-foreground mt-1">
                      {customData.previousClaims || 0}건
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Middle Column - Execution & Progress */}
        <div className="space-y-6">
          {/* 실행 상태 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Cpu className="w-5 h-5" />
                예측 실행
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* 선택된 시나리오 정보 */}
                <div className="p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <selectedScenario.icon className="w-4 h-4" />
                    <span className="font-medium">{selectedScenario.name}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    모델: {selectedModel.name}
                  </div>
                </div>

                {/* 진행률 */}
                {isRunning && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>예측 진행률</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="text-xs text-muted-foreground text-center">
                      AI 모델이 데이터를 분석하고 있습니다...
                    </div>
                  </div>
                )}

                {/* 실행 단계 */}
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">처리 단계</h4>
                  {[
                    '데이터 전처리',
                    '특성 추출',
                    '모델 추론',
                    '결과 생성',
                    '해석 생성'
                  ].map((step, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      {progress > (index + 1) * 20 ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : isRunning && progress > index * 20 ? (
                        <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                      )}
                      <span className={progress > (index + 1) * 20 ? 'text-green-600' : ''}>
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 시나리오 데이터 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5" />
                입력 데이터
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(selectedScenario.id === 'custom' ? customData : selectedScenario.data).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">
                      {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
                    </span>
                    <span className="text-sm font-medium">
                      {typeof value === 'number' && key.includes('Amount') 
                        ? `₩${value.toLocaleString()}`
                        : String(value)
                      }
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Results */}
        <div className="space-y-6">
          {predictionResult && (
            <>
              {/* 예측 결과 */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    예측 결과
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* 결정 */}
                    <div className="text-center">
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg ${getDecisionColor(predictionResult.decision)}`}>
                        {getDecisionIcon(predictionResult.decision)}
                        <span className="font-medium">
                          {predictionResult.decision === 'auto_approve' ? '자동 승인' :
                           predictionResult.decision === 'manual_review' ? '수동 검토' : '거부'}
                        </span>
                      </div>
                    </div>

                    {/* 주요 지표 */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">
                          {predictionResult.confidence.toFixed(1)}%
                        </div>
                        <div className="text-sm text-muted-foreground">신뢰도</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">
                          {predictionResult.riskScore.toFixed(1)}
                        </div>
                        <div className="text-sm text-muted-foreground">위험 점수</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-red-600">
                          {predictionResult.fraudProbability.toFixed(1)}%
                        </div>
                        <div className="text-sm text-muted-foreground">사기 확률</div>
                      </div>
                      <div className="text-center p-3 bg-muted rounded-lg">
                        <div className="text-2xl font-bold text-green-600">
                          {predictionResult.estimatedProcessingTime}분
                        </div>
                        <div className="text-sm text-muted-foreground">처리 시간</div>
                      </div>
                    </div>

                    {/* 결정 이유 */}
                    <div>
                      <h4 className="font-medium mb-2">결정 이유</h4>
                      <div className="space-y-1">
                        {predictionResult.reasons.map((reason, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-3 h-3 text-green-600" />
                            <span>{reason}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 권장 사항 */}
                    <div>
                      <h4 className="font-medium mb-2">권장 사항</h4>
                      <div className="space-y-1">
                        {predictionResult.recommendations.map((rec, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <Lightbulb className="w-3 h-3 text-yellow-600" />
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 상세 분석 */}
              {showExplanation && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5" />
                      상세 분석
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="factors" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="factors">영향 요소</TabsTrigger>
                        <TabsTrigger value="risk">위험 요소</TabsTrigger>
                        <TabsTrigger value="positive">긍정 요소</TabsTrigger>
                      </TabsList>

                      <TabsContent value="factors" className="space-y-3">
                        {predictionResult.detailedAnalysis.factors.map((factor, index) => (
                          <div key={index} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>{factor.name}</span>
                              <span>{factor.impact.toFixed(1)}%</span>
                            </div>
                            <Progress value={factor.impact} className="h-2" />
                            <p className="text-xs text-muted-foreground">
                              {factor.description}
                            </p>
                          </div>
                        ))}
                      </TabsContent>

                      <TabsContent value="risk" className="space-y-2">
                        {predictionResult.detailedAnalysis.riskFactors.map((factor, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <AlertCircle className="w-3 h-3 text-red-600" />
                            <span>{factor}</span>
                          </div>
                        ))}
                      </TabsContent>

                      <TabsContent value="positive" className="space-y-2">
                        {predictionResult.detailedAnalysis.positiveFactors.map((factor, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-3 h-3 text-green-600" />
                            <span>{factor}</span>
                          </div>
                        ))}
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {/* 설명 토글 */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">상세 해석 표시</h4>
                  <p className="text-sm text-muted-foreground">
                    AI 모델의 결정 과정을 자세히 보여줍니다
                  </p>
                </div>
                <Switch 
                  checked={showExplanation}
                  onCheckedChange={setShowExplanation}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Section - Analytics */}
      {predictionResult && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              성능 분석
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* 요소별 영향도 차트 */}
              <div className="h-80">
                <h4 className="font-medium mb-4">요소별 영향도</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={predictionResult.detailedAnalysis.factors}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 10, fill: 'rgb(100, 116, 139)' }}
                      angle={-45}
                      textAnchor="end"
                      height={60}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                    />
                    <Tooltip />
                    <Bar dataKey="impact" fill="rgb(59, 130, 246)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* 레이더 차트 */}
              <div className="h-80">
                <h4 className="font-medium mb-4">종합 평가</h4>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={[
                    { subject: '신뢰도', value: predictionResult.confidence },
                    { subject: '처리속도', value: 95 },
                    { subject: '정확성', value: selectedModel.accuracy },
                    { subject: '안전성', value: 100 - predictionResult.riskScore },
                    { subject: '효율성', value: 90 }
                  ]}>
                    <PolarGrid stroke="rgba(148, 163, 184, 0.2)" />
                    <PolarAngleAxis tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }} />
                    <PolarRadiusAxis 
                      angle={0} 
                      domain={[0, 100]}
                      tick={{ fontSize: 10, fill: 'rgb(100, 116, 139)' }}
                    />
                    <Radar 
                      name="성능" 
                      dataKey="value" 
                      stroke="rgb(59, 130, 246)" 
                      fill="rgb(59, 130, 246)" 
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}