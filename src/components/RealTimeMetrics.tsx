import { useState, useEffect } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Activity, 
  Zap, 
  Clock, 
  TrendingUp, 
  Users, 
  Server,
  Database,
  Wifi,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  BarChart3
} from 'lucide-react';

// Mock real-time data
const useRealTimeData = () => {
  const [data, setData] = useState({
    processingQueue: 47,
    activeUsers: 23,
    systemLoad: 68,
    networkTraffic: 82,
    dbConnections: 156,
    responseTime: 245,
    throughput: 1247,
    errorRate: 0.02,
    uptime: 99.98,
    lastUpdate: new Date()
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => ({
        processingQueue: Math.max(0, prev.processingQueue + Math.floor(Math.random() * 11) - 5),
        activeUsers: Math.max(0, prev.activeUsers + Math.floor(Math.random() * 7) - 3),
        systemLoad: Math.min(100, Math.max(0, prev.systemLoad + Math.floor(Math.random() * 11) - 5)),
        networkTraffic: Math.min(100, Math.max(0, prev.networkTraffic + Math.floor(Math.random() * 11) - 5)),
        dbConnections: Math.max(0, prev.dbConnections + Math.floor(Math.random() * 21) - 10),
        responseTime: Math.max(100, prev.responseTime + Math.floor(Math.random() * 51) - 25),
        throughput: Math.max(0, prev.throughput + Math.floor(Math.random() * 101) - 50),
        errorRate: Math.max(0, Math.min(1, prev.errorRate + (Math.random() * 0.02) - 0.01)),
        uptime: Math.max(99, prev.uptime + (Math.random() * 0.02) - 0.01),
        lastUpdate: new Date()
      }));
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, []);

  return data;
};

export function RealTimeMetrics() {
  const data = useRealTimeData();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const getStatusColor = (value: number, thresholds: { warning: number; critical: number }) => {
    if (value >= thresholds.critical) return 'text-destructive';
    if (value >= thresholds.warning) return 'text-warning';
    return 'text-success';
  };

  const getProgressColor = (value: number, thresholds: { warning: number; critical: number }) => {
    if (value >= thresholds.critical) return 'bg-destructive';
    if (value >= thresholds.warning) return 'bg-warning';
    return 'bg-success';
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('ko-KR').format(num);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    }).format(date);
  };

  return (
    <ResponsiveCard>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">실시간 시스템 지표</h3>
          <p className="text-sm text-foreground-muted">
            마지막 업데이트: {formatTime(data.lastUpdate)}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span className="text-xs text-success">실시간</span>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            새로고침
          </Button>
        </div>
      </div>

      {/* Main Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {/* Processing Queue */}
        <div className="p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg border border-primary/20">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-primary" />
            <span className="text-xs text-foreground-muted">처리 대기</span>
          </div>
          <div className="text-xl font-bold text-foreground">{data.processingQueue}</div>
          <div className="text-xs text-primary">건</div>
        </div>

        {/* Active Users */}
        <div className="p-4 bg-gradient-to-br from-success/5 to-success/10 rounded-lg border border-success/20">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-success" />
            <span className="text-xs text-foreground-muted">활성 사용자</span>
          </div>
          <div className="text-xl font-bold text-foreground">{data.activeUsers}</div>
          <div className="text-xs text-success">명</div>
        </div>

        {/* System Load */}
        <div className="p-4 bg-gradient-to-br from-warning/5 to-warning/10 rounded-lg border border-warning/20">
          <div className="flex items-center gap-2 mb-2">
            <Server className="w-4 h-4 text-warning" />
            <span className="text-xs text-foreground-muted">시스템 부하</span>
          </div>
          <div className="text-xl font-bold text-foreground">{data.systemLoad}%</div>
          <div className="w-full bg-muted rounded-full h-1 mt-2">
            <div 
              className={`h-1 rounded-full transition-all duration-300 ${
                getProgressColor(data.systemLoad, { warning: 70, critical: 85 })
              }`}
              style={{ width: `${data.systemLoad}%` }}
            />
          </div>
        </div>

        {/* Network Traffic */}
        <div className="p-4 bg-gradient-to-br from-info/5 to-info/10 rounded-lg border border-info/20">
          <div className="flex items-center gap-2 mb-2">
            <Wifi className="w-4 h-4 text-info" />
            <span className="text-xs text-foreground-muted">네트워크</span>
          </div>
          <div className="text-xl font-bold text-foreground">{data.networkTraffic}%</div>
          <div className="w-full bg-muted rounded-full h-1 mt-2">
            <div 
              className={`h-1 rounded-full transition-all duration-300 ${
                getProgressColor(data.networkTraffic, { warning: 75, critical: 90 })
              }`}
              style={{ width: `${data.networkTraffic}%` }}
            />
          </div>
        </div>

        {/* Database Connections */}
        <div className="p-4 bg-gradient-to-br from-purple-500/5 to-purple-500/10 rounded-lg border border-purple-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Database className="w-4 h-4 text-purple-500" />
            <span className="text-xs text-foreground-muted">DB 연결</span>
          </div>
          <div className="text-xl font-bold text-foreground">{data.dbConnections}</div>
          <div className="text-xs text-purple-500">개</div>
        </div>

        {/* Response Time */}
        <div className="p-4 bg-gradient-to-br from-orange-500/5 to-orange-500/10 rounded-lg border border-orange-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-orange-500" />
            <span className="text-xs text-foreground-muted">응답시간</span>
          </div>
          <div className="text-xl font-bold text-foreground">{data.responseTime}</div>
          <div className="text-xs text-orange-500">ms</div>
        </div>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Throughput */}
        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-foreground-muted">처리량 (QPM)</span>
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
          <div className="text-lg font-bold text-foreground">{formatNumber(data.throughput)}</div>
          <div className="text-xs text-success">+8.2% 전시간 대비</div>
        </div>

        {/* Error Rate */}
        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-foreground-muted">오류율</span>
            {data.errorRate < 0.05 ? (
              <CheckCircle className="w-4 h-4 text-success" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-warning" />
            )}
          </div>
          <div className="text-lg font-bold text-foreground">{(data.errorRate * 100).toFixed(2)}%</div>
          <div className={`text-xs ${data.errorRate < 0.05 ? 'text-success' : 'text-warning'}`}>
            {data.errorRate < 0.05 ? '정상 범위' : '주의 필요'}
          </div>
        </div>

        {/* Uptime */}
        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-foreground-muted">가동률</span>
            <CheckCircle className="w-4 h-4 text-success" />
          </div>
          <div className="text-lg font-bold text-foreground">{data.uptime.toFixed(2)}%</div>
          <div className="text-xs text-success">안정적</div>
        </div>

        {/* System Status */}
        <div className="p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-foreground-muted">시스템 상태</span>
            <Badge className="bg-success/10 text-success border-success/20">정상</Badge>
          </div>
          <div className="text-lg font-bold text-success">운영중</div>
          <div className="text-xs text-foreground-muted">모든 서비스 정상</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-sm text-foreground-muted">
            <span>자동 새로고침: 3초</span>
            <span>•</span>
            <span>마지막 이벤트: 방금 전</span>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <BarChart3 className="w-4 h-4 mr-2" />
              상세 분석
            </Button>
            <Button variant="outline" size="sm">
              <AlertTriangle className="w-4 h-4 mr-2" />
              알림 설정
            </Button>
          </div>
        </div>
      </div>
    </ResponsiveCard>
  );
}