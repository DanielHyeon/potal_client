import { useState, useEffect, useMemo } from 'react';
import { 
  Search, Filter, LayoutGrid, List, Plus, Eye, MoreHorizontal, 
  Clock, User, CheckCircle, AlertCircle, XCircle, ArrowRight,
  TrendingUp, FileText, Phone, Calendar, MapPin, Star
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const pipelineStages = [
  { id: 'received', name: '접수', icon: FileText, color: 'bg-blue-500' },
  { id: 'analysis', name: '분석', icon: Eye, color: 'bg-yellow-500' },
  { id: 'investigation', name: '조사', icon: Search, color: 'bg-purple-500' },
  { id: 'review', name: '검토', icon: CheckCircle, color: 'bg-orange-500' },
  { id: 'decision', name: '결정', icon: Star, color: 'bg-green-500' },
  { id: 'completed', name: '완료', icon: CheckCircle, color: 'bg-emerald-500' }
];

const cases = [
  {
    id: 'CASE-2024-001',
    customer: '김철수',
    type: '자동차 사고',
    status: 'analysis',
    priority: 'high',
    confidence: 94.2,
    assignee: '홍길동',
    createdAt: '2024-12-16',
    amount: '₩15,400,000',
    location: '서울시 강남구',
    phone: '010-1234-5678',
    description: '신호대기 중 후방추돌 사고로 인한 차량 파손 및 인명피해',
    riskScore: 'low',
    aiRecommendation: '자동 승인 권장',
    tags: ['후방추돌', '신호대기', '블랙박스'],
    timeline: [
      { stage: 'received', completed: true, date: '2024-12-16 09:30' },
      { stage: 'analysis', completed: true, date: '2024-12-16 10:15' },
      { stage: 'investigation', completed: false, date: null },
      { stage: 'review', completed: false, date: null },
      { stage: 'decision', completed: false, date: null },
      { stage: 'completed', completed: false, date: null }
    ]
  },
  {
    id: 'CASE-2024-002',
    customer: '이영희',
    type: '화재 보험',
    status: 'review',
    priority: 'critical',
    confidence: 87.5,
    assignee: '박상현',
    createdAt: '2024-12-15',
    amount: '₩25,800,000',
    location: '부산시 해운대구',
    phone: '010-9876-5432',
    description: '주방 가스레인지 폭발로 인한 화재 손해',
    riskScore: 'medium',
    aiRecommendation: '추가 조사 필요',
    tags: ['화재', '가스폭발', '주방'],
    timeline: [
      { stage: 'received', completed: true, date: '2024-12-15 14:20' },
      { stage: 'analysis', completed: true, date: '2024-12-15 15:10' },
      { stage: 'investigation', completed: true, date: '2024-12-16 11:30' },
      { stage: 'review', completed: true, date: '2024-12-16 14:45' },
      { stage: 'decision', completed: false, date: null },
      { stage: 'completed', completed: false, date: null }
    ]
  },
  {
    id: 'CASE-2024-003',
    customer: '정민수',
    type: '상해 보험',
    status: 'decision',
    priority: 'medium',
    confidence: 96.8,
    assignee: '김미영',
    createdAt: '2024-12-14',
    amount: '₩3,200,000',
    location: '대구시 중구',
    phone: '010-5555-1234',
    description: '계단에서 미끄러져 발목 골절상 치료비',
    riskScore: 'low',
    aiRecommendation: '자동 승인',
    tags: ['골절', '계단사고', '의료비'],
    timeline: [
      { stage: 'received', completed: true, date: '2024-12-14 16:40' },
      { stage: 'analysis', completed: true, date: '2024-12-14 17:20' },
      { stage: 'investigation', completed: true, date: '2024-12-15 09:15' },
      { stage: 'review', completed: true, date: '2024-12-15 14:30' },
      { stage: 'decision', completed: true, date: '2024-12-16 10:20' },
      { stage: 'completed', completed: false, date: null }
    ]
  },
  {
    id: 'CASE-2024-004',
    customer: '조현우',
    type: '도난 보험',
    status: 'investigation',
    priority: 'high',
    confidence: 78.3,
    assignee: '이준석',
    createdAt: '2024-12-16',
    amount: '₩8,900,000',
    location: '인천시 남동구',
    phone: '010-7777-8888',
    description: '아파트 베란다 침입을 통한 귀금속 및 전자제품 도난',
    riskScore: 'high',
    aiRecommendation: '상세 조사 필요',
    tags: ['도난', '침입', '귀금속'],
    timeline: [
      { stage: 'received', completed: true, date: '2024-12-16 11:45' },
      { stage: 'analysis', completed: true, date: '2024-12-16 12:30' },
      { stage: 'investigation', completed: false, date: null },
      { stage: 'review', completed: false, date: null },
      { stage: 'decision', completed: false, date: null },
      { stage: 'completed', completed: false, date: null }
    ]
  }
];

const stats = [
  { title: '진행 중인 케이스', value: '247', change: '+12', color: 'blue' },
  { title: '오늘 완료', value: '32', change: '+8', color: 'green' },
  { title: '긴급 처리', value: '15', change: '-3', color: 'red' },
  { title: '평균 처리시간', value: '12.8분', change: '-1.2분', color: 'purple' }
];

export function WorkflowPage() {
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedCase, setSelectedCase] = useState<typeof cases[0] | null>(null);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      received: { label: '접수', variant: 'secondary' as const, color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' },
      analysis: { label: '분석', variant: 'secondary' as const, color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' },
      investigation: { label: '조사', variant: 'secondary' as const, color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300' },
      review: { label: '검토', variant: 'secondary' as const, color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300' },
      decision: { label: '결정', variant: 'secondary' as const, color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' },
      completed: { label: '완료', variant: 'secondary' as const, color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig];
    return config ? (
      <Badge className={config.color}>{config.label}</Badge>
    ) : (
      <Badge variant="secondary">{status}</Badge>
    );
  };

  const getPriorityBadge = (priority: string) => {
    const priorityConfig = {
      critical: { label: '긴급', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300' },
      high: { label: '높음', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300' },
      medium: { label: '보통', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' },
      low: { label: '낮음', color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300' }
    };
    
    const config = priorityConfig[priority as keyof typeof priorityConfig];
    return config ? (
      <Badge className={config.color}>{config.label}</Badge>
    ) : (
      <Badge variant="outline">{priority}</Badge>
    );
  };

  const getRiskBadge = (riskScore: string) => {
    const riskConfig = {
      high: { label: '고위험', color: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300' },
      medium: { label: '중위험', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' },
      low: { label: '저위험', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' }
    };
    
    const config = riskConfig[riskScore as keyof typeof riskConfig];
    return config ? (
      <Badge className={config.color}>{config.label}</Badge>
    ) : (
      <Badge variant="outline">{riskScore}</Badge>
    );
  };

  const filteredCases = cases.filter(caseItem => {
    const matchesSearch = caseItem.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         caseItem.customer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || caseItem.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || caseItem.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const renderKanbanView = () => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {pipelineStages.map(stage => {
          const stageCases = filteredCases.filter(c => c.status === stage.id);
          const StageIcon = stage.icon;
          
          return (
            <div key={stage.id} className="bg-card rounded-lg border">
              <div className="p-4 border-b">
                <div className="flex items-center gap-2 mb-1">
                  <div className={`w-2 h-2 rounded-full ${stage.color}`} />
                  <h3 className="font-medium text-foreground">{stage.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{stageCases.length}건</p>
              </div>
              <div className="p-2 space-y-2 max-h-96 overflow-y-auto">
                {stageCases.map(caseItem => (
                  <Dialog key={caseItem.id}>
                    <DialogTrigger asChild>
                      <Card className="cursor-pointer hover:shadow-md transition-shadow">
                        <CardContent className="p-3">
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-mono text-muted-foreground">{caseItem.id}</span>
                              {getPriorityBadge(caseItem.priority)}
                            </div>
                            <h4 className="font-medium text-sm">{caseItem.customer}</h4>
                            <p className="text-xs text-muted-foreground">{caseItem.type}</p>
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-muted-foreground">신뢰도</span>
                              <span className="font-medium">{caseItem.confidence}%</span>
                            </div>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <User className="w-3 h-3" />
                              <span>{caseItem.assignee}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                      <DialogHeader>
                        <DialogTitle>케이스 상세 정보 - {caseItem.id}</DialogTitle>
                      </DialogHeader>
                      {renderCaseDetail(caseItem)}
                    </DialogContent>
                  </Dialog>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderCaseDetail = (caseItem: typeof cases[0]) => {
    return (
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">개요</TabsTrigger>
          <TabsTrigger value="timeline">진행상황</TabsTrigger>
          <TabsTrigger value="documents">문서</TabsTrigger>
          <TabsTrigger value="analysis">분석</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">기본 정보</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">고객명</span>
                  <span className="font-medium">{caseItem.customer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">보험 유형</span>
                  <span className="font-medium">{caseItem.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">청구 금액</span>
                  <span className="font-medium">{caseItem.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">접수일</span>
                  <span className="font-medium">{caseItem.createdAt}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">담당자</span>
                  <div className="flex items-center gap-2">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="text-xs">{caseItem.assignee[0]}</AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{caseItem.assignee}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">상태 & 위험도</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">현재 상태</span>
                  {getStatusBadge(caseItem.status)}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">우선순위</span>
                  {getPriorityBadge(caseItem.priority)}
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">위험도</span>
                  {getRiskBadge(caseItem.riskScore)}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">AI 신뢰도</span>
                    <span className="font-medium">{caseItem.confidence}%</span>
                  </div>
                  <Progress value={caseItem.confidence} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">사고 내용</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground mb-3">{caseItem.description}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{caseItem.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  <span>{caseItem.phone}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {caseItem.tags.map(tag => (
                  <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                AI 분석 결과
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  <strong>권장사항:</strong> {caseItem.aiRecommendation}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">처리 진행상황</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pipelineStages.map((stage, index) => {
                  const timelineItem = caseItem.timeline.find(t => t.stage === stage.id);
                  const isCompleted = timelineItem?.completed;
                  const isCurrent = stage.id === caseItem.status;
                  const StageIcon = stage.icon;
                  
                  return (
                    <div key={stage.id} className="flex items-center gap-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                        isCompleted ? 'bg-green-100 dark:bg-green-900' : 
                        isCurrent ? 'bg-blue-100 dark:bg-blue-900' : 
                        'bg-gray-100 dark:bg-gray-800'
                      }`}>
                        <StageIcon className={`w-5 h-5 ${
                          isCompleted ? 'text-green-600 dark:text-green-400' : 
                          isCurrent ? 'text-blue-600 dark:text-blue-400' : 
                          'text-gray-400'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className={`font-medium ${
                            isCompleted || isCurrent ? 'text-foreground' : 'text-muted-foreground'
                          }`}>
                            {stage.name}
                          </h4>
                          {isCompleted && (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          )}
                          {isCurrent && (
                            <Clock className="w-4 h-4 text-blue-500" />
                          )}
                        </div>
                        {timelineItem?.date && (
                          <p className="text-sm text-muted-foreground">{timelineItem.date}</p>
                        )}
                      </div>
                      {index < pipelineStages.length - 1 && (
                        <div className={`w-px h-8 ${
                          isCompleted ? 'bg-green-300' : 'bg-gray-200 dark:bg-gray-700'
                        }`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">관련 문서</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="font-medium">사고접수서</p>
                      <p className="text-sm text-muted-foreground">2024-12-16 업로드</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    보기
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-green-500" />
                    <div>
                      <p className="font-medium">의료진단서</p>
                      <p className="text-sm text-muted-foreground">2024-12-15 업로드</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    보기
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-purple-500" />
                    <div>
                      <p className="font-medium">현장사진</p>
                      <p className="text-sm text-muted-foreground">2024-12-16 업로드</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    보기
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">사기 위험 분석</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">전반적 위험도</span>
                    <span className="font-medium text-green-600">낮음 (23%)</span>
                  </div>
                  <Progress value={23} className="h-2" />
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">고객 이력</span>
                      <span className="text-green-600">정상</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">청구 패턴</span>
                      <span className="text-green-600">정상</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">의료기관</span>
                      <span className="text-green-600">인증됨</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">처리 예상 시간</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    1.5일
                  </div>
                  <p className="text-sm text-muted-foreground">
                    AI 모델 예측 기준
                  </p>
                  <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <p className="text-sm text-green-700 dark:text-green-300">
                      자동 승인 가능한 케이스로 분류되어 빠른 처리가 예상됩니다.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    );
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">워크플로우 관리</h1>
          <p className="text-muted-foreground">케이스 처리 현황 및 파이프라인 모니터링</p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary hover:bg-primary-hover text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            새 케이스
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {stats.map((stat, index) => {
          const colorClasses = {
            blue: 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20',
            green: 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20',
            red: 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20',
            purple: 'border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-950/20'
          };
          
          return (
            <Card key={index} className={`${colorClasses[stat.color as keyof typeof colorClasses]} border-2`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.change}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Pipeline Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowRight className="w-5 h-5" />
            처리 파이프라인 현황
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {pipelineStages.map(stage => {
              const stageCount = cases.filter(c => c.status === stage.id).length;
              const StageIcon = stage.icon;
              
              return (
                <div key={stage.id} className="text-center">
                  <div className={`w-12 h-12 rounded-full ${stage.color} flex items-center justify-center mx-auto mb-2`}>
                    <StageIcon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-medium text-foreground">{stage.name}</h3>
                  <p className="text-2xl font-bold text-foreground">{stageCount}</p>
                  <p className="text-xs text-muted-foreground">건</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Filters and View Toggle */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input 
              placeholder="케이스 ID 또는 고객명으로 검색..." 
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="상태 필터" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">모든 상태</SelectItem>
              <SelectItem value="received">접수</SelectItem>
              <SelectItem value="analysis">분석</SelectItem>
              <SelectItem value="investigation">조사</SelectItem>
              <SelectItem value="review">검토</SelectItem>
              <SelectItem value="decision">결정</SelectItem>
              <SelectItem value="completed">완료</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="우선순위" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">모든 우선순위</SelectItem>
              <SelectItem value="critical">긴급</SelectItem>
              <SelectItem value="high">높음</SelectItem>
              <SelectItem value="medium">보통</SelectItem>
              <SelectItem value="low">낮음</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex gap-2">
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant={viewMode === 'kanban' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('kanban')}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Cases Display */}
      {viewMode === 'kanban' ? (
        renderKanbanView()
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>케이스 목록</CardTitle>
            <p className="text-sm text-muted-foreground">
              총 {filteredCases.length}개의 케이스가 있습니다
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {filteredCases.map(caseItem => (
                <Dialog key={caseItem.id}>
                  <DialogTrigger asChild>
                    <div className="p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="font-mono text-sm text-muted-foreground">{caseItem.id}</span>
                            <h4 className="font-medium text-foreground">{caseItem.customer}</h4>
                            {getStatusBadge(caseItem.status)}
                            {getPriorityBadge(caseItem.priority)}
                          </div>
                          <p className="text-sm text-muted-foreground">{caseItem.description}</p>
                          <div className="flex items-center gap-6 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              <span>{caseItem.assignee}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{caseItem.createdAt}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <TrendingUp className="w-4 h-4" />
                              <span>신뢰도 {caseItem.confidence}%</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-foreground">{caseItem.amount}</span>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </DialogTrigger>
                  <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>케이스 상세 정보 - {caseItem.id}</DialogTitle>
                    </DialogHeader>
                    {renderCaseDetail(caseItem)}
                  </DialogContent>
                </Dialog>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}