import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Server, Database, Cpu, HardDrive, Wifi, Activity, AlertTriangle,
  CheckCircle, XCircle, Clock, Zap, Network, Shield,
  Monitor, RefreshCw, Bell, Settings, TrendingUp, BarChart3
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

// 시스템 상태 데이터
const systemStatus = {
  services: [
    { 
      name: 'API Gateway', 
      status: 'online', 
      uptime: 99.9, 
      responseTime: 145,
      requests: 15420,
      errors: 3,
      load: 23
    },
    { 
      name: 'AI Model Server', 
      status: 'online', 
      uptime: 99.7, 
      responseTime: 245,
      requests: 8750,
      errors: 12,
      load: 67
    },
    { 
      name: 'Database Cluster', 
      status: 'online', 
      uptime: 99.8, 
      responseTime: 89,
      requests: 23450,
      errors: 5,
      load: 45
    },
    { 
      name: 'File Storage', 
      status: 'warning', 
      uptime: 99.2, 
      responseTime: 320,
      requests: 3210,
      errors: 8,
      load: 89
    },
    { 
      name: 'Notification Service', 
      status: 'online', 
      uptime: 99.9, 
      responseTime: 67,
      requests: 1890,
      errors: 1,
      load: 12
    },
    { 
      name: 'Backup System', 
      status: 'offline', 
      uptime: 98.5, 
      responseTime: 0,
      requests: 0,
      errors: 0,
      load: 0
    }
  ],
  resources: {
    cpu: {
      usage: 34,
      cores: 16,
      temperature: 65,
      processes: 128
    },
    memory: {
      usage: 67,
      total: 32,
      available: 10.6,
      buffers: 2.4
    },
    disk: {
      usage: 23,
      total: 2000,
      available: 1540,
      iops: 850
    },
    network: {
      inbound: 45,
      outbound: 32,
      bandwidth: 1000,
      packets: 125000
    }
  },
  alerts: [
    {
      id: 1,
      type: 'warning',
      service: 'File Storage',
      message: '디스크 사용률이 89%에 도달했습니다',
      timestamp: '2024-12-16 14:30:25',
      acknowledged: false
    },
    {
      id: 2,
      type: 'error',
      service: 'Backup System',
      message: '백업 서비스 연결이 끊어졌습니다',
      timestamp: '2024-12-16 14:15:10',
      acknowledged: false
    },
    {
      id: 3,
      type: 'info',
      service: 'AI Model Server',
      message: '모델 v3.2.1 배포가 완료되었습니다',
      timestamp: '2024-12-16 13:45:33',
      acknowledged: true
    }
  ],
  performance: [
    { time: '14:00', cpu: 28, memory: 62, disk: 20, network: 35 },
    { time: '14:05', cpu: 32, memory: 64, disk: 22, network: 38 },
    { time: '14:10', cpu: 35, memory: 66, disk: 23, network: 42 },
    { time: '14:15', cpu: 31, memory: 65, disk: 23, network: 40 },
    { time: '14:20', cpu: 29, memory: 63, disk: 22, network: 36 },
    { time: '14:25', cpu: 33, memory: 67, disk: 23, network: 44 },
    { time: '14:30', cpu: 34, memory: 67, disk: 23, network: 45 }
  ]
};

export function SystemStatusMonitor() {
  const [activeTab, setActiveTab] = useState('services');
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const { services, resources, alerts, performance } = systemStatus;

  // 자동 새로고침
  useEffect(() => {
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'offline': return <XCircle className="w-4 h-4 text-red-600" />;
      default: return <Activity className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-600 bg-green-50 border-green-200';
      case 'warning': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'offline': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'error': return <XCircle className="w-4 h-4 text-red-600" />;
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'info': return <CheckCircle className="w-4 h-4 text-blue-600" />;
      default: return <Bell className="w-4 h-4 text-gray-600" />;
    }
  };

  const getUsageColor = (usage: number) => {
    if (usage >= 90) return 'text-red-600';
    if (usage >= 70) return 'text-yellow-600';
    return 'text-green-600';
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Monitor className="w-5 h-5" />
            시스템 상태 모니터링
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              마지막 업데이트: {lastRefresh.toLocaleTimeString()}
            </span>
            <RefreshCw className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="services">서비스</TabsTrigger>
            <TabsTrigger value="resources">리소스</TabsTrigger>
            <TabsTrigger value="alerts">알림</TabsTrigger>
            <TabsTrigger value="performance">성능</TabsTrigger>
          </TabsList>

          <TabsContent value="services" className="space-y-6">
            {/* 서비스 상태 개요 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg text-center">
                <CheckCircle className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <div className="text-lg font-bold text-green-600">
                  {services.filter(s => s.status === 'online').length}
                </div>
                <div className="text-sm text-muted-foreground">온라인 서비스</div>
              </div>
              
              <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg text-center">
                <AlertTriangle className="w-6 h-6 mx-auto mb-2 text-yellow-600" />
                <div className="text-lg font-bold text-yellow-600">
                  {services.filter(s => s.status === 'warning').length}
                </div>
                <div className="text-sm text-muted-foreground">경고 상태</div>
              </div>
              
              <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg text-center">
                <XCircle className="w-6 h-6 mx-auto mb-2 text-red-600" />
                <div className="text-lg font-bold text-red-600">
                  {services.filter(s => s.status === 'offline').length}
                </div>
                <div className="text-sm text-muted-foreground">오프라인 서비스</div>
              </div>
            </div>

            {/* 서비스 목록 */}
            <div className="space-y-4">
              {services.map((service, index) => (
                <div key={index} className={`p-4 border rounded-lg ${getStatusColor(service.status)}`}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      {getStatusIcon(service.status)}
                      <h4 className="font-medium">{service.name}</h4>
                      <Badge variant="outline" className="text-xs">
                        {service.status.toUpperCase()}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">가동률: {service.uptime}%</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">응답시간</div>
                      <div className="font-medium">{service.responseTime}ms</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">요청수</div>
                      <div className="font-medium">{service.requests.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">에러</div>
                      <div className={`font-medium ${service.errors > 10 ? 'text-red-600' : 'text-green-600'}`}>
                        {service.errors}
                      </div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">부하율</div>
                      <div className={`font-medium ${getUsageColor(service.load)}`}>
                        {service.load}%
                      </div>
                    </div>
                    <div>
                      <Progress value={service.load} className="h-2 mt-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            {/* 리소스 사용률 카드 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Cpu className="w-5 h-5 text-blue-600" />
                    <span className={`text-sm font-medium ${getUsageColor(resources.cpu.usage)}`}>
                      {resources.cpu.usage}%
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>CPU 사용률</span>
                      <span>{resources.cpu.usage}%</span>
                    </div>
                    <Progress value={resources.cpu.usage} className="h-2" />
                    <div className="text-xs text-muted-foreground">
                      {resources.cpu.cores}코어, {resources.cpu.temperature}°C
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Database className="w-5 h-5 text-green-600" />
                    <span className={`text-sm font-medium ${getUsageColor(resources.memory.usage)}`}>
                      {resources.memory.usage}%
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>메모리 사용률</span>
                      <span>{resources.memory.usage}%</span>
                    </div>
                    <Progress value={resources.memory.usage} className="h-2" />
                    <div className="text-xs text-muted-foreground">
                      {resources.memory.available}GB / {resources.memory.total}GB 사용 가능
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <HardDrive className="w-5 h-5 text-purple-600" />
                    <span className={`text-sm font-medium ${getUsageColor(resources.disk.usage)}`}>
                      {resources.disk.usage}%
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>디스크 사용률</span>
                      <span>{resources.disk.usage}%</span>
                    </div>
                    <Progress value={resources.disk.usage} className="h-2" />
                    <div className="text-xs text-muted-foreground">
                      {resources.disk.available}GB / {resources.disk.total}GB 사용 가능
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Network className="w-5 h-5 text-orange-600" />
                    <span className="text-sm font-medium text-blue-600">
                      {resources.network.inbound + resources.network.outbound}%
                    </span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>네트워크 I/O</span>
                      <span>↓{resources.network.inbound}% ↑{resources.network.outbound}%</span>
                    </div>
                    <Progress value={resources.network.inbound + resources.network.outbound} className="h-2" />
                    <div className="text-xs text-muted-foreground">
                      {resources.network.packets.toLocaleString()} 패킷/초
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 리소스 상세 정보 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">CPU 및 메모리</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>CPU 사용률</span>
                      <span className={getUsageColor(resources.cpu.usage)}>{resources.cpu.usage}%</span>
                    </div>
                    <Progress value={resources.cpu.usage} />
                    <div className="grid grid-cols-2 text-xs text-muted-foreground">
                      <span>코어: {resources.cpu.cores}</span>
                      <span>프로세스: {resources.cpu.processes}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>메모리 사용률</span>
                      <span className={getUsageColor(resources.memory.usage)}>{resources.memory.usage}%</span>
                    </div>
                    <Progress value={resources.memory.usage} />
                    <div className="grid grid-cols-2 text-xs text-muted-foreground">
                      <span>사용 중: {resources.memory.total - resources.memory.available}GB</span>
                      <span>버퍼: {resources.memory.buffers}GB</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">스토리지 및 네트워크</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>디스크 사용률</span>
                      <span className={getUsageColor(resources.disk.usage)}>{resources.disk.usage}%</span>
                    </div>
                    <Progress value={resources.disk.usage} />
                    <div className="grid grid-cols-2 text-xs text-muted-foreground">
                      <span>사용량: {resources.disk.total - resources.disk.available}GB</span>
                      <span>IOPS: {resources.disk.iops}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>네트워크 사용률</span>
                      <span className="text-blue-600">
                        ↓{resources.network.inbound}% ↑{resources.network.outbound}%
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Progress value={resources.network.inbound} className="h-2" />
                      <Progress value={resources.network.outbound} className="h-2" />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      대역폭: {resources.network.bandwidth}Mbps
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-6">
            {/* 알림 요약 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-red-50 dark:bg-red-950/20 rounded-lg text-center">
                <XCircle className="w-6 h-6 mx-auto mb-2 text-red-600" />
                <div className="text-lg font-bold text-red-600">
                  {alerts.filter(a => a.type === 'error' && !a.acknowledged).length}
                </div>
                <div className="text-sm text-muted-foreground">심각한 오류</div>
              </div>
              
              <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg text-center">
                <AlertTriangle className="w-6 h-6 mx-auto mb-2 text-yellow-600" />
                <div className="text-lg font-bold text-yellow-600">
                  {alerts.filter(a => a.type === 'warning' && !a.acknowledged).length}
                </div>
                <div className="text-sm text-muted-foreground">경고</div>
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg text-center">
                <CheckCircle className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <div className="text-lg font-bold text-blue-600">
                  {alerts.filter(a => a.type === 'info').length}
                </div>
                <div className="text-sm text-muted-foreground">정보</div>
              </div>
            </div>

            {/* 알림 목록 */}
            <div className="space-y-3">
              {alerts.map((alert) => (
                <Alert key={alert.id} className={
                  alert.acknowledged ? 'opacity-60' : 
                  alert.type === 'error' ? 'border-red-200 bg-red-50 dark:bg-red-950/20' :
                  alert.type === 'warning' ? 'border-yellow-200 bg-yellow-50 dark:bg-yellow-950/20' :
                  'border-blue-200 bg-blue-50 dark:bg-blue-950/20'
                }>
                  <div className="flex items-start gap-3">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <div className="font-medium">{alert.service}</div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                          {alert.acknowledged && (
                            <Badge variant="outline" className="text-xs">
                              확인됨
                            </Badge>
                          )}
                        </div>
                      </div>
                      <AlertDescription className="text-sm">
                        {alert.message}
                      </AlertDescription>
                    </div>
                  </div>
                </Alert>
              ))}
            </div>

            {/* 알림 설정 */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  알림 설정
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-medium">알림 유형</h4>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked />
                        시스템 오류 알림
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked />
                        성능 경고 알림
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" />
                        정보성 알림
                      </label>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-medium">알림 방법</h4>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked />
                        이메일 알림
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" defaultChecked />
                        SMS 알림
                      </label>
                      <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" />
                        Slack 알림
                      </label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            {/* 실시간 성능 차트 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  실시간 성능 모니터링
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performance}>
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
                        dataKey="cpu" 
                        stroke="rgb(59, 130, 246)" 
                        strokeWidth={2}
                        name="CPU"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="memory" 
                        stroke="rgb(34, 197, 94)" 
                        strokeWidth={2}
                        name="메모리"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="disk" 
                        stroke="rgb(245, 158, 11)" 
                        strokeWidth={2}
                        name="디스크"
                      />
                      <Line 
                        type="monotone" 
                        dataKey="network" 
                        stroke="rgb(139, 92, 246)" 
                        strokeWidth={2}
                        name="네트워크"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* 성능 요약 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-6 h-6 mx-auto mb-2 text-green-600" />
                  <div className="text-lg font-bold text-green-600">99.7%</div>
                  <div className="text-sm text-muted-foreground">평균 가동률</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <Zap className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                  <div className="text-lg font-bold text-blue-600">156ms</div>
                  <div className="text-sm text-muted-foreground">평균 응답시간</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <Activity className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                  <div className="text-lg font-bold text-purple-600">52,870</div>
                  <div className="text-sm text-muted-foreground">총 요청수</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <Shield className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                  <div className="text-lg font-bold text-orange-600">99.95%</div>
                  <div className="text-sm text-muted-foreground">성공률</div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}