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
import { Switch } from './ui/switch';
import { Checkbox } from './ui/checkbox';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { 
  Shield, AlertTriangle, CheckCircle, Clock, X, Search, Filter, FileText,
  Users, Target, TrendingUp, TrendingDown, Activity, Settings, 
  BookOpen, Calendar, Building, Briefcase, Scale, Eye, Download,
  UserCheck, AlertCircle, Info, CheckCircle2, XCircle, PlayCircle
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// MRM 체크리스트 데이터 - 금융감독원 가이드라인 준수
const mrmChecklist = [
  {
    category: 'development',
    name: '모델 개발',
    items: [
      {
        id: 'dev_001',
        title: '모델 개발 계획서 작성',
        description: '모델의 목적, 용도, 한계 등을 명시한 개발 계획서',
        status: 'completed',
        riskLevel: 'medium',
        assignee: '김데이터',
        dueDate: '2024-11-15',
        completedDate: '2024-11-10',
        compliance: 'FSS 가이드라인 2.1'
      },
      {
        id: 'dev_002',
        title: '데이터 품질 검증',
        description: '학습 데이터의 완정성, 정확성, 일관성 검증',
        status: 'in_progress',
        riskLevel: 'high',
        assignee: '박데이터',
        dueDate: '2024-12-20',
        progress: 75,
        compliance: 'FSS 가이드라인 2.2'
      },
      {
        id: 'dev_003',
        title: '모델 설계 문서화',
        description: '모델 구조, 알고리즘, 가정사항 등 상세 문서화',
        status: 'pending',
        riskLevel: 'medium',
        assignee: '이모델',
        dueDate: '2024-12-25',
        compliance: 'FSS 가이드라인 2.3'
      },
      {
        id: 'dev_004',
        title: '편향성 분석',
        description: '학습 데이터 및 모델 결과의 편향성 분석',
        status: 'in_progress',
        riskLevel: 'high',
        assignee: '최AI',
        dueDate: '2024-12-22',
        progress: 45,
        compliance: 'FSS 가이드라인 2.4'
      }
    ]
  },
  {
    category: 'validation',
    name: '모델 검증',
    items: [
      {
        id: 'val_001',
        title: '모델 성능 검증',
        description: '백테스팅, 스트레스 테스트를 통한 성능 검증',
        status: 'completed',
        riskLevel: 'high',
        assignee: '정검증',
        dueDate: '2024-11-30',
        completedDate: '2024-11-25',
        compliance: 'FSS 가이드라인 3.1'
      },
      {
        id: 'val_002',
        title: '독립적 검증',
        description: '개발팀과 독립된 팀의 모델 검증',
        status: 'in_progress',
        riskLevel: 'high',
        assignee: '강독립',
        dueDate: '2024-12-15',
        progress: 60,
        compliance: 'FSS 가이드라인 3.2'
      },
      {
        id: 'val_003',
        title: '민감도 분석',
        description: '입력 변수 변화에 따른 모델 결과 민감도 분석',
        status: 'pending',
        riskLevel: 'medium',
        assignee: '윤민감',
        dueDate: '2024-12-30',
        compliance: 'FSS 가이드라인 3.3'
      }
    ]
  },
  {
    category: 'approval',
    name: '모델 승인',
    items: [
      {
        id: 'app_001',
        title: '모델 승인 위원회 검토',
        description: '모델 승인 위원회의 공식 검토 및 승인',
        status: 'pending',
        riskLevel: 'critical',
        assignee: '모델위원회',
        dueDate: '2025-01-05',
        compliance: 'FSS 가이드라인 4.1'
      },
      {
        id: 'app_002',
        title: '승인 문서 작성',
        description: '모델 사용 승인서 및 관련 문서 작성',
        status: 'pending',
        riskLevel: 'medium',
        assignee: '문서팀',
        dueDate: '2025-01-10',
        compliance: 'FSS 가이드라인 4.2'
      },
      {
        id: 'app_003',
        title: '운영 가이드라인 수립',
        description: '모델 운영 시 준수사항 및 한계 명시',
        status: 'pending',
        riskLevel: 'medium',
        assignee: '운영팀',
        dueDate: '2025-01-15',
        compliance: 'FSS 가이드라인 4.3'
      }
    ]
  },
  {
    category: 'operation',
    name: '모델 운영',
    items: [
      {
        id: 'op_001',
        title: '모델 성능 모니터링',
        description: '운영 중 모델 성능 지속적 모니터링',
        status: 'in_progress',
        riskLevel: 'high',
        assignee: '모니터링팀',
        dueDate: '지속적',
        progress: 90,
        compliance: 'FSS 가이드라인 5.1'
      },
      {
        id: 'op_002',
        title: '모델 변경 관리',
        description: '모델 변경 시 변경관리 프로세스 준수',
        status: 'completed',
        riskLevel: 'medium',
        assignee: '변경관리팀',
        dueDate: '2024-12-01',
        completedDate: '2024-11-28',
        compliance: 'FSS 가이드라인 5.2'
      },
      {
        id: 'op_003',
        title: '정기 재검증',
        description: '연간 정기 재검증 실시',
        status: 'pending',
        riskLevel: 'high',
        assignee: '재검증팀',
        dueDate: '2025-03-31',
        compliance: 'FSS 가이드라인 5.3'
      }
    ]
  }
];

// 위험도 평가 데이터
const riskAssessment = [
  {
    category: '모델 위험',
    risks: [
      { name: '데이터 편향', level: 'high', probability: 0.7, impact: 'high', mitigation: '편향성 분석 강화' },
      { name: '과적합', level: 'medium', probability: 0.5, impact: 'medium', mitigation: '교차검증 적용' },
      { name: '개념 드리프트', level: 'high', probability: 0.6, impact: 'high', mitigation: '지속적 모니터링' }
    ]
  },
  {
    category: '운영 위험',
    risks: [
      { name: '시스템 장애', level: 'medium', probability: 0.3, impact: 'high', mitigation: '이중화 구성' },
      { name: '데이터 품질 저하', level: 'high', probability: 0.4, impact: 'high', mitigation: '실시간 검증' },
      { name: '인적 오류', level: 'medium', probability: 0.4, impact: 'medium', mitigation: '교육 강화' }
    ]
  },
  {
    category: '규제 위험',
    risks: [
      { name: '가이드라인 미준수', level: 'critical', probability: 0.2, impact: 'critical', mitigation: '컴플라이언스 점검' },
      { name: '문서 부족', level: 'medium', probability: 0.3, impact: 'medium', mitigation: '문서화 강화' },
      { name: '승인 지연', level: 'low', probability: 0.2, impact: 'low', mitigation: '사전 준비' }
    ]
  }
];

// 진행 상황 통계
const progressStats = {
  development: { completed: 1, in_progress: 2, pending: 1, total: 4 },
  validation: { completed: 1, in_progress: 1, pending: 1, total: 3 },
  approval: { completed: 0, in_progress: 0, pending: 3, total: 3 },
  operation: { completed: 1, in_progress: 1, pending: 1, total: 3 }
};

// 컴플라이언스 대시보드 데이터
const complianceData = [
  { category: '개발 단계', compliance: 75, total: 4, completed: 3 },
  { category: '검증 단계', compliance: 67, total: 3, completed: 2 },
  { category: '승인 단계', compliance: 0, total: 3, completed: 0 },
  { category: '운영 단계', compliance: 67, total: 3, completed: 2 }
];

export function MRMPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRiskLevel, setSelectedRiskLevel] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCompletedOnly, setShowCompletedOnly] = useState(false);

  const filteredItems = useMemo(() => {
    return mrmChecklist.map(category => ({
      ...category,
      items: category.items.filter(item => {
        const matchesCategory = selectedCategory === 'all' || category.category === selectedCategory;
        const matchesRisk = selectedRiskLevel === 'all' || item.riskLevel === selectedRiskLevel;
        const matchesSearch = searchQuery === '' || 
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = !showCompletedOnly || item.status === 'completed';
        
        return matchesCategory && matchesRisk && matchesSearch && matchesStatus;
      })
    })).filter(category => category.items.length > 0);
  }, [selectedCategory, selectedRiskLevel, searchQuery, showCompletedOnly]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'in_progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'pending': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'in_progress': return <Clock className="w-4 h-4 text-blue-600" />;
      case 'pending': return <AlertCircle className="w-4 h-4 text-orange-600" />;
      default: return <X className="w-4 h-4 text-gray-600" />;
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-red-400 text-white';
      case 'medium': return 'bg-orange-400 text-white';
      case 'low': return 'bg-green-400 text-white';
      default: return 'bg-gray-400 text-white';
    }
  };

  const updateItemStatus = (categoryIndex: number, itemIndex: number, newStatus: string) => {
    toast.success(`체크리스트 항목이 ${newStatus === 'completed' ? '완료' : '업데이트'}되었습니다.`);
  };

  const exportReport = () => {
    toast.success('MRM 보고서가 다운로드되었습니다.');
  };

  const totalProgress = useMemo(() => {
    const allItems = mrmChecklist.flatMap(cat => cat.items);
    const completed = allItems.filter(item => item.status === 'completed').length;
    return Math.round((completed / allItems.length) * 100);
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            모델 위험 관리 (MRM)
          </h1>
          <p className="text-muted-foreground">
            금융감독원 MRM 가이드라인 준수 체계
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            MRM 정책
          </Button>
          <Button variant="outline" onClick={exportReport}>
            <Download className="w-4 h-4 mr-2" />
            보고서 다운로드
          </Button>
          <Button>
            <Shield className="w-4 h-4 mr-2" />
            위험 평가 실행
          </Button>
        </div>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="checklist" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="checklist">MRM 체크리스트</TabsTrigger>
          <TabsTrigger value="risk-assessment">위험도 평가</TabsTrigger>
          <TabsTrigger value="progress">진행 상황</TabsTrigger>
          <TabsTrigger value="compliance">규제 준수</TabsTrigger>
        </TabsList>

        {/* MRM 체크리스트 */}
        <TabsContent value="checklist" className="space-y-6">
          {/* 전체 진행률 */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  전체 MRM 진행률
                </CardTitle>
                <Badge className="bg-blue-100 text-blue-800">
                  {totalProgress}% 완료
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Progress value={totalProgress} className="h-3 mb-4" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {Object.entries(progressStats).map(([key, stats]) => (
                  <div key={key} className="p-3 border rounded-lg">
                    <div className="text-lg font-bold">{stats.completed}/{stats.total}</div>
                    <div className="text-sm text-muted-foreground capitalize">
                      {key === 'development' ? '개발' :
                       key === 'validation' ? '검증' :
                       key === 'approval' ? '승인' : '운영'}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 필터 및 검색 */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <Input
                    placeholder="체크리스트 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="카테고리 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 단계</SelectItem>
                    <SelectItem value="development">개발</SelectItem>
                    <SelectItem value="validation">검증</SelectItem>
                    <SelectItem value="approval">승인</SelectItem>
                    <SelectItem value="operation">운영</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedRiskLevel} onValueChange={setSelectedRiskLevel}>
                  <SelectTrigger>
                    <SelectValue placeholder="위험도 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 위험도</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="completed-only"
                    checked={showCompletedOnly}
                    onCheckedChange={setShowCompletedOnly}
                  />
                  <label htmlFor="completed-only" className="text-sm">
                    완료 항목만
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 체크리스트 항목들 */}
          <div className="space-y-6">
            {filteredItems.map((category, categoryIndex) => (
              <Card key={category.category}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5" />
                    {category.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {category.items.map((item, itemIndex) => (
                      <div key={item.id} className="p-4 border rounded-lg space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              {getStatusIcon(item.status)}
                              <h4 className="font-medium">{item.title}</h4>
                              <Badge className={getRiskLevelColor(item.riskLevel)}>
                                {item.riskLevel.toUpperCase()}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">
                              {item.description}
                            </p>
                            <div className="text-xs text-muted-foreground">
                              규제 근거: {item.compliance}
                            </div>
                          </div>
                          <Badge className={getStatusColor(item.status)}>
                            {item.status === 'completed' ? '완료' :
                             item.status === 'in_progress' ? '진행중' : '대기'}
                          </Badge>
                        </div>

                        {item.status === 'in_progress' && item.progress && (
                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>진행률</span>
                              <span>{item.progress}%</span>
                            </div>
                            <Progress value={item.progress} className="h-2" />
                          </div>
                        )}

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                          <div>
                            <span className="text-muted-foreground">담당자</span>
                            <div className="font-medium">{item.assignee}</div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">마감일</span>
                            <div className="font-medium">{item.dueDate}</div>
                          </div>
                          {item.completedDate && (
                            <div>
                              <span className="text-muted-foreground">완료일</span>
                              <div className="font-medium">{item.completedDate}</div>
                            </div>
                          )}
                        </div>

                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateItemStatus(categoryIndex, itemIndex, 'completed')}
                          >
                            <CheckCircle2 className="w-4 h-4 mr-1" />
                            완료 처리
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-1" />
                            상세보기
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 위험도 평가 */}
        <TabsContent value="risk-assessment" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {riskAssessment.map((assessment, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    {assessment.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {assessment.risks.map((risk, riskIndex) => (
                      <div key={riskIndex} className="p-3 border rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium">{risk.name}</h4>
                          <Badge className={getRiskLevelColor(risk.level)}>
                            {risk.level.toUpperCase()}
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">발생 확률</span>
                            <span>{(risk.probability * 100).toFixed(0)}%</span>
                          </div>
                          <Progress value={risk.probability * 100} className="h-1" />
                          <div className="text-muted-foreground">
                            영향도: {risk.impact}
                          </div>
                          <div className="p-2 bg-muted rounded text-xs">
                            <strong>완화방안:</strong> {risk.mitigation}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 위험도 매트릭스 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                위험도 매트릭스
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-5 gap-2 mb-4">
                <div></div>
                <div className="text-center text-sm font-medium">낮음</div>
                <div className="text-center text-sm font-medium">보통</div>
                <div className="text-center text-sm font-medium">높음</div>
                <div className="text-center text-sm font-medium">매우높음</div>
                
                <div className="text-sm font-medium">높은영향</div>
                <div className="bg-yellow-300 p-2 text-center text-xs">중간</div>
                <div className="bg-orange-400 p-2 text-center text-xs">높음</div>
                <div className="bg-red-500 p-2 text-center text-xs text-white">위험</div>
                <div className="bg-red-700 p-2 text-center text-xs text-white">위험</div>
                
                <div className="text-sm font-medium">보통영향</div>
                <div className="bg-green-300 p-2 text-center text-xs">낮음</div>
                <div className="bg-yellow-300 p-2 text-center text-xs">중간</div>
                <div className="bg-orange-400 p-2 text-center text-xs">높음</div>
                <div className="bg-red-500 p-2 text-center text-xs text-white">위험</div>
                
                <div className="text-sm font-medium">낮은영향</div>
                <div className="bg-green-200 p-2 text-center text-xs">낮음</div>
                <div className="bg-green-300 p-2 text-center text-xs">낮음</div>
                <div className="bg-yellow-300 p-2 text-center text-xs">중간</div>
                <div className="bg-orange-400 p-2 text-center text-xs">높음</div>
              </div>
              <div className="text-xs text-muted-foreground">
                현재 식별된 위험들이 위험도 매트릭스에 따라 분류되어 있습니다.
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 진행 상황 */}
        <TabsContent value="progress" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 단계별 진행률 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  단계별 진행률
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={Object.entries(progressStats).map(([key, stats]) => ({
                      stage: key === 'development' ? '개발' :
                             key === 'validation' ? '검증' :
                             key === 'approval' ? '승인' : '운영',
                      completed: stats.completed,
                      in_progress: stats.in_progress,
                      pending: stats.pending
                    }))}>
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
                      <Tooltip />
                      <Bar dataKey="completed" stackId="a" fill="rgb(34, 197, 94)" name="완료" />
                      <Bar dataKey="in_progress" stackId="a" fill="rgb(59, 130, 246)" name="진행중" />
                      <Bar dataKey="pending" stackId="a" fill="rgb(245, 158, 11)" name="대기" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* 담당자별 업무 현황 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  담당자별 업무 현황
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { name: '김데이터', completed: 2, pending: 1, overdue: 0 },
                    { name: '박데이터', completed: 1, pending: 2, overdue: 1 },
                    { name: '이모델', completed: 0, pending: 3, overdue: 0 },
                    { name: '최AI', completed: 1, pending: 1, overdue: 0 },
                    { name: '정검증', completed: 2, pending: 0, overdue: 0 }
                  ].map((person, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <UserCheck className="w-4 h-4" />
                          <span className="font-medium">{person.name}</span>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          총 {person.completed + person.pending + person.overdue}건
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-center">
                        <div className="p-2 bg-green-50 rounded">
                          <div className="text-sm font-bold text-green-700">{person.completed}</div>
                          <div className="text-xs text-green-600">완료</div>
                        </div>
                        <div className="p-2 bg-orange-50 rounded">
                          <div className="text-sm font-bold text-orange-700">{person.pending}</div>
                          <div className="text-xs text-orange-600">진행중</div>
                        </div>
                        <div className="p-2 bg-red-50 rounded">
                          <div className="text-sm font-bold text-red-700">{person.overdue}</div>
                          <div className="text-xs text-red-600">지연</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 마일스톤 타임라인 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                MRM 마일스톤 타임라인
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: '2024-11-30', title: '모델 개발 완료', status: 'completed' },
                  { date: '2024-12-15', title: '독립적 검증 완료', status: 'in_progress' },
                  { date: '2024-12-31', title: '모든 검증 완료', status: 'pending' },
                  { date: '2025-01-15', title: '모델 승인 위원회 승인', status: 'pending' },
                  { date: '2025-02-01', title: '운영 환경 배포', status: 'pending' }
                ].map((milestone, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${
                      milestone.status === 'completed' ? 'bg-green-500' :
                      milestone.status === 'in_progress' ? 'bg-blue-500' : 'bg-gray-300'
                    }`} />
                    <div className="flex-1">
                      <div className="font-medium">{milestone.title}</div>
                      <div className="text-sm text-muted-foreground">{milestone.date}</div>
                    </div>
                    <Badge className={getStatusColor(milestone.status)}>
                      {milestone.status === 'completed' ? '완료' :
                       milestone.status === 'in_progress' ? '진행중' : '예정'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 규제 준수 */}
        <TabsContent value="compliance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 컴플라이언스 현황 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="w-5 h-5" />
                  FSS 가이드라인 준수 현황
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={complianceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                      <XAxis 
                        dataKey="category" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 11, fill: 'rgb(100, 116, 139)' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                      />
                      <Tooltip 
                        formatter={(value: any) => [`${value}%`, '준수율']}
                      />
                      <Bar dataKey="compliance" fill="rgb(59, 130, 246)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* 규제 요구사항 체크리스트 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  핵심 규제 요구사항
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { requirement: '모델 개발 정책 수립', status: 'completed', reference: 'FSS 2.1' },
                    { requirement: '독립적 검증 체계 구축', status: 'in_progress', reference: 'FSS 3.2' },
                    { requirement: '모델 승인 위원회 운영', status: 'pending', reference: 'FSS 4.1' },
                    { requirement: '모델 성능 모니터링', status: 'in_progress', reference: 'FSS 5.1' },
                    { requirement: '정기 재검증 실시', status: 'pending', reference: 'FSS 5.3' },
                    { requirement: '모델 변경관리 프로세스', status: 'completed', reference: 'FSS 5.2' }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(item.status)}
                        <div>
                          <div className="font-medium text-sm">{item.requirement}</div>
                          <div className="text-xs text-muted-foreground">{item.reference}</div>
                        </div>
                      </div>
                      <Badge className={getStatusColor(item.status)}>
                        {item.status === 'completed' ? '완료' :
                         item.status === 'in_progress' ? '진행' : '대기'}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 감사 대비 체크리스트 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                감사 대비 체크리스트
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { category: '문서화', items: ['모델 개발 문서', '검증 보고서', '승인 기록', '변경 이력'], completion: 75 },
                  { category: '거버넌스', items: ['정책 수립', '조직 구성', '역할 정의', '책임 체계'], completion: 85 },
                  { category: '모니터링', items: ['성능 추적', '예외 처리', '보고 체계', '개선 조치'], completion: 60 }
                ].map((section, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{section.category}</h4>
                      <Badge className="bg-blue-100 text-blue-800">
                        {section.completion}%
                      </Badge>
                    </div>
                    <Progress value={section.completion} className="h-2 mb-3" />
                    <div className="space-y-1">
                      {section.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span>{item}</span>
                        </div>
                      ))}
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