import { useState, useEffect, useMemo } from 'react';
import { 
  Search, Filter, LayoutGrid, List, Plus, Eye, MoreHorizontal, 
  Clock, User, CheckCircle, AlertCircle, XCircle, ArrowRight,
  TrendingUp, FileText, Phone, Calendar, MapPin, Star, Download,
  Upload, Trash2, Edit, Play, Pause, Settings, RefreshCw,
  BarChart3, Brain, Zap, Timer, Users, AlertTriangle,
  CheckSquare, Square, ChevronDown, SortAsc, SortDesc,
  Filter as FilterIcon, X, BookOpen, MessageSquare, Target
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
import { Checkbox } from './ui/checkbox';
import { Separator } from './ui/separator';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { toast } from 'sonner@2.0.3';
// import { WorkflowAutomationInsights } from './WorkflowAutomationInsights';

const pipelineStages = [
  { id: 'received', name: '접수', icon: FileText, color: 'bg-blue-500', description: '초기 케이스 접수' },
  { id: 'analysis', name: '분석', icon: Eye, color: 'bg-yellow-500', description: 'AI 자동 분석' },
  { id: 'investigation', name: '조사', icon: Search, color: 'bg-purple-500', description: '상세 조사 진행' },
  { id: 'review', name: '검토', icon: CheckCircle, color: 'bg-orange-500', description: '전문가 검토' },
  { id: 'decision', name: '결정', icon: Star, color: 'bg-green-500', description: '최종 결정' },
  { id: 'completed', name: '완료', icon: CheckCircle, color: 'bg-emerald-500', description: '처리 완료' }
];

// Enhanced case data with more fields
const generateMockCases = () => {
  const types = ['자동차 사고', '화재 보험', '상해 보험', '도난 보험', '의료비 보험'];
  const priorities = ['critical', 'high', 'medium', 'low'];
  const risks = ['high', 'medium', 'low'];
  const assignees = ['홍길동', '박상현', '김미영', '이준석', '정수연', '최민호'];
  const locations = ['서울시 강남구', '부산시 해운대구', '대구시 중구', '인천시 남동구', '광주시 북구'];
  
  return Array.from({ length: 25 }, (_, i) => {
    const id = `CASE-2024-${String(i + 1).padStart(3, '0')}`;
    const status = pipelineStages[Math.floor(Math.random() * pipelineStages.length)].id;
    const priority = priorities[Math.floor(Math.random() * priorities.length)];
    const risk = risks[Math.floor(Math.random() * risks.length)];
    const type = types[Math.floor(Math.random() * types.length)];
    const assignee = assignees[Math.floor(Math.random() * assignees.length)];
    const location = locations[Math.floor(Math.random() * locations.length)];
    
    return {
      id,
      customer: `고객${i + 1}`,
      type,
      status,
      priority,
      confidence: 70 + Math.random() * 30,
      assignee,
      createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      amount: `₩${(Math.random() * 50 + 5).toFixed(1)}M`,
      location,
      phone: `010-${Math.floor(Math.random() * 9000) + 1000}-${Math.floor(Math.random() * 9000) + 1000}`,
      description: `${type} 관련 케이스입니다. ${priority === 'critical' ? '긴급 처리가 필요합니다.' : '일반적인 처리 과정을 따릅니다.'}`,
      riskScore: risk,
      aiRecommendation: risk === 'low' ? '자동 승인 권장' : risk === 'medium' ? '추가 검토 필요' : '상세 조사 필요',
      tags: ['자동화', '검증완료', type.split(' ')[0]],
      estimatedDays: Math.ceil(Math.random() * 5 + 1),
      lastActivity: new Date(Date.now() - Math.random() * 2 * 24 * 60 * 60 * 1000),
      slaStatus: Math.random() > 0.3 ? 'on-track' : 'at-risk',
      automationScore: Math.floor(Math.random() * 100),
      documents: Math.floor(Math.random() * 5) + 1
    };
  });
};

const stats = [
  { title: '진행 중인 케이스', value: '247', change: '+12', trend: 'up', color: 'blue', icon: FileText },
  { title: '오늘 완료', value: '32', change: '+8', trend: 'up', color: 'green', icon: CheckCircle },
  { title: '긴급 처리', value: '15', change: '-3', trend: 'down', color: 'red', icon: AlertTriangle },
  { title: '평균 처리시간', value: '2.3일', change: '-0.5일', trend: 'down', color: 'purple', icon: Timer },
  { title: 'SLA 준수율', value: '94.2%', change: '+1.8%', trend: 'up', color: 'emerald', icon: Target },
  { title: '자동화율', value: '76.8%', change: '+2.1%', trend: 'up', color: 'indigo', icon: Brain }
];

export function EnhancedWorkflowPage() {
  const [cases, setCases] = useState(generateMockCases());
  const [viewMode, setViewMode] = useState<'list' | 'kanban'>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [selectedCases, setSelectedCases] = useState<string[]>([]);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Auto refresh every 30 seconds
  useEffect(() => {
    if (!autoRefresh) return;
    
    const interval = setInterval(() => {
      setLastRefresh(new Date());
      // Simulate data update
      setCases(prev => prev.map(case_ => ({
        ...case_,
        lastActivity: new Date()
      })));
    }, 30000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const assignees = useMemo(() => {
    return Array.from(new Set(cases.map(c => c.assignee)));
  }, [cases]);

  const filteredCases = useMemo(() => {
    return cases.filter(caseItem => {
      const matchesSearch = caseItem.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           caseItem.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           caseItem.type.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || caseItem.status === statusFilter;
      const matchesPriority = priorityFilter === 'all' || caseItem.priority === priorityFilter;
      const matchesAssignee = assigneeFilter === 'all' || caseItem.assignee === assigneeFilter;
      
      let matchesDate = true;
      if (dateRange !== 'all') {
        const caseDate = new Date(caseItem.createdAt);
        const now = new Date();
        const daysDiff = (now.getTime() - caseDate.getTime()) / (1000 * 3600 * 24);
        
        switch (dateRange) {
          case 'today':
            matchesDate = daysDiff <= 1;
            break;
          case 'week':
            matchesDate = daysDiff <= 7;
            break;
          case 'month':
            matchesDate = daysDiff <= 30;
            break;
        }
      }
      
      return matchesSearch && matchesStatus && matchesPriority && matchesAssignee && matchesDate;
    }).sort((a, b) => {
      const aValue = a[sortBy as keyof typeof a];
      const bValue = b[sortBy as keyof typeof b];
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [cases, searchQuery, statusFilter, priorityFilter, assigneeFilter, dateRange, sortBy, sortOrder]);

  const handleSelectAll = () => {
    if (selectedCases.length === filteredCases.length) {
      setSelectedCases([]);
    } else {
      setSelectedCases(filteredCases.map(c => c.id));
    }
  };

  const handleSelectCase = (caseId: string) => {
    setSelectedCases(prev => 
      prev.includes(caseId) 
        ? prev.filter(id => id !== caseId)
        : [...prev, caseId]
    );
  };

  const handleBulkAction = (action: string) => {
    switch (action) {
      case 'approve':
        toast.success(`${selectedCases.length}개 케이스가 승인되었습니다.`);
        break;
      case 'reject':
        toast.success(`${selectedCases.length}개 케이스가 거부되었습니다.`);
        break;
      case 'assign':
        toast.info('담당자 할당 다이얼로그를 열어주세요.');
        break;
      case 'delete':
        toast.success(`${selectedCases.length}개 케이스가 삭제되었습니다.`);
        break;
    }
    setSelectedCases([]);
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      received: { label: '접수', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300' },
      analysis: { label: '분석', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300' },
      investigation: { label: '조사', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300' },
      review: { label: '검토', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300' },
      decision: { label: '결정', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' },
      completed: { label: '완료', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-300' }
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

  const getSLABadge = (slaStatus: string) => {
    return slaStatus === 'on-track' ? (
      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">정상</Badge>
    ) : (
      <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300">위험</Badge>
    );
  };

  const formatLastActivity = (date: Date) => {
    const diff = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (diff < 60) return `${diff}초 전`;
    if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`;
    return `${Math.floor(diff / 86400)}일 전`;
  };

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
                <p className="text-sm text-muted-foreground">{stage.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-lg font-bold text-foreground">{stageCases.length}</span>
                  <span className="text-xs text-muted-foreground">건</span>
                </div>
              </div>
              <div className="p-2 space-y-2 max-h-96 overflow-y-auto">
                {stageCases.map(caseItem => (
                  <Card key={caseItem.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-mono text-muted-foreground">{caseItem.id}</span>
                          {getPriorityBadge(caseItem.priority)}
                        </div>
                        <h4 className="font-medium text-sm">{caseItem.customer}</h4>
                        <p className="text-xs text-muted-foreground">{caseItem.type}</p>
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-muted-foreground">AI 신뢰도</span>
                            <span className="font-medium">{caseItem.confidence.toFixed(1)}%</span>
                          </div>
                          <Progress value={caseItem.confidence} className="h-1" />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <User className="w-3 h-3" />
                            <span>{caseItem.assignee}</span>
                          </div>
                          {getSLABadge(caseItem.slaStatus)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          마지막 활동: {formatLastActivity(caseItem.lastActivity)}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Enhanced Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">워크플로우 관리</h1>
          <p className="text-muted-foreground">AI 기반 케이스 처리 현황 및 파이프라인 모니터링</p>
          <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
            <span>마지막 업데이트: {lastRefresh.toLocaleTimeString()}</span>
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${autoRefresh ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
              <span>{autoRefresh ? '실시간' : '수동'}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            {autoRefresh ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {autoRefresh ? '자동새로고침 중지' : '자동새로고침 시작'}
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            내보내기
          </Button>
          <Button className="bg-primary hover:bg-primary-hover text-primary-foreground">
            <Plus className="w-4 h-4 mr-2" />
            새 케이스
          </Button>
        </div>
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20',
            green: 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20',
            red: 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20',
            purple: 'border-purple-200 bg-purple-50 dark:border-purple-800 dark:bg-purple-950/20',
            emerald: 'border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/20',
            indigo: 'border-indigo-200 bg-indigo-50 dark:border-indigo-800 dark:bg-indigo-950/20'
          };
          
          return (
            <Card key={index} className={`${colorClasses[stat.color as keyof typeof colorClasses]} border-2 hover:shadow-md transition-shadow`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                  <div className={`flex items-center gap-1 text-xs ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingUp className="w-3 h-3 rotate-180" />}
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">{stat.title}</p>
                  <p className="text-lg font-bold text-foreground">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Enhanced Pipeline Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowRight className="w-5 h-5" />
            실시간 처리 파이프라인
          </CardTitle>
          <p className="text-sm text-muted-foreground">각 단계별 처리 현황 및 병목 지점 모니터링</p>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {pipelineStages.map((stage, index) => {
              const stageCount = cases.filter(c => c.status === stage.id).length;
              const avgDays = cases.filter(c => c.status === stage.id).reduce((sum, c) => sum + c.estimatedDays, 0) / stageCount || 0;
              const StageIcon = stage.icon;
              
              return (
                <div key={stage.id} className="text-center relative">
                  <div className={`w-12 h-12 rounded-full ${stage.color} flex items-center justify-center mx-auto mb-2 relative`}>
                    <StageIcon className="w-6 h-6 text-white" />
                    {stageCount > 0 && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white font-bold">{stageCount}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="font-medium text-foreground text-sm">{stage.name}</h3>
                  <p className="text-xs text-muted-foreground mb-1">{stage.description}</p>
                  <p className="text-lg font-bold text-foreground">{stageCount}건</p>
                  {avgDays > 0 && (
                    <p className="text-xs text-muted-foreground">평균 {avgDays.toFixed(1)}일</p>
                  )}
                  {index < pipelineStages.length - 1 && (
                    <ArrowRight className="absolute top-6 -right-6 w-4 h-4 text-muted-foreground hidden lg:block" />
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Filters and Actions */}
      <div className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-3 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="케이스 ID, 고객명, 또는 유형으로 검색..." 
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
                {pipelineStages.map(stage => (
                  <SelectItem key={stage.id} value={stage.id}>{stage.name}</SelectItem>
                ))}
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
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
            >
              <FilterIcon className="w-4 h-4 mr-2" />
              고급 필터
              <ChevronDown className={`w-4 h-4 ml-2 transition-transform ${showAdvancedFilters ? 'rotate-180' : ''}`} />
            </Button>
          </div>
          
          <div className="flex gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  정렬: {sortBy}
                  {sortOrder === 'asc' ? <SortAsc className="w-4 h-4 ml-2" /> : <SortDesc className="w-4 h-4 ml-2" />}
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setSortBy('createdAt')}>생성일</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('priority')}>우선순위</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('confidence')}>신뢰도</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('customer')}>고객명</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}>
                  정렬 순서 변경
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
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

        {/* Advanced Filters Panel */}
        {showAdvancedFilters && (
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
                  <SelectTrigger>
                    <SelectValue placeholder="담당자" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">모든 담당자</SelectItem>
                    {assignees.map(assignee => (
                      <SelectItem key={assignee} value={assignee}>{assignee}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="기간" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 기간</SelectItem>
                    <SelectItem value="today">오늘</SelectItem>
                    <SelectItem value="week">이번 주</SelectItem>
                    <SelectItem value="month">이번 달</SelectItem>
                  </SelectContent>
                </Select>
                
                <div className="flex items-center gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => {
                      setSearchQuery('');
                      setStatusFilter('all');
                      setPriorityFilter('all');
                      setAssigneeFilter('all');
                      setDateRange('all');
                    }}
                  >
                    <X className="w-4 h-4 mr-2" />
                    필터 초기화
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Bulk Actions */}
        {selectedCases.length > 0 && (
          <Card className="border-primary/50 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium">{selectedCases.length}개 케이스 선택됨</span>
                  <Separator orientation="vertical" className="h-4" />
                  <div className="flex gap-2">
                    <Button size="sm" onClick={() => handleBulkAction('approve')}>
                      <CheckCircle className="w-4 h-4 mr-1" />
                      승인
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleBulkAction('assign')}>
                      <Users className="w-4 h-4 mr-1" />
                      할당
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => handleBulkAction('delete')}>
                      <Trash2 className="w-4 h-4 mr-1" />
                      삭제
                    </Button>
                  </div>
                </div>
                <Button size="sm" variant="ghost" onClick={() => setSelectedCases([])}>
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Cases Display */}
      {viewMode === 'kanban' ? (
        renderKanbanView()
      ) : (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>케이스 목록</CardTitle>
                <p className="text-sm text-muted-foreground">
                  총 {filteredCases.length}개의 케이스 (전체 {cases.length}개 중)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  분석
                </Button>
                <Button size="sm" variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  설정
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {/* Header row with select all */}
              <div className="flex items-center gap-3 p-3 border-b">
                <Checkbox
                  checked={selectedCases.length === filteredCases.length && filteredCases.length > 0}
                  onCheckedChange={handleSelectAll}
                />
                <span className="text-sm font-medium text-muted-foreground">전체 선택</span>
              </div>
              
              {filteredCases.map(caseItem => (
                <div 
                  key={caseItem.id} 
                  className={`p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors ${
                    selectedCases.includes(caseItem.id) ? 'border-primary bg-primary/5' : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={selectedCases.includes(caseItem.id)}
                      onCheckedChange={() => handleSelectCase(caseItem.id)}
                      onClick={(e) => e.stopPropagation()}
                    />
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3">
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center gap-3 flex-wrap">
                            <span className="font-mono text-sm text-muted-foreground">{caseItem.id}</span>
                            <h4 className="font-medium text-foreground">{caseItem.customer}</h4>
                            {getStatusBadge(caseItem.status)}
                            {getPriorityBadge(caseItem.priority)}
                            {getSLABadge(caseItem.slaStatus)}
                          </div>
                          <p className="text-sm text-muted-foreground line-clamp-2">{caseItem.description}</p>
                          <div className="flex items-center gap-6 text-sm text-muted-foreground flex-wrap">
                            <div className="flex items-center gap-1">
                              <User className="w-4 h-4" />
                              <span>{caseItem.assignee}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              <span>{caseItem.createdAt}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Brain className="w-4 h-4" />
                              <span>AI 신뢰도 {caseItem.confidence.toFixed(1)}%</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <FileText className="w-4 h-4" />
                              <span>{caseItem.documents}개 문서</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Timer className="w-4 h-4" />
                              <span>예상 {caseItem.estimatedDays}일</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <div className="font-medium text-foreground">{caseItem.amount}</div>
                            <div className="text-xs text-muted-foreground">
                              {formatLastActivity(caseItem.lastActivity)}
                            </div>
                          </div>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                              <DropdownMenuItem>
                                <Eye className="w-4 h-4 mr-2" />
                                상세보기
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Edit className="w-4 h-4 mr-2" />
                                수정
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <MessageSquare className="w-4 h-4 mr-2" />
                                댓글
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem className="text-destructive">
                                <Trash2 className="w-4 h-4 mr-2" />
                                삭제
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Automation Insights Section */}
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-purple-600" />
              워크플로우 자동화 인사이트
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              AI 기반 프로세스 최적화 및 성능 분석
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* 자동화 효율성 */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-yellow-600" />
                  <h4 className="font-medium">자동화 효율성</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>전체 자동화율</span>
                    <span className="font-medium">76.8%</span>
                  </div>
                  <Progress value={76.8} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    지난 주 대비 +2.1% 증가
                  </p>
                </div>
              </div>

              {/* 처리 시간 단축 */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <h4 className="font-medium">처리 시간 단축</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>평균 단축 시간</span>
                    <span className="font-medium">2.3시간</span>
                  </div>
                  <Progress value={65} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    목표 대비 130% 달성
                  </p>
                </div>
              </div>

              {/* 비용 절감 */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-green-600" />
                  <h4 className="font-medium">비용 절감</h4>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>월간 절감액</span>
                    <span className="font-medium">₩12.4M</span>
                  </div>
                  <Progress value={85} className="h-2" />
                  <p className="text-xs text-muted-foreground">
                    연간 목표의 85% 달성
                  </p>
                </div>
              </div>
            </div>

            {/* 주요 자동화 규칙 */}
            <div className="mt-6 pt-6 border-t">
              <h4 className="font-medium mb-4">주요 자동화 규칙</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <div>
                      <p className="text-sm font-medium">저위험 자동 승인</p>
                      <p className="text-xs text-muted-foreground">신뢰도 95% 이상 케이스</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                    활성
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-4 h-4 text-orange-600" />
                    <div>
                      <p className="text-sm font-medium">사기 탐지 플래그</p>
                      <p className="text-xs text-muted-foreground">의심 패턴 자동 감지</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                    활성
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium">담당자 자동 배정</p>
                      <p className="text-xs text-muted-foreground">전문성 기반 배정</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                    활성
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}