import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Activity, 
  Cpu, 
  Database, 
  Server, 
  Wifi, 
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  RefreshCw 
} from 'lucide-react';

const systemData = [
  { name: 'CPU', value: 68, color: '#3b82f6', status: 'normal' },
  { name: 'Memory', value: 45, color: '#10b981', status: 'normal' },
  { name: 'Storage', value: 32, color: '#f59e0b', status: 'normal' },
  { name: 'Network', value: 89, color: '#ef4444', status: 'warning' },
];

const performanceMetrics = [
  { 
    label: 'API 응답시간', 
    value: '245ms', 
    trend: 'down', 
    percentage: -12,
    icon: Activity,
    status: 'good'
  },
  { 
    label: '처리량 (QPM)', 
    value: '1,247', 
    trend: 'up', 
    percentage: 8,
    icon: TrendingUp,
    status: 'good'
  },
  { 
    label: '오류율', 
    value: '0.02%', 
    trend: 'down', 
    percentage: -25,
    icon: AlertTriangle,
    status: 'good'
  },
  { 
    label: '가동률', 
    value: '99.98%', 
    trend: 'up', 
    percentage: 0.1,
    icon: CheckCircle,
    status: 'excellent'
  },
];

const alerts = [
  { level: 'warning', message: 'Network 사용률이 높습니다 (89%)', time: '2분 전' },
  { level: 'info', message: 'AI 모델 성능 개선됨', time: '15분 전' },
  { level: 'success', message: '시스템 백업 완료', time: '1시간 전' },
];

export function SystemMetrics() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'text-success';
      case 'good':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'critical':
        return 'text-destructive';
      default:
        return 'text-foreground-muted';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'excellent':
        return <Badge className="bg-success/10 text-success border-success/20 text-xs">우수</Badge>;
      case 'good':
        return <Badge className="bg-success/10 text-success border-success/20 text-xs">양호</Badge>;
      case 'warning':
        return <Badge className="bg-warning/10 text-warning border-warning/20 text-xs">주의</Badge>;
      case 'critical':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20 text-xs">위험</Badge>;
      default:
        return <Badge variant="secondary" className="text-xs">알 수 없음</Badge>;
    }
  };

  const getAlertColor = (level: string) => {
    switch (level) {
      case 'success':
        return 'border-l-success bg-success/5';
      case 'warning':
        return 'border-l-warning bg-warning/5';
      case 'info':
        return 'border-l-info bg-info/5';
      default:
        return 'border-l-border bg-muted/30';
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-soft">
          <p className="text-sm font-medium text-foreground">{`${label}: ${data.value}%`}</p>
          <p className="text-xs text-foreground-muted mt-1">
            상태: {data.status === 'normal' ? '정상' : '주의'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
      {/* System Resource Usage */}
      <ResponsiveCard className="lg:col-span-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3">
          <div>
            <h3 className="text-lg font-semibold text-foreground">시스템 리소스</h3>
            <p className="text-sm text-foreground-muted">실시간 시스템 사용률 모니터링</p>
          </div>
          
          <Button variant="outline" size="sm" className="self-start sm:self-auto">
            <RefreshCw className="w-4 h-4 mr-2" />
            새로고침
          </Button>
        </div>

        {/* Resource Chart */}
        <div className="h-48 sm:h-64 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={systemData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.3} />
              <XAxis 
                dataKey="name" 
                stroke="var(--color-foreground-muted)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis 
                stroke="var(--color-foreground-muted)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[0, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {systemData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Performance Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {performanceMetrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="p-3 sm:p-4 bg-muted/30 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-2">
                  <Icon className={`w-4 h-4 ${getStatusColor(metric.status)}`} />
                  {getStatusBadge(metric.status)}
                </div>
                <div className="text-lg sm:text-xl font-bold text-foreground mb-1">
                  {metric.value}
                </div>
                <div className="text-xs text-foreground-muted mb-1">
                  {metric.label}
                </div>
                <div className={`text-xs flex items-center gap-1 ${
                  metric.trend === 'up' ? 'text-success' : 'text-destructive'
                }`}>
                  <TrendingUp className={`w-3 h-3 ${metric.trend === 'down' ? 'rotate-180' : ''}`} />
                  {metric.percentage > 0 ? '+' : ''}{metric.percentage}%
                </div>
              </div>
            );
          })}
        </div>
      </ResponsiveCard>

      {/* System Alerts & Status */}
      <ResponsiveCard>
        <div className="mb-4 sm:mb-6">
          <h3 className="text-lg font-semibold text-foreground mb-2">시스템 알림</h3>
          <p className="text-sm text-foreground-muted">최근 시스템 상태 및 알림</p>
        </div>

        {/* Overall Status */}
        <div className="mb-4 p-3 sm:p-4 bg-success/5 rounded-lg border border-success/20">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-5 h-5 text-success" />
            <span className="font-medium text-success">시스템 정상</span>
          </div>
          <p className="text-sm text-foreground-muted">
            모든 핵심 서비스가 정상적으로 작동 중입니다.
          </p>
        </div>

        {/* Alerts List */}
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border-l-4 ${getAlertColor(alert.level)} animate-slide-up`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <p className="text-sm font-medium text-foreground mb-1">
                {alert.message}
              </p>
              <p className="text-xs text-foreground-muted">
                {alert.time}
              </p>
            </div>
          ))}
        </div>

        {/* System Info */}
        <div className="mt-4 sm:mt-6 pt-4 border-t border-border">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-foreground-muted">서버 상태</p>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-foreground font-medium">온라인</span>
              </div>
            </div>
            <div>
              <p className="text-foreground-muted">마지막 재시작</p>
              <p className="text-foreground font-medium mt-1">3일 전</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <Button variant="outline" className="w-full mt-4">
          <Activity className="w-4 h-4 mr-2" />
          상세 모니터링
        </Button>
      </ResponsiveCard>
    </div>
  );
}