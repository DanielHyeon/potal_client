import { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw, Activity } from 'lucide-react';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { toast } from 'sonner@2.0.3';

interface LiveStatusIndicatorProps {
  onRefresh?: () => void;
}

export function LiveStatusIndicator({ onRefresh }: LiveStatusIndicatorProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdate(new Date());
    }, 10000); // 10초마다 업데이트

    // 네트워크 상태 감지
    const handleOnline = () => {
      setIsOnline(true);
      toast.success("네트워크 연결이 복구되었습니다.");
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      toast.error("네트워크 연결이 끊어졌습니다.");
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    
    try {
      // 실제 API 호출 시뮬레이션
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setLastUpdate(new Date());
      onRefresh?.();
      toast.success("데이터가 성공적으로 새로고침되었습니다.");
    } catch (error) {
      toast.error("데이터 새로고침에 실패했습니다.");
    } finally {
      setIsRefreshing(false);
    }
  };

  const getTimeDiff = () => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - lastUpdate.getTime()) / 1000);
    
    if (diff < 60) return `${diff}초 전`;
    if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
    return `${Math.floor(diff / 3600)}시간 전`;
  };

  return (
    <div className="flex items-center gap-3 text-sm">
      {/* 연결 상태 */}
      <div className="flex items-center gap-2">
        {isOnline ? (
          <>
            <Wifi className="w-4 h-4 text-green-500" />
            <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400">
              연결됨
            </Badge>
          </>
        ) : (
          <>
            <WifiOff className="w-4 h-4 text-red-500" />
            <Badge variant="destructive">연결 끊어짐</Badge>
          </>
        )}
      </div>

      {/* 실시간 상태 */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <Activity className="w-4 h-4 text-blue-500" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        </div>
        <span className="text-muted-foreground">실시간</span>
      </div>

      {/* 마지막 업데이트 */}
      <span className="text-muted-foreground">
        마지막 업데이트: {getTimeDiff()}
      </span>

      {/* 새로고침 버튼 */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleRefresh}
        disabled={isRefreshing || !isOnline}
        className="h-8 px-2"
      >
        <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
        <span className="ml-1">새로고침</span>
      </Button>
    </div>
  );
}