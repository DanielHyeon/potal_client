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
  Database, Shield, Users, Search, Filter, Eye, Lock, AlertTriangle, 
  CheckCircle, XCircle, MoreHorizontal, FileText, Download, Upload,
  Calendar, Clock, Target, TrendingUp, TrendingDown, Activity,
  UserCheck, Settings, AlertCircle, Info, Globe, Scale,
  Key, Fingerprint, ShieldCheck, FileCheck, BookOpen, Archive
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// 데이터 자산 카탈로그
const dataAssets = [
  {
    id: 'DS001',
    name: '고객 개인정보 데이터셋',
    category: 'customer_data',
    description: '고객 기본 정보, 연락처, 금융 정보 포함',
    owner: '김데이터',
    steward: '이관리',
    classification: 'confidential',
    sensitivity: 'high',
    piiFields: ['이름', '주민등록번호', '전화번호', '주소', '이메일'],
    qualityScore: 92,
    lastUpdated: '2024-12-10',
    recordCount: 1240000,
    usage: 'active',
    compliance: {
      gdpr: true,
      pipeda: true,
      kpipa: true
    },
    retention: '7년',
    location: 'AWS S3 - 서울 리전',
    encryption: 'AES-256'
  },
  {
    id: 'DS002',
    name: '보험청구 이력 데이터',
    category: 'claims_data',
    description: '보험 청구 내역, 심사 결과, 지급 정보',
    owner: '박청구',
    steward: '최심사',
    classification: 'internal',
    sensitivity: 'medium',
    piiFields: ['계좌번호', '의료정보'],
    qualityScore: 87,
    lastUpdated: '2024-12-12',
    recordCount: 890000,
    usage: 'active',
    compliance: {
      gdpr: true,
      pipeda: false,
      kpipa: true
    },
    retention: '5년',
    location: 'Azure Blob - 한국 중부',
    encryption: 'AES-256'
  },
  {
    id: 'DS003',
    name: '차량 사고 데이터',
    category: 'accident_data',
    description: '교통사고 정보, 차량 손상 데이터, 사진',
    owner: '정사고',
    steward: '윤분석',
    classification: 'public',
    sensitivity: 'low',
    piiFields: ['차량번호'],
    qualityScore: 95,
    lastUpdated: '2024-12-15',
    recordCount: 450000,
    usage: 'active',
    compliance: {
      gdpr: false,
      pipeda: true,
      kpipa: true
    },
    retention: '10년',
    location: 'GCP Cloud Storage',
    encryption: 'AES-128'
  },
  {
    id: 'DS004',
    name: '의료진 진단서 데이터',
    category: 'medical_data',
    description: '의료진 진단서, 치료 기록, 처방전',
    owner: '강의료',
    steward: '홍진료',
    classification: 'restricted',
    sensitivity: 'critical',
    piiFields: ['환자명', '주민등록번호', '병력', '처방정보'],
    qualityScore: 98,
    lastUpdated: '2024-12-14',
    recordCount: 320000,
    usage: 'active',
    compliance: {
      gdpr: true,
      pipeda: true,
      kpipa: true
    },
    retention: '30년',
    location: 'On-premise 보안 서버',
    encryption: 'AES-256 + HSM'
  }
];

// 데이터 품질 메트릭
const qualityMetrics = [
  { name: '완전성', score: 94, target: 95, trend: 'up' },
  { name: '정확성', score: 91, target: 90, trend: 'up' },
  { name: '일관성', score: 87, target: 85, trend: 'stable' },
  { name: '유효성', score: 96, target: 95, trend: 'up' },
  { name: '고유성', score: 89, target: 90, trend: 'down' },
  { name: '적시성', score: 93, target: 90, trend: 'up' }
];

// 접근 권한 관리
const accessRights = [
  {
    dataAsset: 'DS001',
    user: '김데이터',
    role: '데이터 소유자',
    permissions: ['read', 'write', 'delete', 'admin'],
    grantedDate: '2024-01-15',
    expiryDate: '2025-01-15',
    lastAccess: '2024-12-15 09:30',
    status: 'active'
  },
  {
    dataAsset: 'DS001',
    user: '이분석가',
    role: '데이터 분석가',
    permissions: ['read'],
    grantedDate: '2024-06-01',
    expiryDate: '2024-12-31',
    lastAccess: '2024-12-14 16:45',
    status: 'active'
  },
  {
    dataAsset: 'DS002',
    user: '박청구',
    role: '데이터 소유자',
    permissions: ['read', 'write', 'admin'],
    grantedDate: '2024-03-01',
    expiryDate: '2025-03-01',
    lastAccess: '2024-12-15 11:20',
    status: 'active'
  },
  {
    dataAsset: 'DS003',
    user: '최검토',
    role: '데이터 검토자',
    permissions: ['read'],
    grantedDate: '2024-11-01',
    expiryDate: '2024-12-20',
    lastAccess: '2024-12-10 14:15',
    status: 'expiring'
  }
];

// 규제 준수 현황
const complianceStatus = [
  {
    regulation: 'GDPR',
    fullName: '일반 개인정보 보호법',
    applicableAssets: 3,
    compliantAssets: 2,
    nonCompliantAssets: 1,
    inProgressAssets: 0,
    score: 67,
    lastAudit: '2024-11-15',
    nextAudit: '2025-05-15',
    status: 'warning'
  },
  {
    regulation: 'K-PIPA',
    fullName: '개인정보보호법',
    applicableAssets: 4,
    compliantAssets: 4,
    nonCompliantAssets: 0,
    inProgressAssets: 0,
    score: 100,
    lastAudit: '2024-12-01',
    nextAudit: '2025-06-01',
    status: 'compliant'
  },
  {
    regulation: 'PIPEDA',
    fullName: '개인정보보호 및 전자문서법',
    applicableAssets: 2,
    compliantAssets: 1,
    nonCompliantAssets: 1,
    inProgressAssets: 0,
    score: 50,
    lastAudit: '2024-10-20',
    nextAudit: '2025-04-20',
    status: 'risk'
  }
];

// PII 필드 관리
const piiFields = [
  {
    fieldName: '주민등록번호',
    dataAssets: ['DS001', 'DS004'],
    classification: 'critical',
    protectionMethod: '암호화 + 마스킹',
    accessCount: 1250,
    lastAccessed: '2024-12-15 14:30',
    complianceRules: ['K-PIPA 제24조', 'GDPR Article 32']
  },
  {
    fieldName: '이름',
    dataAssets: ['DS001', 'DS004'],
    classification: 'high',
    protectionMethod: '마스킹',
    accessCount: 8900,
    lastAccessed: '2024-12-15 16:45',
    complianceRules: ['K-PIPA 제29조', 'GDPR Article 6']
  },
  {
    fieldName: '전화번호',
    dataAssets: ['DS001'],
    classification: 'medium',
    protectionMethod: '부분 마스킹',
    accessCount: 4560,
    lastAccessed: '2024-12-15 12:20',
    complianceRules: ['K-PIPA 제17조']
  },
  {
    fieldName: '의료정보',
    dataAssets: ['DS002', 'DS004'],
    classification: 'critical',
    protectionMethod: '암호화 + 접근제어',
    accessCount: 320,
    lastAccessed: '2024-12-14 09:15',
    complianceRules: ['의료법 제21조', 'GDPR Article 9']
  }
];

// 데이터 품질 트렌드
const qualityTrendData = [
  { month: '8월', completeness: 91, accuracy: 88, consistency: 85, validity: 92 },
  { month: '9월', completeness: 92, accuracy: 89, consistency: 86, validity: 94 },
  { month: '10월', completeness: 93, accuracy: 90, consistency: 86, validity: 95 },
  { month: '11월', completeness: 94, accuracy: 91, consistency: 87, validity: 96 },
  { month: '12월', completeness: 94, accuracy: 91, consistency: 87, validity: 96 }
];

export function DataGovernancePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedClassification, setSelectedClassification] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPIIOnly, setShowPIIOnly] = useState(false);

  const filteredAssets = useMemo(() => {
    return dataAssets.filter(asset => {
      const matchesCategory = selectedCategory === 'all' || asset.category === selectedCategory;
      const matchesClassification = selectedClassification === 'all' || asset.classification === selectedClassification;
      const matchesSearch = searchQuery === '' || 
        asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPII = !showPIIOnly || asset.piiFields.length > 0;
      
      return matchesCategory && matchesClassification && matchesSearch && matchesPII;
    });
  }, [selectedCategory, selectedClassification, searchQuery, showPIIOnly]);

  const getClassificationColor = (classification: string) => {
    switch (classification) {
      case 'public': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'internal': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'confidential': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'restricted': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const getSensitivityColor = (sensitivity: string) => {
    switch (sensitivity) {
      case 'low': return 'text-green-600';
      case 'medium': return 'text-yellow-600';
      case 'high': return 'text-orange-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getComplianceStatusColor = (status: string) => {
    switch (status) {
      case 'compliant': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'warning': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300';
      case 'risk': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    }
  };

  const requestAccess = (assetId: string) => {
    toast.success(`${assetId} 데이터셋에 대한 접근 권한을 요청했습니다.`);
  };

  const downloadCatalog = () => {
    toast.success('데이터 카탈로그가 다운로드되었습니다.');
  };

  const runQualityCheck = () => {
    toast.info('데이터 품질 검사를 시작합니다...');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            데이터 거버넌스
          </h1>
          <p className="text-muted-foreground">
            데이터 자산 관리 및 규제 준수 모니터링
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline">
            <FileText className="w-4 h-4 mr-2" />
            정책 문서
          </Button>
          <Button variant="outline" onClick={downloadCatalog}>
            <Download className="w-4 h-4 mr-2" />
            카탈로그 다운로드
          </Button>
          <Button onClick={runQualityCheck}>
            <Shield className="w-4 h-4 mr-2" />
            품질 검사 실행
          </Button>
        </div>
      </div>

      {/* 주요 지표 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">총 데이터 자산</p>
                <p className="text-2xl font-bold">{dataAssets.length}</p>
              </div>
              <Database className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">평균 품질 점수</p>
                <p className="text-2xl font-bold">93%</p>
              </div>
              <Target className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">PII 필드</p>
                <p className="text-2xl font-bold">{piiFields.length}</p>
              </div>
              <Shield className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">규제 준수율</p>
                <p className="text-2xl font-bold">72%</p>
              </div>
              <Scale className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="catalog" className="w-full">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5">
          <TabsTrigger value="catalog">데이터 카탈로그</TabsTrigger>
          <TabsTrigger value="pii">민감정보 관리</TabsTrigger>
          <TabsTrigger value="quality">품질 모니터링</TabsTrigger>
          <TabsTrigger value="access">접근 권한</TabsTrigger>
          <TabsTrigger value="compliance">규제 준수</TabsTrigger>
        </TabsList>

        {/* 데이터 자산 카탈로그 */}
        <TabsContent value="catalog" className="space-y-6">
          {/* 필터 및 검색 */}
          <Card>
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div>
                  <Input
                    placeholder="데이터셋 검색..."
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
                    <SelectItem value="all">전체 카테고리</SelectItem>
                    <SelectItem value="customer_data">고객 데이터</SelectItem>
                    <SelectItem value="claims_data">청구 데이터</SelectItem>
                    <SelectItem value="accident_data">사고 데이터</SelectItem>
                    <SelectItem value="medical_data">의료 데이터</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={selectedClassification} onValueChange={setSelectedClassification}>
                  <SelectTrigger>
                    <SelectValue placeholder="분류 선택" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체 분류</SelectItem>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="internal">Internal</SelectItem>
                    <SelectItem value="confidential">Confidential</SelectItem>
                    <SelectItem value="restricted">Restricted</SelectItem>
                  </SelectContent>
                </Select>
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="pii-only"
                    checked={showPIIOnly}
                    onCheckedChange={setShowPIIOnly}
                  />
                  <label htmlFor="pii-only" className="text-sm">
                    PII 포함만
                  </label>
                </div>
                <Button variant="outline">
                  <Filter className="w-4 h-4 mr-2" />
                  고급 필터
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 데이터 자산 목록 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredAssets.map((asset) => (
              <Card key={asset.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2">
                        <Database className="w-5 h-5" />
                        {asset.name}
                      </CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {asset.description}
                      </p>
                    </div>
                    <Badge className={getClassificationColor(asset.classification)}>
                      {asset.classification.toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* 기본 정보 */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">소유자</span>
                        <div className="font-medium">{asset.owner}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">스튜어드</span>
                        <div className="font-medium">{asset.steward}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">레코드 수</span>
                        <div className="font-medium">{asset.recordCount.toLocaleString()}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">마지막 업데이트</span>
                        <div className="font-medium">{asset.lastUpdated}</div>
                      </div>
                    </div>

                    {/* 품질 점수 */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>데이터 품질 점수</span>
                        <span className="font-medium">{asset.qualityScore}%</span>
                      </div>
                      <Progress value={asset.qualityScore} className="h-2" />
                    </div>

                    {/* 민감도 및 PII */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">민감도:</span>
                        <span className={`text-sm font-medium ${getSensitivityColor(asset.sensitivity)}`}>
                          {asset.sensitivity.toUpperCase()}
                        </span>
                      </div>
                      {asset.piiFields.length > 0 && (
                        <Badge variant="outline" className="text-xs">
                          PII {asset.piiFields.length}개 필드
                        </Badge>
                      )}
                    </div>

                    {/* 규제 준수 */}
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">규제 준수</p>
                      <div className="flex gap-2">
                        {Object.entries(asset.compliance).map(([key, compliant]) => (
                          <Badge 
                            key={key} 
                            className={compliant ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                          >
                            {key.toUpperCase()} {compliant ? '✓' : '✗'}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* 액션 버튼 */}
                    <div className="flex gap-2 pt-4 border-t">
                      <Button size="sm" variant="outline">
                        <Eye className="w-4 h-4 mr-1" />
                        상세보기
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => requestAccess(asset.id)}>
                        <Key className="w-4 h-4 mr-1" />
                        접근 요청
                      </Button>
                      <Button size="sm" variant="outline">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 민감정보 관리 */}
        <TabsContent value="pii" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Fingerprint className="w-5 h-5" />
                PII 필드 관리
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {piiFields.map((field, index) => (
                  <div key={index} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h4 className="font-medium">{field.fieldName}</h4>
                          <Badge className={
                            field.classification === 'critical' ? 'bg-red-100 text-red-800' :
                            field.classification === 'high' ? 'bg-orange-100 text-orange-800' :
                            'bg-yellow-100 text-yellow-800'
                          }>
                            {field.classification.toUpperCase()}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          보호 방법: {field.protectionMethod}
                        </p>
                      </div>
                      <div className="text-right text-sm">
                        <div className="font-medium">{field.accessCount.toLocaleString()}회 접근</div>
                        <div className="text-muted-foreground">마지막: {field.lastAccessed}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">연관 데이터셋</span>
                        <div className="flex gap-1 mt-1">
                          {field.dataAssets.map((assetId) => (
                            <Badge key={assetId} variant="outline">{assetId}</Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">준수 규정</span>
                        <div className="text-xs mt-1">
                          {field.complianceRules.join(', ')}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Settings className="w-4 h-4 mr-1" />
                        보호 설정
                      </Button>
                      <Button size="sm" variant="outline">
                        <Activity className="w-4 h-4 mr-1" />
                        접근 이력
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 품질 모니터링 */}
        <TabsContent value="quality" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 품질 메트릭 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  데이터 품질 메트릭
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {qualityMetrics.map((metric, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{metric.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{metric.score}%</span>
                          {metric.trend === 'up' ? (
                            <TrendingUp className="w-4 h-4 text-green-600" />
                          ) : metric.trend === 'down' ? (
                            <TrendingDown className="w-4 h-4 text-red-600" />
                          ) : (
                            <Activity className="w-4 h-4 text-gray-600" />
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={metric.score} className="flex-1 h-2" />
                        <span className="text-xs text-muted-foreground w-12">
                          목표: {metric.target}%
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* 품질 트렌드 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  품질 트렌드
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={qualityTrendData}>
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
                      <Line 
                        type="monotone" 
                        dataKey="completeness" 
                        stroke="rgb(59, 130, 246)" 
                        strokeWidth={2}
                        name="완전성"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="accuracy" 
                        stroke="rgb(34, 197, 94)" 
                        strokeWidth={2}
                        name="정확성"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="consistency" 
                        stroke="rgb(245, 158, 11)" 
                        strokeWidth={2}
                        name="일관성"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="validity" 
                        stroke="rgb(139, 92, 246)" 
                        strokeWidth={2}
                        name="유효성"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 품질 이슈 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                품질 이슈 및 개선 사항
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { asset: 'DS002', issue: '중복 레코드 발견', severity: 'medium', count: 145 },
                  { asset: 'DS001', issue: '누락된 필수 필드', severity: 'high', count: 23 },
                  { asset: 'DS003', issue: '데이터 형식 불일치', severity: 'low', count: 67 },
                  { asset: 'DS004', issue: '날짜 형식 오류', severity: 'medium', count: 8 }
                ].map((issue, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`w-4 h-4 ${
                        issue.severity === 'high' ? 'text-red-600' :
                        issue.severity === 'medium' ? 'text-orange-600' : 'text-yellow-600'
                      }`} />
                      <div>
                        <div className="font-medium">{issue.asset}: {issue.issue}</div>
                        <div className="text-sm text-muted-foreground">{issue.count}건 발견</div>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      조치
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 접근 권한 */}
        <TabsContent value="access" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                데이터 접근 권한 관리
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {accessRights.map((access, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <UserCheck className="w-4 h-4" />
                          <span className="font-medium">{access.user}</span>
                          <Badge variant="outline">{access.role}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          데이터셋: {access.dataAsset}
                        </p>
                      </div>
                      <Badge className={
                        access.status === 'active' ? 'bg-green-100 text-green-800' :
                        access.status === 'expiring' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }>
                        {access.status === 'active' ? '활성' :
                         access.status === 'expiring' ? '만료임박' : '비활성'}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-muted-foreground">권한</span>
                        <div className="font-medium">{access.permissions.join(', ')}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">부여일</span>
                        <div className="font-medium">{access.grantedDate}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">만료일</span>
                        <div className="font-medium">{access.expiryDate}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">마지막 접근</span>
                        <div className="font-medium">{access.lastAccess}</div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Settings className="w-4 h-4 mr-1" />
                        권한 수정
                      </Button>
                      <Button size="sm" variant="outline">
                        <Clock className="w-4 h-4 mr-1" />
                        연장 요청
                      </Button>
                      <Button size="sm" variant="outline">
                        <Activity className="w-4 h-4 mr-1" />
                        접근 로그
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 규제 준수 */}
        <TabsContent value="compliance" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {complianceStatus.map((compliance, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Scale className="w-5 h-5" />
                      {compliance.regulation}
                    </CardTitle>
                    <Badge className={getComplianceStatusColor(compliance.status)}>
                      {compliance.status === 'compliant' ? '준수' :
                       compliance.status === 'warning' ? '주의' : '위험'}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {compliance.fullName}
                  </p>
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

                    {/* 적용 대상 자산 */}
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-2 bg-green-50 dark:bg-green-950/20 rounded">
                        <div className="text-lg font-bold text-green-700 dark:text-green-300">
                          {compliance.compliantAssets}
                        </div>
                        <div className="text-xs text-green-600 dark:text-green-400">준수</div>
                      </div>
                      <div className="p-2 bg-red-50 dark:bg-red-950/20 rounded">
                        <div className="text-lg font-bold text-red-700 dark:text-red-300">
                          {compliance.nonCompliantAssets}
                        </div>
                        <div className="text-xs text-red-600 dark:text-red-400">미준수</div>
                      </div>
                    </div>

                    {/* 감사 정보 */}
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
                        <FileCheck className="w-4 h-4 mr-1" />
                        감사 보고서
                      </Button>
                      <Button size="sm" variant="outline">
                        <BookOpen className="w-4 h-4 mr-1" />
                        가이드
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 규제 준수 로드맵 */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                규제 준수 로드맵
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: '2024-12-20', task: 'PIPEDA 미준수 자산 개선', status: 'in_progress' },
                  { date: '2024-12-31', task: 'K-PIPA 연간 개인정보 영향평가', status: 'pending' },
                  { date: '2025-01-15', task: 'GDPR Article 30 기록 업데이트', status: 'pending' },
                  { date: '2025-02-28', task: '데이터 보존 정책 검토', status: 'pending' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${
                      item.status === 'completed' ? 'bg-green-500' :
                      item.status === 'in_progress' ? 'bg-blue-500' : 'bg-gray-300'
                    }`} />
                    <div className="flex-1">
                      <div className="font-medium">{item.task}</div>
                      <div className="text-sm text-muted-foreground">{item.date}</div>
                    </div>
                    <Badge className={
                      item.status === 'completed' ? 'bg-green-100 text-green-800' :
                      item.status === 'in_progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-orange-100 text-orange-800'
                    }>
                      {item.status === 'completed' ? '완료' :
                       item.status === 'in_progress' ? '진행중' : '예정'}
                    </Badge>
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