import { TrendingUp, TrendingDown, RefreshCw, Clock, ArrowUp, ArrowDown } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { toast } from 'sonner@2.0.3';
import { memo, useMemo } from 'react';
import { useDebounce } from './hooks/usePerformanceOptimization';

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  color: 'green' | 'blue' | 'yellow' | 'purple' | 'orange';
  change?: string;
  trend?: 'up' | 'down';
  lastUpdated?: Date;
}

export const StatCard = memo(function StatCard({ title, value, subtitle, color, change, trend, lastUpdated }: StatCardProps) {
  // 새로고침을 디바운스로 최적화
  const debouncedRefresh = useDebounce(() => {
    toast.info(`${title} 데이터를 새로고침했습니다.`);
  }, 300); // 300ms 디바운스

  const handleRefresh = () => {
    debouncedRefresh();
  };

  // 시간 계산을 메모이제이션
  const formattedLastUpdated = useMemo(() => {
    if (!lastUpdated) return '';
    const now = new Date();
    const diff = Math.floor((now.getTime() - lastUpdated.getTime()) / 1000);
    
    if (diff < 60) return `${diff}초 전`;
    if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
    return `${Math.floor(diff / 3600)}시간 전`;
  }, [lastUpdated]);

  // 색상 설정을 메모이제이션
  const colorConfig = useMemo(() => ({
    green: {
      gradient: 'from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20',
      border: 'border-emerald-200 dark:border-emerald-800',
      accent: 'bg-emerald-500',
      icon: 'text-emerald-600 dark:text-emerald-400',
      value: 'text-emerald-700 dark:text-emerald-300'
    },
    blue: {
      gradient: 'from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20',
      border: 'border-blue-200 dark:border-blue-800',
      accent: 'bg-blue-500',
      icon: 'text-blue-600 dark:text-blue-400',
      value: 'text-blue-700 dark:text-blue-300'
    },
    yellow: {
      gradient: 'from-amber-50 to-yellow-50 dark:from-amber-950/20 dark:to-yellow-950/20',
      border: 'border-amber-200 dark:border-amber-800',
      accent: 'bg-amber-500',
      icon: 'text-amber-600 dark:text-amber-400',
      value: 'text-amber-700 dark:text-amber-300'
    },
    purple: {
      gradient: 'from-purple-50 to-violet-50 dark:from-purple-950/20 dark:to-violet-950/20',
      border: 'border-purple-200 dark:border-purple-800',
      accent: 'bg-purple-500',
      icon: 'text-purple-600 dark:text-purple-400',
      value: 'text-purple-700 dark:text-purple-300'
    },
    orange: {
      gradient: 'from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20',
      border: 'border-orange-200 dark:border-orange-800',
      accent: 'bg-orange-500',
      icon: 'text-orange-600 dark:text-orange-400',
      value: 'text-orange-700 dark:text-orange-300'
    }
  }), []);

  // 기본값 설정으로 undefined 오류 방지
  const config = colorConfig[color] || colorConfig.blue;

  // 추가 안전성 검사
  if (!config) {
    console.warn(`StatCard: Invalid color "${color}" provided, using default blue`);
    return null;
  }

  return (
    <div className={`
      relative overflow-hidden rounded-xl border ${config.border} 
      bg-gradient-to-br ${config.gradient} 
      p-4 sm:p-6 transition-all duration-300 ease-out
      hover:shadow-soft-hover hover:scale-[1.02] hover:border-opacity-60
      group animate-fade-in
    `}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br from-white to-transparent transform translate-x-8 -translate-y-8" />
        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-gradient-to-tr from-white to-transparent transform -translate-x-4 translate-y-4" />
      </div>

      {/* Content */}
      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-3 sm:mb-4">
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${config.accent}`} />
            <h3 className="text-foreground-secondary text-sm font-medium tracking-wide">
              {title}
            </h3>
          </div>
          
          <div className="flex items-center gap-2">
            {change && trend && (
              <Badge 
                variant={trend === 'up' ? 'default' : 'destructive'}
                className={`text-xs font-semibold px-2 py-1 ${
                  trend === 'up' 
                    ? 'bg-success/10 text-success border-success/20' 
                    : 'bg-destructive/10 text-destructive border-destructive/20'
                }`}
              >
                {trend === 'up' ? (
                  <ArrowUp className="w-3 h-3 mr-1" />
                ) : (
                  <ArrowDown className="w-3 h-3 mr-1" />
                )}
                {change}
              </Badge>
            )}
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRefresh}
              className="opacity-0 group-hover:opacity-100 transition-all duration-200 p-1.5 h-auto rounded-lg hover:bg-white/20"
            >
              <RefreshCw className="w-3.5 h-3.5 text-foreground-muted" />
            </Button>
          </div>
        </div>

        {/* Value */}
        <div className="mb-2 sm:mb-3">
          <span className={`text-2xl sm:text-3xl lg:text-4xl font-bold ${config.value} leading-none`}>
            {value}
          </span>
        </div>

        {/* Subtitle */}
        <p className="text-foreground-muted text-xs sm:text-sm mb-3 leading-relaxed">
          {subtitle}
        </p>

        {/* Footer */}
        {lastUpdated && (
          <div className="flex items-center gap-1.5 text-xs text-foreground-muted">
            <Clock className="w-3 h-3" />
            <span>업데이트: {formattedLastUpdated}</span>
            <div className="ml-auto">
              <div className="w-1.5 h-1.5 bg-success rounded-full animate-pulse" />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Responsive Indicator */}
      <div className="absolute top-2 right-2 sm:hidden">
        <div className={`w-1 h-6 rounded-full ${config.accent} opacity-60`} />
      </div>
    </div>
  );
});