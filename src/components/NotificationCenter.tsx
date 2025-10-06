import { useState, useEffect } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { 
  Bell,
  AlertTriangle,
  CheckCircle,
  Info,
  Clock,
  Filter,
  Settings,
  MoreHorizontal,
  TrendingUp,
  AlertCircle,
  Zap,
  MessageSquare,
  UserCheck,
  Activity
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info' | 'system';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  priority: 'high' | 'medium' | 'low';
  category: string;
  actionable?: boolean;
}

// Mock notifications data
const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'warning',
    title: '시스템 부하 증가',
    message: 'CPU 사용률이 85%에 도달했습니다. 성능 모니터링이 필요합니다.',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    read: false,
    priority: 'high',
    category: '시스템',
    actionable: true
  },
  {
    id: '2',
    type: 'success',
    title: '자동 승인률 목표 달성',
    message: '이번 주 자동 승인률이 75%를 달성하여 목표를 초과했습니다.',
    timestamp: new Date(Date.now() - 15 * 60 * 1000),
    read: false,
    priority: 'medium',
    category: '성과',
    actionable: false
  },
  {
    id: '3',
    type: 'info',
    title: 'AI 모델 업데이트 완료',
    message: '손해사정 AI 모델 v2.1이 성공적으로 배포되었습니다.',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    read: true,
    priority: 'medium',
    category: 'AI/ML',
    actionable: false
  },
  {
    id: '4',
    type: 'error',
    title: '데이터 동기화 실패',
    message: '외부 API와의 데이터 동기화 중 오류가 발생했습니다.',
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    read: false,
    priority: 'high',
    category: '데이터',
    actionable: true
  },
  {
    id: '5',
    type: 'system',
    title: '정기 백업 완료',
    message: '매일 오전 2시 정기 백업이 성공적으로 완료되었습니다.',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: true,
    priority: 'low',
    category: '시스템',
    actionable: false
  },
  {
    id: '6',
    type: 'info',
    title: '새로운 케이스 할당',
    message: '고위험 케이스 3건이 검토를 위해 할당되었습니다.',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    read: false,
    priority: 'medium',
    category: '업무',
    actionable: true
  }
];

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<'all' | 'unread' | 'high'>('all');
  const [isExpanded, setIsExpanded] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;
  const highPriorityCount = notifications.filter(n => n.priority === 'high' && !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-destructive" />;
      case 'info':
        return <Info className="w-4 h-4 text-info" />;
      case 'system':
        return <Activity className="w-4 h-4 text-purple-600" />;
      default:
        return <Bell className="w-4 h-4 text-foreground-muted" />;
    }
  };

  const getNotificationBg = (type: string, read: boolean) => {
    const opacity = read ? '0.5' : '1';
    switch (type) {
      case 'success':
        return `bg-success/10 border-success/20`;
      case 'warning':
        return `bg-warning/10 border-warning/20`;
      case 'error':
        return `bg-destructive/10 border-destructive/20`;
      case 'info':
        return `bg-info/10 border-info/20`;
      case 'system':
        return `bg-purple-500/10 border-purple-500/20`;
      default:
        return `bg-muted border-border`;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">높음</Badge>;
      case 'medium':
        return <Badge className="bg-warning/10 text-warning border-warning/20">보통</Badge>;
      case 'low':
        return <Badge className="bg-muted text-foreground-muted">낮음</Badge>;
      default:
        return null;
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diff < 60) return `${diff}초 전`;
    if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`;
    return `${Math.floor(diff / 86400)}일 전`;
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, read: true }))
    );
    toast.success('모든 알림을 읽음으로 표시했습니다.');
  };

  const handleAction = (notification: Notification) => {
    markAsRead(notification.id);
    toast.info(`${notification.title} 처리 페이지로 이동합니다.`);
  };

  const filteredNotifications = notifications.filter(n => {
    switch (filter) {
      case 'unread':
        return !n.read;
      case 'high':
        return n.priority === 'high';
      default:
        return true;
    }
  });

  const displayNotifications = isExpanded ? filteredNotifications : filteredNotifications.slice(0, 4);

  return (
    <ResponsiveCard>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bell className="w-5 h-5 text-foreground" />
            {unreadCount > 0 && (
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">{unreadCount}</span>
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">알림 센터</h3>
            <p className="text-sm text-foreground-muted">
              {unreadCount > 0 ? `${unreadCount}개의 새 알림` : '모든 알림을 확인했습니다'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {highPriorityCount > 0 && (
            <Badge className="bg-destructive/10 text-destructive border-destructive/20">
              <Zap className="w-3 h-3 mr-1" />
              긴급 {highPriorityCount}
            </Badge>
          )}
          <Button variant="outline" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? '접기' : '전체보기'}
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mb-4">
        <Button 
          variant={filter === 'all' ? 'default' : 'ghost'} 
          size="sm"
          onClick={() => setFilter('all')}
        >
          전체 ({notifications.length})
        </Button>
        <Button 
          variant={filter === 'unread' ? 'default' : 'ghost'} 
          size="sm"
          onClick={() => setFilter('unread')}
        >
          읽지 않음 ({unreadCount})
        </Button>
        <Button 
          variant={filter === 'high' ? 'default' : 'ghost'} 
          size="sm"
          onClick={() => setFilter('high')}
        >
          중요 ({notifications.filter(n => n.priority === 'high').length})
        </Button>
        
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="sm">
            <Filter className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Settings className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Notifications List */}
      <ScrollArea className={isExpanded ? "h-96" : "h-auto"}>
        <div className="space-y-3">
          {displayNotifications.length === 0 ? (
            <div className="text-center py-8">
              <Bell className="w-8 h-8 text-foreground-muted mx-auto mb-2" />
              <p className="text-sm text-foreground-muted">표시할 알림이 없습니다</p>
            </div>
          ) : (
            displayNotifications.map((notification, index) => (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border transition-all duration-200 hover:shadow-soft cursor-pointer ${
                  getNotificationBg(notification.type, notification.read)
                } ${notification.read ? 'opacity-60' : ''}`}
                onClick={() => !notification.read && markAsRead(notification.id)}
              >
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {getNotificationIcon(notification.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-medium text-foreground line-clamp-1">
                          {notification.title}
                        </h4>
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full" />
                        )}
                      </div>
                      {getPriorityBadge(notification.priority)}
                    </div>
                    
                    <p className="text-sm text-foreground-muted mb-2 line-clamp-2">
                      {notification.message}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {notification.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-foreground-muted">
                          <Clock className="w-3 h-3" />
                          {formatTimestamp(notification.timestamp)}
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        {notification.actionable && (
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAction(notification);
                            }}
                            className="h-6 px-2 text-xs"
                          >
                            처리
                          </Button>
                        )}
                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0">
                          <MoreHorizontal className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Quick Actions */}
      {unreadCount > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground-muted">
              {unreadCount}개의 읽지 않은 알림
            </span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                <CheckCircle className="w-4 h-4 mr-2" />
                모두 읽음
              </Button>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                알림 설정
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">{notifications.length}</div>
            <div className="text-xs text-foreground-muted">전체 알림</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-warning">{unreadCount}</div>
            <div className="text-xs text-foreground-muted">읽지 않음</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-destructive">{highPriorityCount}</div>
            <div className="text-xs text-foreground-muted">긴급</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-success">
              {notifications.filter(n => n.actionable && !n.read).length}
            </div>
            <div className="text-xs text-foreground-muted">처리 대기</div>
          </div>
        </div>
      </div>
    </ResponsiveCard>
  );
}