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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts';
import { 
  FileText, Plus, Search, Filter, MoreHorizontal, Clock, CheckCircle, 
  XCircle, AlertTriangle, Eye, Edit, MessageSquare, Users, Calendar,
  Activity, TrendingUp, Target, GitBranch, Zap, Shield, Settings,
  ArrowRight, ArrowUp, ArrowDown, Minus, Send, ThumbsUp, ThumbsDown,
  BookOpen, Download, Upload, Bell, Flag, Hash, Globe
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// RFC 데이터
const rfcData = [
  {
    id: 'RFC-2024-001',
    title: 'AI 모델 v3.2 배포',
    description: '새로운 사기 탐지 모델 배포를 위한 시스템 변경',
    category: 'model_deployment',
    status: 'approved',
    priority: 'high',
    submitter: '김AI',
    assignee: '박시스템',
    approver: '이CTO',
    createDate: '2024-12-10',
    updateDate: '2024-12-15',
    targetDate: '2024-12-20',
    implementationDate: '2024-12-18',
    affectedSystems: ['AI Engine', 'Claims Processing', 'Risk Assessment'],
    riskLevel: 'medium',
    businessImpact: 'high',
    technicalComplexity: 'high',
    rollbackPlan: true,
    testPlan: true,
    estimatedDuration: '4시간',
    downtime: '2시간',
    currentStage: 'implementation',
    approvalHistory: [
      { approver: '박팀장', decision: 'approved', date: '2024-12-12', comments: '기술적 검토 완료' },
      { approver: '최보안', decision: 'approved', date: '2024-12-13', comments: '보안 검토 통과' },
      { approver: '이CTO', decision: 'approved', date: '2024-12-15', comments: '최종 승인' }
    ],
    impactAnalysis: {
      performance: { current: 85, expected: 92, risk: 'low' },
      security: { current: 90, expected: 95, risk: 'low' },
      availability: { current: 99.9, expected: 99.8, risk: 'medium' },
      cost: { implementation: 5000000, maintenance: 1000000, savings: 15000000 }
    }
  },
  {
    id: 'RFC-2024-002',
    title: '데이터베이스 스키마 변경',
    description: '새로운 고객 분류 체계 도입을 위한 DB 스키마 변경',
    category: 'infrastructure',
    status: 'in_review',
    priority: 'medium',
    submitter: '정데이터',
    assignee: '강DBA',
    approver: null,
    createDate: '2024-12-12',
    updateDate: '2024-12-16',
    targetDate: '2024-12-25',
    implementationDate: null,
    affectedSystems: ['Customer DB', 'Analytics Platform', 'Reporting System'],
    riskLevel: 'high',
    businessImpact: 'medium',
    technicalComplexity: 'high',
    rollbackPlan: true,
    testPlan: false,
    estimatedDuration: '6시간',
    downtime: '1시간',
    currentStage: 'technical_review',
    approvalHistory: [
      { approver: '강DBA', decision: 'pending', date: '2024-12-16', comments: '기술적 검토 진행 중' }
    ],
    impactAnalysis: {
      performance: { current: 88, expected: 85, risk: 'medium' },
      security: { current: 92, expected: 92, risk: 'low' },
      availability: { current: 99.9, expected: 99.7, risk: 'high' },
      cost: { implementation: 8000000, maintenance: 2000000, savings: 12000000 }
    }
  },
  {
    id: 'RFC-2024-003',
    title: '보안 패치 긴급 적용',
    description: 'CVE-2024-XXXX 보안 취약점 해결을 위한 긴급 패치',
    category: 'security',
    status: 'draft',
    priority: 'critical',
    submitter: '윤보안',
    assignee: '서인프라',
    approver: null,
    createDate: '2024-12-16',
    updateDate: '2024-12-16',
    targetDate: '2024-12-17',
    implementationDate: null,
    affectedSystems: ['Web Server', 'API Gateway', 'Load Balancer'],
    riskLevel: 'critical',
    businessImpact: 'critical',
    technicalComplexity: 'medium',
    rollbackPlan: true,
    testPlan: true,
    estimatedDuration: '2시간',
    downtime: '30분',
    currentStage: 'draft',
    approvalHistory: [],
    impactAnalysis: {
      performance: { current: 87, expected: 87, risk: 'low' },
      security: { current: 70, expected: 95, risk: 'critical' },
      availability: { current: 99.9, expected: 99.8, risk: 'low' },
      cost: { implementation: 2000000, maintenance: 500000, savings: 50000000 }
    }
  },
  {
    id: 'RFC-2024-004',
    title: 'API 버전 v2.0 업그레이드',
    description: 'REST API 새 버전 출시 및 기존 버전 deprecation',
    category: 'api_change',
    status: 'rejected',
    priority: 'low',
    submitter: '조API',
    assignee: '한개발',
    approver: '이CTO',
    createDate: '2024-12-05',
    updateDate: '2024-12-14',
    targetDate: '2024-12-30',
    implementationDate: null,
    affectedSystems: ['API Gateway', 'Client Applications', 'Documentation'],
    riskLevel: 'medium',
    businessImpact: 'low',
    technicalComplexity: 'medium',
    rollbackPlan: false,
    testPlan: true,
    estimatedDuration: '8시간',
    downtime: '0시간',
    currentStage: 'rejected',
    approvalHistory: [
      { approver: '한개발', decision: 'approved', date: '2024-12-08', comments: '기술적으로 문제없음' },
      { approver: '이CTO', decision: 'rejected', date: '2024-12-14', comments: '비즈니스 우선순위 낮음' }
    ],
    impactAnalysis: {
      performance: { current: 89, expected: 91, risk: 'low' },
      security: { current: 88, expected: 90, risk: 'low' },
      availability: { current: 99.9, expected: 99.9, risk: 'low' },
      cost: { implementation: 12000000, maintenance: 3000000, savings: 8000000 }
    }
  }
];

// 승인 워크플로우 단계
const workflowStages = [
  { id: 'draft', name: '초안', icon: Edit, color: 'gray' },
  { id: 'technical_review', name: '기술 검토', icon: Settings, color: 'blue' },
  { id: 'security_review', name: '보안 검토', icon: Shield, color: 'orange' },
  { id: 'business_approval', name: '비즈니스 승인', icon: Users, color: 'purple' },
  { id: 'final_approval', name: '최종 승인', icon: CheckCircle, color: 'green' },
  { id: 'implementation', name: '구현', icon: Zap, color: 'yellow' },
  { id: 'completed', name: '완료', icon: Flag, color: 'green' }
];

// 통계 데이터
const rfcStats = [
  { name: '총 RFC', value: rfcData.length, change: '+2', trend: 'up' },
  { name: '진행 중', value: rfcData.filter(r => ['draft', 'in_review', 'approved'].includes(r.status)).length, change: '+1', trend: 'up' },
  { name: '평균 처리시간', value: '5.2일', change: '-0.8일', trend: 'down' },
  { name: '승인율', value: '75%', change: '+5%', trend: 'up' }
];

// 우선순위별 분포
const priorityDistribution = [
  { name: 'Critical', value: rfcData.filter(r => r.priority === 'critical').length, color: '#ef4444' },
  { name: 'High', value: rfcData.filter(r => r.priority === 'high').length, color: '#f59e0b' },
  { name: 'Medium', value: rfcData.filter(r => r.priority === 'medium').length, color: '#3b82f6' },
  { name: 'Low', value: rfcData.filter(r => r.priority === 'low').length, color: '#10b981' }
];

// 월별 RFC 트렌드
const monthlyTrend = [
  { month: '8월', submitted: 12, approved: 8, rejected: 2, pending: 2 },
  { month: '9월', submitted: 15, approved: 11, rejected: 1, pending: 3 },
  { month: '10월', submitted: 18, approved: 13, rejected: 3, pending: 2 },
  { month: '11월', submitted: 14, approved: 10, rejected: 2, pending: 2 },
  { month: '12월', submitted: 8, approved: 5, rejected: 1, pending: 2 }
];

export function RFCPage() {
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedPriority, setSelectedPriority] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyMyRFCs, setShowOnlyMyRFCs] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const filteredRFCs = useMemo(() => {
    return rfcData.filter(rfc => {
      const matchesStatus = selectedStatus === 'all' || rfc.status === selectedStatus;
      const matchesPriority = selectedPriority === 'all' || rfc.priority === selectedPriority;
      const matchesCategory = selectedCategory === 'all' || rfc.category === selectedCategory;
      const matchesSearch = searchQuery === '' || 
        rfc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rfc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rfc.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesOwner = !showOnlyMyRFCs || rfc.submitter === '김AI' || rfc.assignee === '김AI';
      
      return matchesStatus && matchesPriority && matchesCategory && matchesSearch && matchesOwner;
    });
  }, [selectedStatus, selectedPriority, selectedCategory, searchQuery, showOnlyMyRFCs]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
      case 'in_review': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'implemented': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-orange-500 text-white';
      case 'medium': return 'bg-blue-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getRiskLevelColor = (risk: string) => {
    switch (risk) {
      case 'critical': return 'text-red-600';
      case 'high': return 'text-orange-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical': return <ArrowUp className="w-4 h-4 text-red-600" />;
      case 'high': return <ArrowUp className="w-4 h-4 text-orange-600" />;
      case 'medium': return <Minus className="w-4 h-4 text-blue-600" />;
      case 'low': return <ArrowDown className="w-4 h-4 text-green-600" />;
      default: return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  const submitRFC = () => {
    toast.success('새로운 RFC가 제출되었습니다.');
    setIsCreateModalOpen(false);
  };

  const approveRFC = (id: string) => {
    toast.success(`RFC ${id}가 승인되었습니다.`);
  };

  const rejectRFC = (id: string) => {
    toast.error(`RFC ${id}가 거부되었습니다.`);
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            RFC 관리
          </h1>
          <p className="text-muted-foreground">
            변경 요청 관리 및 승인 워크플로우
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline">
            <BookOpen className="w-4 h-4 mr-2" />
            RFC 가이드
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            보고서 다운로드
          </Button>
          <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                새 RFC 작성
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>새 RFC 작성</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">제목</Label>
                  <Input id="title" placeholder="변경 요청 제목을 입력하세요" />
                </div>
                <div>
                  <Label htmlFor="description">설명</Label>
                  <Textarea id="description" placeholder="변경 내용을 상세히 설명하세요" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="priority">우선순위</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="우선순위 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="critical">Critical</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="category">카테고리</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="카테고리 선택" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="model_deployment">모델 배포</SelectItem>
                        <SelectItem value="infrastructure">인프라</SelectItem>
                        <SelectItem value="security">보안</SelectItem>
                        <SelectItem value="api_change">API 변경</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button onClick={submitRFC}>
                    <Send className="w-4 h-4 mr-2" />
                    RFC 제출
                  </Button>
                  <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                    취소
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* 주요 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {rfcStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className={`text-sm ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.change}
                  </p>
                </div>
                <div className={`p-3 rounded-full ${stat.trend === 'up' ? 'bg-green-100' : 'bg-red-100'}`}>
                  {stat.trend === 'up' ? 
                    <TrendingUp className="w-6 h-6 text-green-600" /> :
                    <TrendingUp className="w-6 h-6 text-red-600" />
                  }
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="rfcs" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
          <TabsTrigger value="rfcs">RFC 목록</TabsTrigger>
          <TabsTrigger value="workflow">승인 워크플로우</TabsTrigger>
          <TabsTrigger value="analytics">분석 대시보드</TabsTrigger>
          <TabsTrigger value="impact">영향도 분석</TabsTrigger>
        </TabsList>

        {/* RFC 목록 */}
        <TabsContent value="rfcs" className="space-y-6">
          {/* 필터 및 검색 */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div>
                  <Input
                    placeholder="RFC 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger>
                    <SelectValue placeholder="상태 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 상태</SelectItem>
                    <SelectItem value="draft">초안</SelectItem>
                    <SelectItem value="in_review">검토 중</SelectItem>
                    <SelectItem value="approved">승인됨</SelectItem>
                    <SelectItem value="rejected">거부됨</SelectItem>
                    <SelectItem value="implemented">구현됨</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedPriority} onValueChange={setSelectedPriority}>
                  <SelectTrigger>
                    <SelectValue placeholder="우선순위 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 우선순위</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="카테고리 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 카테고리</SelectItem>
                    <SelectItem value="model_deployment">모델 배포</SelectItem>
                    <SelectItem value="infrastructure">인프라</SelectItem>
                    <SelectItem value="security">보안</SelectItem>
                    <SelectItem value="api_change">API 변경</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="my-rfcs"
                    checked={showOnlyMyRFCs}
                    onCheckedChange={setShowOnlyMyRFCs}
                  />
                  <label htmlFor="my-rfcs" className="text-sm">
                    내 RFC만
                  </label>
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  고급 필터
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* RFC 목록 */}
          <div className="space-y-4">
            {filteredRFCs.map((rfc) => (
              <Card key={rfc.id}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Hash className="w-4 h-4 text-muted-foreground" />
                          <h3 className="font-semibold">{rfc.id}</h3>
                          <Badge className={getPriorityColor(rfc.priority)}>
                            {rfc.priority.toUpperCase()}
                          </Badge>
                          <Badge className={getStatusColor(rfc.status)}>
                            {rfc.status === 'draft' ? '초안' :
                             rfc.status === 'in_review' ? '검토 중' :
                             rfc.status === 'approved' ? '승인됨' :
                             rfc.status === 'rejected' ? '거부됨' : '구현됨'}
                          </Badge>
                        </div>
                        <h4 className="text-lg font-medium mb-2">{rfc.title}</h4>
                        <p className="text-sm text-muted-foreground">{rfc.description}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {getPriorityIcon(rfc.priority)}
                        <Button size="sm" variant="outline">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* 상세 정보 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">제출자</span>
                        <div className="font-medium">{rfc.submitter}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">담당자</span>
                        <div className="font-medium">{rfc.assignee}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">생성일</span>
                        <div className="font-medium">{rfc.createDate}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">목표일</span>
                        <div className="font-medium">{rfc.targetDate}</div>
                      </div>
                    </div>

                    {/* 영향 시스템 */}
                    <div>
                      <span className="text-sm text-muted-foreground">영향 시스템</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {rfc.affectedSystems.map((system, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {system}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* 위험도 및 영향도 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">위험도</span>
                        <div className={`font-medium ${getRiskLevelColor(rfc.riskLevel)}`}>
                          {rfc.riskLevel.toUpperCase()}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">비즈니스 영향</span>
                        <div className={`font-medium ${getRiskLevelColor(rfc.businessImpact)}`}>
                          {rfc.businessImpact.toUpperCase()}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">소요 시간</span>
                        <div className="font-medium">{rfc.estimatedDuration}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">다운타임</span>
                        <div className="font-medium">{rfc.downtime}</div>
                      </div>
                    </div>

                    {/* 액션 버튼 */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        상세보기
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageSquare className="w-4 h-4 mr-1" />
                        댓글
                      </Button>
                      {rfc.status === 'in_review' && (
                        <>
                          <Button size="sm" onClick={() => approveRFC(rfc.id)}>
                            <ThumbsUp className="w-4 h-4 mr-1" />
                            승인
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => rejectRFC(rfc.id)}>
                            <ThumbsDown className="w-4 h-4 mr-1" />
                            거부
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 승인 워크플로우 */}
        <TabsContent value="workflow" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GitBranch className="w-5 h-5" />
                RFC 승인 워크플로우
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* 워크플로우 단계 */}
                <div className="flex items-center justify-between overflow-x-auto pb-4">
                  {workflowStages.map((stage, index) => (
                    <div key={stage.id} className="flex items-center">
                      <div className="flex flex-col items-center min-w-0">
                        <div className={`p-3 rounded-full bg-${stage.color}-100 text-${stage.color}-600 mb-2`}>
                          <stage.icon className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-medium text-center">{stage.name}</span>
                      </div>
                      {index < workflowStages.length - 1 && (
                        <ArrowRight className="w-6 h-6 text-muted-foreground mx-4" />
                      )}
                    </div>
                  ))}
                </div>

                {/* 현재 진행 중인 RFC들의 워크플로우 상태 */}
                <div className="space-y-4">
                  <h4 className="font-medium">현재 진행 중인 RFC</h4>
                  {rfcData.filter(rfc => rfc.status !== 'rejected' && rfc.status !== 'completed').map((rfc) => (
                    <div key={rfc.id} className="p-4 border rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h5 className="font-medium">{rfc.id}: {rfc.title}</h5>
                          <p className="text-sm text-muted-foreground">현재 단계: {rfc.currentStage}</p>
                        </div>
                        <Badge className={getPriorityColor(rfc.priority)}>
                          {rfc.priority.toUpperCase()}
                        </Badge>
                      </div>
                      
                      {/* 진행률 */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>진행률</span>
                          <span>{Math.round((workflowStages.findIndex(s => s.id === rfc.currentStage) + 1) / workflowStages.length * 100)}%</span>
                        </div>
                        <Progress 
                          value={(workflowStages.findIndex(s => s.id === rfc.currentStage) + 1) / workflowStages.length * 100} 
                          className="h-2" 
                        />
                      </div>

                      {/* 승인 이력 */}
                      {rfc.approvalHistory.length > 0 && (
                        <div className="mt-4">
                          <h6 className="text-sm font-medium mb-2">승인 이력</h6>
                          <div className="space-y-2">
                            {rfc.approvalHistory.map((history, index) => (
                              <div key={index} className="flex items-center gap-3 text-sm">
                                {history.decision === 'approved' ? 
                                  <CheckCircle className="w-4 h-4 text-green-600" /> :
                                  history.decision === 'rejected' ?
                                  <XCircle className="w-4 h-4 text-red-600" /> :
                                  <Clock className="w-4 h-4 text-orange-600" />
                                }
                                <span className="font-medium">{history.approver}</span>
                                <span className="text-muted-foreground">{history.date}</span>
                                <span className="text-muted-foreground">{history.comments}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 분석 대시보드 */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 우선순위별 분포 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  우선순위별 분포
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={priorityDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {priorityDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* 월별 RFC 트렌드 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  월별 RFC 트렌드
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyTrend}>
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
                      <Area 
                        type="monotone" 
                        dataKey="submitted" 
                        stackId="1"
                        stroke="rgb(59, 130, 246)" 
                        fill="rgb(59, 130, 246)"
                        fillOpacity={0.6}
                        name="제출"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="approved" 
                        stackId="2"
                        stroke="rgb(34, 197, 94)" 
                        fill="rgb(34, 197, 94)"
                        fillOpacity={0.6}
                        name="승인"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 승인 통계 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                승인자별 처리 현황
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: '이CTO', approved: 8, rejected: 2, pending: 1, avgDays: 2.5 },
                  { name: '박팀장', approved: 12, rejected: 1, pending: 2, avgDays: 1.8 },
                  { name: '최보안', approved: 6, rejected: 0, pending: 1, avgDays: 3.2 },
                  { name: '강DBA', approved: 4, rejected: 1, pending: 1, avgDays: 4.1 }
                ].map((approver, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span className="font-medium">{approver.name}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        평균 처리시간: {approver.avgDays}일
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="p-2 bg-green-50 dark:bg-green-950/20 rounded">
                        <div className="text-lg font-bold text-green-700 dark:text-green-300">{approver.approved}</div>
                        <div className="text-xs text-green-600 dark:text-green-400">승인</div>
                      </div>
                      <div className="p-2 bg-red-50 dark:bg-red-950/20 rounded">
                        <div className="text-lg font-bold text-red-700 dark:text-red-300">{approver.rejected}</div>
                        <div className="text-xs text-red-600 dark:text-red-400">거부</div>
                      </div>
                      <div className="p-2 bg-orange-50 dark:bg-orange-950/20 rounded">
                        <div className="text-lg font-bold text-orange-700 dark:text-orange-300">{approver.pending}</div>
                        <div className="text-xs text-orange-600 dark:text-orange-400">대기</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 영향도 분석 */}
        <TabsContent value="impact" className="space-y-6">
          {rfcData.map((rfc) => (
            <Card key={rfc.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  {rfc.id}: {rfc.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* 성능 영향도 */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="font-medium mb-3">성능 영향</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>현재</span>
                          <span>{rfc.impactAnalysis.performance.current}%</span>
                        </div>
                        <Progress value={rfc.impactAnalysis.performance.current} className="h-2" />
                        <div className="flex justify-between text-sm">
                          <span>예상</span>
                          <span>{rfc.impactAnalysis.performance.expected}%</span>
                        </div>
                        <Progress value={rfc.impactAnalysis.performance.expected} className="h-2" />
                        <div className={`text-sm ${getRiskLevelColor(rfc.impactAnalysis.performance.risk)}`}>
                          위험도: {rfc.impactAnalysis.performance.risk.toUpperCase()}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">보안 영향</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>현재</span>
                          <span>{rfc.impactAnalysis.security.current}%</span>
                        </div>
                        <Progress value={rfc.impactAnalysis.security.current} className="h-2" />
                        <div className="flex justify-between text-sm">
                          <span>예상</span>
                          <span>{rfc.impactAnalysis.security.expected}%</span>
                        </div>
                        <Progress value={rfc.impactAnalysis.security.expected} className="h-2" />
                        <div className={`text-sm ${getRiskLevelColor(rfc.impactAnalysis.security.risk)}`}>
                          위험도: {rfc.impactAnalysis.security.risk.toUpperCase()}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-3">가용성 영향</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>현재</span>
                          <span>{rfc.impactAnalysis.availability.current}%</span>
                        </div>
                        <Progress value={rfc.impactAnalysis.availability.current} className="h-2" />
                        <div className="flex justify-between text-sm">
                          <span>예상</span>
                          <span>{rfc.impactAnalysis.availability.expected}%</span>
                        </div>
                        <Progress value={rfc.impactAnalysis.availability.expected} className="h-2" />
                        <div className={`text-sm ${getRiskLevelColor(rfc.impactAnalysis.availability.risk)}`}>
                          위험도: {rfc.impactAnalysis.availability.risk.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 비용 분석 */}
                  <div>
                    <h4 className="font-medium mb-3">비용 영향 분석</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="p-4 border rounded-lg">
                        <div className="text-sm text-muted-foreground">구현 비용</div>
                        <div className="text-lg font-bold">₩{rfc.impactAnalysis.cost.implementation.toLocaleString()}</div>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <div className="text-sm text-muted-foreground">유지보수 비용</div>
                        <div className="text-lg font-bold">₩{rfc.impactAnalysis.cost.maintenance.toLocaleString()}</div>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <div className="text-sm text-muted-foreground">예상 절감액</div>
                        <div className="text-lg font-bold text-green-600">₩{rfc.impactAnalysis.cost.savings.toLocaleString()}</div>
                      </div>
                    </div>
                  </div>

                  {/* 위험 요소 */}
                  <div>
                    <h4 className="font-medium mb-3">주요 위험 요소</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 p-2 bg-orange-50 dark:bg-orange-950/20 rounded">
                        <AlertTriangle className="w-4 h-4 text-orange-600" />
                        <span className="text-sm">시스템 다운타임 발생 가능성</span>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-yellow-50 dark:bg-yellow-950/20 rounded">
                        <AlertTriangle className="w-4 h-4 text-yellow-600" />
                        <span className="text-sm">롤백 계획 필요</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}