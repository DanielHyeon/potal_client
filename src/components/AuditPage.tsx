import { useState, useMemo, useEffect } from 'react';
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
import { Label } from './ui/label';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area, ComposedChart
} from 'recharts';
import { 
  FileText, Calendar, Download, Search, Filter, Eye, MoreHorizontal,
  Shield, AlertTriangle, CheckCircle, XCircle, Clock, User, Activity,
  TrendingUp, TrendingDown, Database, Lock, Unlock, Settings, Users,
  Zap, Target, Globe, Smartphone, Monitor, HardDrive, Network,
  Bell, Flag, Hash, Key, Fingerprint, MousePointer, LogIn, LogOut,
  FileCheck, FilePlus, FileX, Archive, Refresh, Share2, Edit3,
  CreditCard, MapPin, Wifi, WifiOff, Server, Terminal, Code, BarChart3, Laptop
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// 감사 로그 데이터
const auditLogs = [
  {
    id: 'AUDIT-2024-4001',
    timestamp: '2024-12-16 14:30:25',
    user: '김손해사정',
    userRole: '손해사정사',
    action: 'model_execution',
    category: 'ai_model',
    description: 'AI 모델 v3.2 실행 - 차량사고 손해 평가',
    ipAddress: '192.168.1.45',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    location: '서울시 강남구',
    device: 'Desktop',
    status: 'success',
    riskLevel: 'low',
    dataAccessed: ['고객정보', '사고이력', '차량정보'],
    duration: '2.3초',
    result: '자동승인',
    complianceFlags: [],
    sessionId: 'SES-2024-001'
  },
  {
    id: 'AUDIT-2024-4002',
    timestamp: '2024-12-16 14:28:15',
    user: '이관리자',
    userRole: '시스템관리자',
    action: 'data_access',
    category: 'data_governance',
    description: '고객 개인정보 데이터셋 접근',
    ipAddress: '10.0.0.15',
    userAgent: 'Chrome/121.0.0.0',
    location: '서울시 중구',
    device: 'Desktop',
    status: 'success',
    riskLevel: 'medium',
    dataAccessed: ['고객명', '주민등록번호', '연락처'],
    duration: '45초',
    result: '조회완료',
    complianceFlags: ['PII_ACCESS'],
    sessionId: 'SES-2024-002'
  },
  {
    id: 'AUDIT-2024-4003',
    timestamp: '2024-12-16 14:25:42',
    user: '박검토자',
    userRole: '품질검토자',
    action: 'login_attempt',
    category: 'authentication',
    description: '시스템 로그인 시도 - 실패 (잘못된 비밀번호)',
    ipAddress: '203.248.32.101',
    userAgent: 'Safari/17.2',
    location: '부산시 해운대구',
    device: 'Mobile',
    status: 'failed',
    riskLevel: 'high',
    dataAccessed: [],
    duration: '0.5초',
    result: '인증실패',
    complianceFlags: ['FAILED_LOGIN'],
    sessionId: null
  },
  {
    id: 'AUDIT-2024-4004',
    timestamp: '2024-12-16 14:20:18',
    user: '최데이터',
    userRole: '데이터분석가',
    action: 'report_generation',
    category: 'reporting',
    description: '월간 손해 동향 보고서 생성',
    ipAddress: '172.16.10.8',
    userAgent: 'Edge/121.0.0.0',
    location: '대전시 유성구',
    device: 'Desktop',
    status: 'success',
    riskLevel: 'low',
    dataAccessed: ['손해통계', '사고데이터', '정산내역'],
    duration: '12.7초',
    result: '보고서생성',
    complianceFlags: [],
    sessionId: 'SES-2024-003'
  },
  {
    id: 'AUDIT-2024-4005',
    timestamp: '2024-12-16 14:15:33',
    user: 'system_auto',
    userRole: '시스템',
    action: 'data_backup',
    category: 'system_maintenance',
    description: '일일 데이터베이스 자동 백업',
    ipAddress: 'localhost',
    userAgent: 'SystemProcess/1.0',
    location: '서울 데이터센터',
    device: 'Server',
    status: 'success',
    riskLevel: 'low',
    dataAccessed: ['전체DB'],
    duration: '8분 23초',
    result: '백업완료',
    complianceFlags: [],
    sessionId: 'SYS-BACKUP-001'
  },
  {
    id: 'AUDIT-2024-4006',
    timestamp: '2024-12-16 14:12:09',
    user: '정보안담당',
    userRole: '보안관리자',
    action: 'security_scan',
    category: 'security',
    description: '보안 취약점 스캔 실행',
    ipAddress: '10.0.0.5',
    userAgent: 'SecurityTool/2.1',
    location: '서울시 중구',
    device: 'Security Console',
    status: 'completed',
    riskLevel: 'critical',
    dataAccessed: ['시스템로그', '네트워크설정', '권한정보'],
    duration: '15분 42초',
    result: '3개 취약점 발견',
    complianceFlags: ['SECURITY_ALERT'],
    sessionId: 'SEC-SCAN-001'
  },
  {
    id: 'AUDIT-2024-4007',
    timestamp: '2024-12-16 14:08:55',
    user: '김외부감사',
    userRole: '외부감사인',
    action: 'compliance_review',
    category: 'compliance',
    description: '개인정보보호 감사 - 접근권한 검토',
    ipAddress: '118.235.12.45',
    userAgent: 'Firefox/121.0',
    location: '서울시 서초구',
    device: 'Laptop',
    status: 'in_progress',
    riskLevel: 'medium',
    dataAccessed: ['권한매트릭스', '접근로그', '정책문서'],
    duration: '진행중',
    result: '검토중',
    complianceFlags: ['EXTERNAL_AUDIT'],
    sessionId: 'EXT-AUDIT-001'
  }
];

// 활동 카테고리별 통계
const activityStats = [
  { category: '인증', count: 1250, percentage: 35, color: '#3b82f6' },
  { category: 'AI 모델 실행', count: 890, percentage: 25, color: '#10b981' },
  { category: '데이터 접근', count: 670, percentage: 19, color: '#f59e0b' },
  { category: '보고서 생성', count: 450, percentage: 13, color: '#8b5cf6' },
  { category: '시스템 관리', count: 290, percentage: 8, color: '#ef4444' }
];

// 사용자 활동 트렌드
const userActivityTrend = [
  { time: '00:00', logins: 12, api_calls: 45, data_access: 23, model_runs: 8 },
  { time: '04:00', logins: 5, api_calls: 15, data_access: 8, model_runs: 2 },
  { time: '08:00', logins: 89, api_calls: 234, data_access: 156, model_runs: 67 },
  { time: '12:00', logins: 145, api_calls: 456, data_access: 289, model_runs: 123 },
  { time: '16:00', logins: 98, api_calls: 321, data_access: 198, model_runs: 89 },
  { time: '20:00', logins: 34, api_calls: 87, data_access: 45, model_runs: 21 }
];

// 보안 알림 데이터
const securityAlerts = [
  {
    id: 'SEC-001',
    type: 'suspicious_activity',
    severity: 'high',
    title: '비정상적인 로그인 패턴 감지',
    description: '박검토자 계정에서 연속 로그인 실패 5회 감지',
    timestamp: '2024-12-16 14:25:42',
    status: 'active',
    affectedUser: '박검토자',
    recommendation: '계정 잠금 및 관리자 확인 필요'
  },
  {
    id: 'SEC-002',
    type: 'data_access_anomaly',
    severity: 'medium',
    title: '업무시간 외 데이터 접근',
    description: '주말 시간대 고객 개인정보 접근 시도',
    timestamp: '2024-12-14 23:15:30',
    status: 'investigating',
    affectedUser: '홍분석가',
    recommendation: '접근 사유 확인 및 정책 검토'
  },
  {
    id: 'SEC-003',
    type: 'privilege_escalation',
    severity: 'critical',
    title: '권한 상승 시도 감지',
    description: '일반 사용자가 관리자 권한 접근 시도',
    timestamp: '2024-12-16 10:45:12',
    status: 'resolved',
    affectedUser: '신신입',
    recommendation: '권한 체계 재검토 완료'
  }
];

// 규제 준수 현황
const complianceMetrics = [
  {
    regulation: '개인정보보호법',
    score: 94,
    requirements: 15,
    compliant: 14,
    nonCompliant: 1,
    lastAudit: '2024-12-01',
    nextAudit: '2025-03-01',
    status: 'compliant'
  },
  {
    regulation: '금융보안원 가이드라인',
    score: 87,
    requirements: 22,
    compliant: 19,
    nonCompliant: 3,
    lastAudit: '2024-11-15',
    nextAudit: '2025-02-15',
    status: 'warning'
  },
  {
    regulation: '전자금융거래법',
    score: 98,
    requirements: 12,
    compliant: 12,
    nonCompliant: 0,
    lastAudit: '2024-12-10',
    nextAudit: '2025-06-10',
    status: 'compliant'
  }
];

// 시간대별 활동 히트맵 데이터
const activityHeatmap = [
  { hour: 0, day: '월', activity: 5 },
  { hour: 1, day: '월', activity: 3 },
  { hour: 2, day: '월', activity: 2 },
  { hour: 8, day: '월', activity: 45 },
  { hour: 9, day: '월', activity: 89 },
  { hour: 10, day: '월', activity: 123 },
  { hour: 14, day: '월', activity: 156 },
  { hour: 16, day: '월', activity: 134 },
  // ... more data points
];

export function AuditPage() {
  const [selectedTimeRange, setSelectedTimeRange] = useState('24h');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedUser, setSelectedUser] = useState('all');
  const [selectedRiskLevel, setSelectedRiskLevel] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyAlerts, setShowOnlyAlerts] = useState(false);
  const [realTimeEnabled, setRealTimeEnabled] = useState(true);

  // 실시간 업데이트 시뮬레이션
  useEffect(() => {
    if (!realTimeEnabled) return;
    
    const interval = setInterval(() => {
      // 실제 구현에서는 여기서 새로운 감사 로그를 fetch
      toast.info('새로운 감사 로그가 수집되었습니다.');
    }, 30000);

    return () => clearInterval(interval);
  }, [realTimeEnabled]);

  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      const matchesCategory = selectedCategory === 'all' || log.category === selectedCategory;
      const matchesUser = selectedUser === 'all' || log.user === selectedUser;
      const matchesRiskLevel = selectedRiskLevel === 'all' || log.riskLevel === selectedRiskLevel;
      const matchesSearch = searchQuery === '' || 
        log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.action.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesAlerts = !showOnlyAlerts || log.complianceFlags.length > 0 || log.status === 'failed';
      
      return matchesCategory && matchesUser && matchesRiskLevel && matchesSearch && matchesAlerts;
    });
  }, [selectedCategory, selectedUser, selectedRiskLevel, searchQuery, showOnlyAlerts]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'failed': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'in_progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'completed': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-orange-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getAlertSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'login_attempt': return <LogIn className="w-4 h-4" />;
      case 'logout': return <LogOut className="w-4 h-4" />;
      case 'data_access': return <Database className="w-4 h-4" />;
      case 'model_execution': return <Zap className="w-4 h-4" />;
      case 'report_generation': return <FileText className="w-4 h-4" />;
      case 'security_scan': return <Shield className="w-4 h-4" />;
      case 'compliance_review': return <FileCheck className="w-4 h-4" />;
      case 'data_backup': return <Archive className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const exportAuditReport = () => {
    toast.success('감사 보고서가 생성되었습니다.');
  };

  const toggleRealTime = () => {
    setRealTimeEnabled(!realTimeEnabled);
    toast.info(realTimeEnabled ? '실시간 모니터링이 비활성화되었습니다.' : '실시간 모니터링이 활성화되었습니다.');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            감사 추적
          </h1>
          <p className="text-muted-foreground">
            시스템 활동 로깅 및 보안 모니터링
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={toggleRealTime}>
            <Activity className="w-4 h-4 mr-2" />
            실시간 {realTimeEnabled ? '활성' : '비활성'}
          </Button>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            일정 관리
          </Button>
          <Button variant="outline" onClick={exportAuditReport}>
            <Download className="w-4 h-4 mr-2" />
            감사 보고서
          </Button>
          <Button>
            <Shield className="w-4 h-4 mr-2" />
            보안 스캔
          </Button>
        </div>
      </div>

      {/* 주요 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">총 활동 로그</p>
                <p className="text-2xl font-bold">{auditLogs.length.toLocaleString()}</p>
              </div>
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">보안 알림</p>
                <p className="text-2xl font-bold">{securityAlerts.filter(a => a.status === 'active').length}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">규제 준수율</p>
                <p className="text-2xl font-bold">93%</p>
              </div>
              <FileCheck className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">활성 사용자</p>
                <p className="text-2xl font-bold">24</p>
              </div>
              <Users className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="logs" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
          <TabsTrigger value="logs">활동 로그</TabsTrigger>
          <TabsTrigger value="security">보안 모니터링</TabsTrigger>
          <TabsTrigger value="compliance">규제 준수</TabsTrigger>
          <TabsTrigger value="analytics">사용자 분석</TabsTrigger>
          <TabsTrigger value="reports">감사 보고서</TabsTrigger>
        </TabsList>

        {/* 활동 로그 */}
        <TabsContent value="logs" className="space-y-6">
          {/* 필터 및 검색 */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                <div>
                  <Input
                    placeholder="활동 검색..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full"
                  />
                </div>
                <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
                  <SelectTrigger>
                    <SelectValue placeholder="시간 범위" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1h">최근 1시간</SelectItem>
                    <SelectItem value="24h">최근 24시간</SelectItem>
                    <SelectItem value="7d">최근 7일</SelectItem>
                    <SelectItem value="30d">최근 30일</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="카테고리" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 카테고리</SelectItem>
                    <SelectItem value="authentication">인증</SelectItem>
                    <SelectItem value="ai_model">AI 모델</SelectItem>
                    <SelectItem value="data_governance">데이터 거버넌스</SelectItem>
                    <SelectItem value="reporting">보고서</SelectItem>
                    <SelectItem value="security">보안</SelectItem>
                    <SelectItem value="compliance">규제 준수</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedRiskLevel} onValueChange={setSelectedRiskLevel}>
                  <SelectTrigger>
                    <SelectValue placeholder="위험도" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 위험도</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="alerts-only"
                    checked={showOnlyAlerts}
                    onCheckedChange={setShowOnlyAlerts}
                  />
                  <label htmlFor="alerts-only" className="text-sm">
                    알림만
                  </label>
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  고급 필터
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 활동 로그 목록 */}
          <div className="space-y-4">
            {filteredLogs.map((log) => (
              <Card key={log.id}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {getActionIcon(log.action)}
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="font-medium">{log.description}</span>
                            <Badge className={getStatusColor(log.status)}>
                              {log.status === 'success' ? '성공' :
                               log.status === 'failed' ? '실패' :
                               log.status === 'in_progress' ? '진행중' : '완료'}
                            </Badge>
                            {log.complianceFlags.length > 0 && (
                              <Badge className="bg-orange-100 text-orange-800">
                                규제 알림
                              </Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            ID: {log.id} | {log.timestamp}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`text-sm font-medium ${getRiskLevelColor(log.riskLevel)}`}>
                          {log.riskLevel.toUpperCase()}
                        </span>
                        <Button size="sm" variant="outline">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* 상세 정보 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">사용자</span>
                        <div className="font-medium">{log.user} ({log.userRole})</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">위치</span>
                        <div className="font-medium">{log.location}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">기기</span>
                        <div className="font-medium">{log.device}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">소요시간</span>
                        <div className="font-medium">{log.duration}</div>
                      </div>
                    </div>

                    {/* 접근한 데이터 */}
                    {log.dataAccessed.length > 0 && (
                      <div>
                        <span className="text-sm text-muted-foreground">접근 데이터</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {log.dataAccessed.map((data, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {data}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* 기술적 정보 */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
                      <div>IP: {log.ipAddress}</div>
                      <div>세션: {log.sessionId}</div>
                    </div>

                    {/* 액션 버튼 */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        상세보기
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share2 className="w-4 h-4 mr-1" />
                        공유
                      </Button>
                      {log.complianceFlags.length > 0 && (
                        <Button size="sm" variant="outline">
                          <Flag className="w-4 h-4 mr-1" />
                          규제 검토
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 보안 모니터링 */}
        <TabsContent value="security" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 보안 알림 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  보안 알림
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {securityAlerts.map((alert) => (
                    <div key={alert.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium">{alert.title}</h4>
                            <Badge className={getAlertSeverityColor(alert.severity)}>
                              {alert.severity.toUpperCase()}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{alert.description}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm mt-3">
                        <div>
                          <span className="text-muted-foreground">대상 사용자</span>
                          <div className="font-medium">{alert.affectedUser}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">발생 시간</span>
                          <div className="font-medium">{alert.timestamp}</div>
                        </div>
                      </div>
                      <div className="mt-3 p-3 bg-muted rounded text-sm">
                        <strong>권장 조치:</strong> {alert.recommendation}
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button size="sm">조치</Button>
                        <Button size="sm" variant="outline">상세보기</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 활동 패턴 분석 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  시간대별 활동 패턴
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={userActivityTrend}>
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
                      <Line 
                        type="monotone" 
                        dataKey="logins" 
                        stroke="rgb(59, 130, 246)" 
                        strokeWidth={2}
                        name="로그인"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="api_calls" 
                        stroke="rgb(34, 197, 94)" 
                        strokeWidth={2}
                        name="API 호출"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="data_access" 
                        stroke="rgb(245, 158, 11)" 
                        strokeWidth={2}
                        name="데이터 접근"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="model_runs" 
                        stroke="rgb(139, 92, 246)" 
                        strokeWidth={2}
                        name="모델 실행"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 활동 카테고리별 분포 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                활동 카테고리별 분포
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={activityStats}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="count"
                      >
                        {activityStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="space-y-4">
                  {activityStats.map((stat, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded"
                          style={{ backgroundColor: stat.color }}
                        />
                        <span className="font-medium">{stat.category}</span>
                      </div>
                      <div className="text-right">
                        <div className="font-bold">{stat.count.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">{stat.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 규제 준수 */}
        <TabsContent value="compliance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {complianceMetrics.map((compliance, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <FileCheck className="w-5 h-5" />
                      {compliance.regulation}
                    </CardTitle>
                    <Badge className={
                      compliance.status === 'compliant' ? 'bg-green-100 text-green-800' :
                      'bg-orange-100 text-orange-800'
                    }>
                      {compliance.status === 'compliant' ? '준수' : '주의'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* 준수 점수 */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>준수 점수</span>
                        <span className="font-medium">{compliance.score}%</span>
                      </div>
                      <Progress value={compliance.score} className="h-2" />
                    </div>

                    {/* 요구사항 현황 */}
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-2 bg-green-50 dark:bg-green-950/20 rounded">
                        <div className="text-lg font-bold text-green-700 dark:text-green-300">
                          {compliance.compliant}
                        </div>
                        <div className="text-xs text-green-600 dark:text-green-400">준수</div>
                      </div>
                      <div className="p-2 bg-red-50 dark:bg-red-950/20 rounded">
                        <div className="text-lg font-bold text-red-700 dark:text-red-300">
                          {compliance.nonCompliant}
                        </div>
                        <div className="text-xs text-red-600 dark:text-red-400">미준수</div>
                      </div>
                    </div>

                    {/* 감사 일정 */}
                    <div className="text-sm">
                      <div className="flex justify-between mb-1">
                        <span className="text-muted-foreground">마지막 감사</span>
                        <span>{compliance.lastAudit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">다음 감사</span>
                        <span>{compliance.nextAudit}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        상세보기
                      </Button>
                      <Button size="sm" variant="outline">
                        <Download className="w-4 h-4 mr-1" />
                        보고서
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 규제 준수 이벤트 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                규제 준수 이벤트 타임라인
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: '2024-12-16', event: '개인정보 접근 로그 생성', type: 'auto', status: 'completed' },
                  { date: '2024-12-15', event: '금융보안원 가이드라인 검토', type: 'manual', status: 'in_progress' },
                  { date: '2024-12-14', event: '전자금융거래법 준수 확인', type: 'audit', status: 'completed' },
                  { date: '2024-12-13', event: '데이터 보존 정책 위반 감지', type: 'alert', status: 'resolved' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${
                      item.status === 'completed' ? 'bg-green-500' :
                      item.status === 'in_progress' ? 'bg-blue-500' : 'bg-orange-500'
                    }`} />
                    <div className="flex-1">
                      <div className="font-medium">{item.event}</div>
                      <div className="text-sm text-muted-foreground">{item.date}</div>
                    </div>
                    <Badge className={
                      item.type === 'auto' ? 'bg-blue-100 text-blue-800' :
                      item.type === 'manual' ? 'bg-green-100 text-green-800' :
                      item.type === 'audit' ? 'bg-purple-100 text-purple-800' :
                      'bg-orange-100 text-orange-800'
                    }>
                      {item.type === 'auto' ? '자동' :
                       item.type === 'manual' ? '수동' :
                       item.type === 'audit' ? '감사' : '알림'}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 사용자 분석 */}
        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 사용자별 활동 현황 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  사용자별 활동 현황
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { user: '김손해사정', role: '손해사정사', actions: 156, lastActive: '방금 전', riskScore: 'low' },
                    { user: '이관리자', role: '시스템관리자', actions: 89, lastActive: '5분 전', riskScore: 'medium' },
                    { user: '박검토자', role: '품질검토자', actions: 23, lastActive: '2시간 전', riskScore: 'high' },
                    { user: '최데이터', role: '데이터분석가', actions: 67, lastActive: '30분 전', riskScore: 'low' },
                    { user: '정보안담당', role: '보안관리자', actions: 45, lastActive: '1시간 전', riskScore: 'critical' }
                  ].map((user, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <User className="w-8 h-8 p-1 bg-muted rounded-full" />
                        <div>
                          <div className="font-medium">{user.user}</div>
                          <div className="text-sm text-muted-foreground">{user.role}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{user.actions} 활동</div>
                        <div className="text-sm text-muted-foreground">{user.lastActive}</div>
                        <div className={`text-xs font-medium ${getRiskLevelColor(user.riskScore)}`}>
                          {user.riskScore.toUpperCase()}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 접근 패턴 분석 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  접근 패턴 분석
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-medium mb-3">기기별 접근</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Monitor className="w-4 h-4" />
                          <span>Desktop</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-muted rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{width: '65%'}}></div>
                          </div>
                          <span className="text-sm">65%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Smartphone className="w-4 h-4" />
                          <span>Mobile</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-muted rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full" style={{width: '25%'}}></div>
                          </div>
                          <span className="text-sm">25%</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <Laptop className="w-4 h-4" />
                          <span>Laptop</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-20 bg-muted rounded-full h-2">
                            <div className="bg-orange-500 h-2 rounded-full" style={{width: '10%'}}></div>
                          </div>
                          <span className="text-sm">10%</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-3">네트워크 상태</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-3 bg-green-50 dark:bg-green-950/20 rounded text-center">
                        <Wifi className="w-6 h-6 mx-auto mb-1 text-green-600" />
                        <div className="text-sm font-medium">안전한 연결</div>
                        <div className="text-lg font-bold text-green-600">89%</div>
                      </div>
                      <div className="p-3 bg-orange-50 dark:bg-orange-950/20 rounded text-center">
                        <WifiOff className="w-6 h-6 mx-auto mb-1 text-orange-600" />
                        <div className="text-sm font-medium">의심스러운 IP</div>
                        <div className="text-lg font-bold text-orange-600">11%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* 감사 보고서 */}
        <TabsContent value="reports" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5" />
                감사 보고서 생성
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: '일일 활동 보고서', description: '하루 동안의 모든 시스템 활동', icon: Calendar },
                  { title: '보안 감사 보고서', description: '보안 이벤트 및 위협 분석', icon: Shield },
                  { title: '규제 준수 보고서', description: '법적 요구사항 준수 현황', icon: FileCheck },
                  { title: '사용자 행동 분석', description: '사용자 활동 패턴 및 이상 징후', icon: Users }
                ].map((report, index) => (
                  <Card key={index} className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardContent className="p-6 text-center">
                      <report.icon className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                      <h3 className="font-medium mb-2">{report.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{report.description}</p>
                      <Button size="sm" className="w-full">
                        <Download className="w-4 h-4 mr-2" />
                        생성
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* 예약된 보고서 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                예약된 보고서
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: '주간 보안 요약', schedule: '매주 월요일 09:00', nextRun: '2024-12-23 09:00', status: 'active' },
                  { name: '월간 규제 준수', schedule: '매월 첫째 주 금요일', nextRun: '2025-01-03 10:00', status: 'active' },
                  { name: '분기별 감사 보고서', schedule: '분기 말 주 월요일', nextRun: '2025-03-31 08:00', status: 'scheduled' }
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">{report.name}</div>
                      <div className="text-sm text-muted-foreground">{report.schedule}</div>
                      <div className="text-sm text-muted-foreground">다음 실행: {report.nextRun}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={
                        report.status === 'active' ? 'bg-green-100 text-green-800' :
                        'bg-blue-100 text-blue-800'
                      }>
                        {report.status === 'active' ? '활성' : '예약됨'}
                      </Badge>
                      <Button size="sm" variant="outline">
                        <Settings className="w-4 h-4" />
                      </Button>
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