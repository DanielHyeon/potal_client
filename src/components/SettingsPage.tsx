import { useState, useEffect, useCallback } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { TabNavigation, TabPanel } from './TabNavigation';
import { AvatarUpload } from './AvatarUpload';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Checkbox } from './ui/checkbox';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Settings, User, Bell, Shield, Database, Palette, Save, RotateCcw,
  Monitor, Smartphone, Mail, MessageSquare, Lock, Unlock, Eye, EyeOff,
  Globe, Calendar, Clock, Zap, Download, Upload, RefreshCw, AlertTriangle,
  CheckCircle, Server, Cpu, HardDrive, Wifi, Activity, Moon, Sun, 
  Volume2, VolumeOff, Trash2, Edit, Plus, Minus, Search, Filter,
  Key, Fingerprint, UserCheck, Users, CreditCard, Building, MapPin,
  Phone, Languages, Accessibility, BellRing, BellOff, Smartphone as Mobile,
  Desktop, Tablet, Brain, Target, BarChart3, TrendingUp, AlertCircle, LogOut
} from 'lucide-react';
import { useTheme } from './ThemeProvider';
import { toast } from 'sonner@2.0.3';

// 사용자 정보
const currentUser = {
  id: 'USR-2024-001',
  name: '김손해사정',
  email: 'kim.adjuster@insurance.co.kr',
  role: '수석 손해사정사',
  department: '손해사정팀',
  level: 'Senior',
  avatar: '/api/placeholder/100/100',
  joinDate: '2020-03-15',
  lastLogin: '2024-12-16 09:30:25',
  permissions: [
    'case_review', 'model_execution', 'data_access', 'system_config',
    'user_management', 'audit_view', 'export_data', 'advanced_analytics'
  ],
  preferences: {
    language: 'ko',
    timezone: 'Asia/Seoul',
    dateFormat: 'YYYY-MM-DD',
    numberFormat: 'korean',
    theme: 'system',
    notifications: true,
    emailAlerts: true,
    soundEnabled: true,
    autoSave: true,
    compactMode: false
  }
};

// 시스템 파라미터
const systemParameters = {
  fraudDetection: {
    confidenceThreshold: 85,
    riskScoreThreshold: 70,
    autoApprovalThreshold: 90,
    manualReviewThreshold: 60,
    maxProcessingTime: 300,
    retryAttempts: 3
  },
  dataRetention: {
    logRetentionDays: 365,
    tempFileRetentionHours: 24,
    sessionTimeoutMinutes: 30,
    backupFrequencyHours: 6,
    archiveAfterDays: 90
  },
  performance: {
    maxConcurrentUsers: 100,
    maxUploadSizeMB: 50,
    cacheExpiryMinutes: 60,
    rateLimitPerMinute: 1000,
    queryTimeoutSeconds: 30
  },
  integration: {
    apiTimeoutSeconds: 30,
    webhookRetryAttempts: 3,
    batchProcessingSize: 100,
    syncFrequencyMinutes: 15
  }
};

// 알림 설정
const notificationSettings = {
  email: {
    enabled: true,
    caseUpdates: true,
    systemAlerts: true,
    weeklyReports: true,
    securityNotices: true,
    maintenanceAlerts: false,
    marketingEmails: false,
    frequency: 'immediate'
  },
  push: {
    enabled: true,
    criticalAlerts: true,
    caseAssignments: true,
    approvalRequests: true,
    systemStatus: false,
    reminders: true,
    sound: true,
    vibration: true
  },
  desktop: {
    enabled: true,
    showPreview: false,
    criticalOnly: false,
    quietHours: {
      enabled: true,
      start: '22:00',
      end: '08:00'
    }
  },
  mobile: {
    enabled: true,
    badge: true,
    banner: true,
    sound: 'default',
    vibration: 'default'
  }
};

// 시스템 상태
const systemStatus = [
  { name: 'API 서비스', status: 'online', uptime: '99.9%', color: 'bg-green-500', load: 23 },
  { name: '데이터베이스', status: 'online', uptime: '99.8%', color: 'bg-green-500', load: 45 },
  { name: 'AI 모델 서버', status: 'online', uptime: '99.7%', color: 'bg-green-500', load: 67 },
  { name: '파일 스토리지', status: 'warning', uptime: '99.2%', color: 'bg-yellow-500', load: 89 },
  { name: '알림 서비스', status: 'online', uptime: '99.9%', color: 'bg-green-500', load: 12 },
  { name: '백업 시스템', status: 'offline', uptime: '98.5%', color: 'bg-red-500', load: 0 }
];

export function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [avatarFile, setAvatarFile] = useState(null);
  
  // 설정 상태들
  const [userSettings, setUserSettings] = useState(currentUser);
  const [systemParams, setSystemParams] = useState(systemParameters);
  const [notificationConfig, setNotificationConfig] = useState(notificationSettings);
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    sessionTimeout: 30,
    passwordExpiry: 90,
    ipWhitelisting: false,
    auditLogging: true,
    encryptionLevel: 'high'
  });

  // 변경사항 감지
  useEffect(() => {
    setHasUnsavedChanges(isEditing);
  }, [isEditing, userSettings, systemParams, notificationConfig]);

  // 아바타 변경 핸들러
  const handleAvatarChange = useCallback((file) => {
    setAvatarFile(file);
    setHasUnsavedChanges(true);
  }, []);

  // 아바타 제거 핸들러  
  const handleAvatarRemove = useCallback(() => {
    setAvatarFile(null);
    setUserSettings(prev => ({ ...prev, avatar: '' }));
    setHasUnsavedChanges(true);
  }, []);

  // 설정 저장
  const saveSettings = async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsEditing(false);
      setHasUnsavedChanges(false);
      toast.success('설정이 성공적으로 저장되었습니다.');
    } catch (error) {
      toast.error('설정 저장에 실패했습니다.');
    }
  };

  // 설정 초기화
  const resetSettings = () => {
    setUserSettings(currentUser);
    setSystemParams(systemParameters);
    setNotificationConfig(notificationSettings);
    setIsEditing(false);
    setHasUnsavedChanges(false);
    toast.info('설정이 초기값으로 복원되었습니다.');
  };

  // 테마 변경
  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme as 'light' | 'dark' | 'system');
    toast.success(`테마가 ${newTheme === 'light' ? '라이트' : newTheme === 'dark' ? '다크' : '시스템'} 모드로 변경되었습니다.`);
  };

  // 시스템 파라미터 업데이트
  const updateSystemParam = (category: string, param: string, value: any) => {
    setSystemParams(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [param]: value
      }
    }));
    setHasUnsavedChanges(true);
  };

  // 알림 설정 업데이트
  const updateNotificationSetting = (category: string, setting: string, value: any) => {
    setNotificationConfig(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [setting]: value
      }
    }));
    setHasUnsavedChanges(true);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'offline': return <AlertCircle className="w-4 h-4 text-red-600" />;
      default: return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            시스템 설정
          </h1>
          <p className="text-muted-foreground">
            사용자 설정, 시스템 파라미터 및 알림 설정 관리
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {hasUnsavedChanges && (
            <Alert className="p-2 border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20">
              <AlertTriangle className="w-4 h-4" />
              <AlertDescription className="text-sm">
                저장되지 않은 변경사항이 있습니다.
              </AlertDescription>
            </Alert>
          )}
          <Button variant="outline" onClick={resetSettings}>
            <RotateCcw className="w-4 h-4 mr-2" />
            초기화
          </Button>
          <Button onClick={saveSettings} disabled={!hasUnsavedChanges}>
            <Save className="w-4 h-4 mr-2" />
            설정 저장
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="w-full">
        <TabNavigation
          tabs={[
            { 
              id: 'profile', 
              label: '프로필', 
              icon: <User className="w-4 h-4" />,
              warning: hasUnsavedChanges && activeTab === 'profile'
            },
            { 
              id: 'appearance', 
              label: '외관', 
              icon: <Palette className="w-4 h-4" /> 
            },
            { 
              id: 'notifications', 
              label: '알림', 
              icon: <Bell className="w-4 h-4" />,
              badge: notificationConfig.email.enabled ? '활성' : '비활성'
            },
            { 
              id: 'security', 
              label: '보안', 
              icon: <Shield className="w-4 h-4" />,
              badge: securitySettings.twoFactorAuth ? '2FA' : undefined
            },
            { 
              id: 'system', 
              label: '시스템', 
              icon: <Settings className="w-4 h-4" /> 
            },
            { 
              id: 'status', 
              label: '상태', 
              icon: <Activity className="w-4 h-4" />,
              badge: systemStatus.filter(s => s.status === 'offline').length || undefined
            }
          ]}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          variant="underline"
          fullWidth
        />

        <div className="mt-6">
          {/* 사용자 프로필 */}
          <TabPanel tabId="profile" activeTab={activeTab} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* 기본 정보 */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    기본 정보
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center gap-4">
                    <AvatarUpload
                      currentAvatar={userSettings.avatar}
                      userName={userSettings.name}
                      onAvatarChange={handleAvatarChange}
                      onAvatarRemove={handleAvatarRemove}
                      size="xl"
                      editable={isEditing}
                    />
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{userSettings.name}</h3>
                      <p className="text-muted-foreground">{userSettings.role}</p>
                      <p className="text-sm text-muted-foreground">{userSettings.department}</p>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setIsEditing(!isEditing)}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      {isEditing ? '편집 완료' : '편집'}
                    </Button>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">이름</Label>
                      <Input
                        id="name"
                        value={userSettings.name}
                        onChange={(e) => setUserSettings(prev => ({...prev, name: e.target.value}))}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">이메일</Label>
                      <Input
                        id="email"
                        type="email"
                        value={userSettings.email}
                        onChange={(e) => setUserSettings(prev => ({...prev, email: e.target.value}))}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="role">역할</Label>
                      <Select value={userSettings.role} disabled={!isEditing}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="손해사정사">손해사정사</SelectItem>
                          <SelectItem value="수석 손해사정사">수석 손해사정사</SelectItem>
                          <SelectItem value="팀장">팀장</SelectItem>
                          <SelectItem value="관리자">관리자</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="department">부서</Label>
                      <Input
                        id="department"
                        value={userSettings.department}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* 계정 정보 */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    계정 정보
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">사용자 ID</Label>
                    <div className="font-mono text-sm">{userSettings.id}</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">가입일</Label>
                    <div className="text-sm">{userSettings.joinDate}</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">마지막 로그인</Label>
                    <div className="text-sm">{userSettings.lastLogin}</div>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">권한 레벨</Label>
                    <Badge variant="outline">{userSettings.level}</Badge>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabPanel>

          {/* 외관 설정 */}
          <TabPanel tabId="appearance" activeTab={activeTab} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5" />
                    테마 설정
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label className="text-base font-medium">테마 모드</Label>
                    <p className="text-sm text-muted-foreground mb-4">
                      시스템 외관을 선택하세요
                    </p>
                    <RadioGroup 
                      value={theme} 
                      onValueChange={handleThemeChange}
                      className="grid grid-cols-1 gap-4"
                    >
                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value="light" id="light" />
                        <Sun className="w-5 h-5 text-yellow-600" />
                        <div className="flex-1">
                          <Label htmlFor="light" className="cursor-pointer">라이트 모드</Label>
                          <p className="text-sm text-muted-foreground">밝은 테마로 표시</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value="dark" id="dark" />
                        <Moon className="w-5 h-5 text-blue-600" />
                        <div className="flex-1">
                          <Label htmlFor="dark" className="cursor-pointer">다크 모드</Label>
                          <p className="text-sm text-muted-foreground">어두운 테마로 표시</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                        <RadioGroupItem value="system" id="system" />
                        <Monitor className="w-5 h-5 text-gray-600" />
                        <div className="flex-1">
                          <Label htmlFor="system" className="cursor-pointer">시스템 모드</Label>
                          <p className="text-sm text-muted-foreground">시스템 설정을 따름</p>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabPanel>

          {/* 알림 설정 */}
          <TabPanel tabId="notifications" activeTab={activeTab} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  알림 설정
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>이메일 알림</Label>
                      <p className="text-sm text-muted-foreground">이메일로 알림 받기</p>
                    </div>
                    <Switch
                      checked={notificationConfig.email.enabled}
                      onCheckedChange={(checked) => 
                        updateNotificationSetting('email', 'enabled', checked)
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>푸시 알림</Label>
                      <p className="text-sm text-muted-foreground">브라우저 푸시 알림</p>
                    </div>
                    <Switch
                      checked={notificationConfig.push.enabled}
                      onCheckedChange={(checked) => 
                        updateNotificationSetting('push', 'enabled', checked)
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabPanel>

          {/* 보안 설정 */}
          <TabPanel tabId="security" activeTab={activeTab} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  보안 설정
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>2단계 인증</Label>
                      <p className="text-sm text-muted-foreground">추가 보안을 위한 2FA</p>
                    </div>
                    <Switch
                      checked={securitySettings.twoFactorAuth}
                      onCheckedChange={(checked) => 
                        setSecuritySettings(prev => ({ ...prev, twoFactorAuth: checked }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabPanel>

          {/* 시스템 설정 */}
          <TabPanel tabId="system" activeTab={activeTab} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  시스템 파라미터
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <Label>신뢰도 임계값</Label>
                    <Slider
                      value={[systemParams.fraudDetection.confidenceThreshold]}
                      onValueChange={(value) => 
                        updateSystemParam('fraudDetection', 'confidenceThreshold', value[0])
                      }
                      max={100}
                      step={1}
                      className="mt-2"
                    />
                    <p className="text-sm text-muted-foreground mt-1">
                      현재: {systemParams.fraudDetection.confidenceThreshold}%
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabPanel>

          {/* 시스템 상태 */}
          <TabPanel tabId="status" activeTab={activeTab} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  시스템 상태
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {systemStatus.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getStatusIcon(service.status)}
                        <div>
                          <p className="font-medium">{service.name}</p>
                          <p className="text-sm text-muted-foreground">가동률: {service.uptime}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">부하: {service.load}%</p>
                        <Progress value={service.load} className="w-20 h-2 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabPanel>
        </div>
      </div>
    </div>
  );
}