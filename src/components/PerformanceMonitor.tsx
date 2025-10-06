import { useEffect, useState, useRef } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Monitor, Cpu, HardDrive, Wifi, Zap, AlertTriangle, CheckCircle } from 'lucide-react';

interface PerformanceMetrics {
  loadTime: number;
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
  memoryUsage: number;
  bundleSize: number;
  apiResponseTime: number;
  errorRate: number;
}

interface ResourceTiming {
  name: string;
  size: number;
  loadTime: number;
  type: 'script' | 'style' | 'image' | 'font' | 'other';
}

export function PerformanceMonitor() {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    loadTime: 0,
    fcp: 0,
    lcp: 0,
    fid: 0,
    cls: 0,
    ttfb: 0,
    memoryUsage: 0,
    bundleSize: 0,
    apiResponseTime: 0,
    errorRate: 0
  });

  const [resources, setResources] = useState<ResourceTiming[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(true);
  const observerRef = useRef<PerformanceObserver | null>(null);

  // Core Web Vitals 측정
  useEffect(() => {
    if (!isMonitoring) return;

    const measureWebVitals = () => {
      // FCP (First Contentful Paint)
      const fcpEntry = performance.getEntriesByType('paint').find(
        entry => entry.name === 'first-contentful-paint'
      );

      // Navigation Timing
      const navTiming = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      
      if (navTiming) {
        setMetrics(prev => ({
          ...prev,
          loadTime: navTiming.loadEventEnd - navTiming.navigationStart,
          fcp: fcpEntry ? fcpEntry.startTime : 0,
          ttfb: navTiming.responseStart - navTiming.navigationStart
        }));
      }

      // Memory Usage (Chrome only)
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        setMetrics(prev => ({
          ...prev,
          memoryUsage: memory.usedJSHeapSize / memory.jsHeapSizeLimit * 100
        }));
      }
    };

    // LCP 측정
    if ('PerformanceObserver' in window) {
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        setMetrics(prev => ({
          ...prev,
          lcp: lastEntry.startTime
        }));
      });

      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      observerRef.current = lcpObserver;

      // FID 측정
      const fidObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        entries.forEach((entry) => {
          setMetrics(prev => ({
            ...prev,
            fid: entry.processingStart - entry.startTime
          }));
        });
      });

      fidObserver.observe({ entryTypes: ['first-input'] });

      // CLS 측정
      const clsObserver = new PerformanceObserver((entryList) => {
        let clsValue = 0;
        const entries = entryList.getEntries();
        entries.forEach((entry: any) => {
          if (!entry.hadRecentInput) {
            clsValue += entry.value;
          }
        });
        setMetrics(prev => ({
          ...prev,
          cls: clsValue
        }));
      });

      clsObserver.observe({ entryTypes: ['layout-shift'] });
    }

    measureWebVitals();

    // 리소스 타이밍 분석
    const analyzeResources = () => {
      const resourceEntries = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      const analyzedResources: ResourceTiming[] = resourceEntries.map(entry => {
        const url = new URL(entry.name);
        const extension = url.pathname.split('.').pop()?.toLowerCase() || '';
        
        let type: ResourceTiming['type'] = 'other';
        if (['js', 'jsx', 'ts', 'tsx'].includes(extension)) type = 'script';
        else if (['css'].includes(extension)) type = 'style';
        else if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'].includes(extension)) type = 'image';
        else if (['woff', 'woff2', 'ttf', 'otf'].includes(extension)) type = 'font';

        return {
          name: url.pathname.split('/').pop() || entry.name,
          size: entry.transferSize || 0,
          loadTime: entry.responseEnd - entry.requestStart,
          type
        };
      });

      setResources(analyzedResources);
    };

    analyzeResources();

    // API 응답시간 시뮬레이션
    const simulateAPIMetrics = () => {
      setMetrics(prev => ({
        ...prev,
        apiResponseTime: 200 + Math.random() * 100,
        errorRate: Math.random() * 2,
        bundleSize: 2.5 + Math.random() * 0.5
      }));
    };

    simulateAPIMetrics();
    const interval = setInterval(simulateAPIMetrics, 5000);

    return () => {
      clearInterval(interval);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [isMonitoring]);

  const getScoreColor = (score: number, thresholds: { good: number; needsImprovement: number }) => {
    if (score <= thresholds.good) return 'text-green-500';
    if (score <= thresholds.needsImprovement) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getScoreBadge = (score: number, thresholds: { good: number; needsImprovement: number }) => {
    if (score <= thresholds.good) return <Badge className="bg-green-600 text-white">우수</Badge>;
    if (score <= thresholds.needsImprovement) return <Badge className="bg-yellow-600 text-white">개선필요</Badge>;
    return <Badge variant="destructive">부족</Badge>;
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
  };

  const webVitalsThresholds = {
    lcp: { good: 2500, needsImprovement: 4000 },
    fid: { good: 100, needsImprovement: 300 },
    cls: { good: 0.1, needsImprovement: 0.25 },
    fcp: { good: 1800, needsImprovement: 3000 },
    ttfb: { good: 800, needsImprovement: 1800 }
  };

  const optimizationSuggestions = [
    {
      category: '이미지 최적화',
      suggestions: [
        'WebP 또는 AVIF 형식 사용',
        '적절한 이미지 크기 설정',
        'Lazy loading 구현',
        'CDN을 통한 이미지 배포'
      ]
    },
    {
      category: 'JavaScript 최적화',
      suggestions: [
        '코드 분할 (Code Splitting)',
        'Tree shaking 적용',
        '불필요한 라이브러리 제거',
        'Dynamic import 사용'
      ]
    },
    {
      category: 'CSS 최적화',
      suggestions: [
        'Critical CSS 인라인 배치',
        '사용하지 않는 CSS 제거',
        'CSS 압축',
        'Tailwind CSS 최적화'
      ]
    },
    {
      category: '캐싱 전략',
      suggestions: [
        'Service Worker 구현',
        'HTTP 캐시 헤더 설정',
        'CDN 활용',
        'Browser caching 최적화'
      ]
    }
  ];

  const resourcesByType = resources.reduce((acc, resource) => {
    if (!acc[resource.type]) {
      acc[resource.type] = { count: 0, totalSize: 0, totalTime: 0 };
    }
    acc[resource.type].count++;
    acc[resource.type].totalSize += resource.size;
    acc[resource.type].totalTime += resource.loadTime;
    return acc;
  }, {} as Record<string, { count: number; totalSize: number; totalTime: number }>);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* 제어 패널 */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Monitor className="w-5 h-5 text-blue-500" />
            <h2 className="text-xl font-semibold text-foreground">성능 모니터링</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
            <span className="text-sm text-muted-foreground">
              {isMonitoring ? '모니터링 중' : '일시정지'}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsMonitoring(!isMonitoring)}
            >
              {isMonitoring ? '일시정지' : '시작'}
            </Button>
          </div>
        </div>

        {/* 전체 성능 점수 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <CheckCircle className="w-4 h-4 text-green-500" />
              <span className="text-sm text-muted-foreground">전체 성능 점수</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-semibold text-green-500">92</span>
              <Badge className="bg-green-600 text-white">우수</Badge>
            </div>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm text-muted-foreground">로딩 시간</span>
            </div>
            <span className="text-2xl font-semibold text-foreground">
              {(metrics.loadTime / 1000).toFixed(2)}s
            </span>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <HardDrive className="w-4 h-4 text-purple-500" />
              <span className="text-sm text-muted-foreground">번들 크기</span>
            </div>
            <span className="text-2xl font-semibold text-foreground">
              {metrics.bundleSize.toFixed(1)} MB
            </span>
          </div>
        </div>
      </Card>

      {/* Core Web Vitals */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">Core Web Vitals</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">LCP</span>
              {getScoreBadge(metrics.lcp, webVitalsThresholds.lcp)}
            </div>
            <div className={`text-xl font-semibold ${getScoreColor(metrics.lcp, webVitalsThresholds.lcp)}`}>
              {(metrics.lcp / 1000).toFixed(2)}s
            </div>
            <p className="text-xs text-muted-foreground mt-1">Largest Contentful Paint</p>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">FID</span>
              {getScoreBadge(metrics.fid, webVitalsThresholds.fid)}
            </div>
            <div className={`text-xl font-semibold ${getScoreColor(metrics.fid, webVitalsThresholds.fid)}`}>
              {metrics.fid.toFixed(0)}ms
            </div>
            <p className="text-xs text-muted-foreground mt-1">First Input Delay</p>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">CLS</span>
              {getScoreBadge(metrics.cls, webVitalsThresholds.cls)}
            </div>
            <div className={`text-xl font-semibold ${getScoreColor(metrics.cls, webVitalsThresholds.cls)}`}>
              {metrics.cls.toFixed(3)}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Cumulative Layout Shift</p>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">FCP</span>
              {getScoreBadge(metrics.fcp, webVitalsThresholds.fcp)}
            </div>
            <div className={`text-xl font-semibold ${getScoreColor(metrics.fcp, webVitalsThresholds.fcp)}`}>
              {(metrics.fcp / 1000).toFixed(2)}s
            </div>
            <p className="text-xs text-muted-foreground mt-1">First Contentful Paint</p>
          </div>

          <div className="p-4 bg-muted/30 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">TTFB</span>
              {getScoreBadge(metrics.ttfb, webVitalsThresholds.ttfb)}
            </div>
            <div className={`text-xl font-semibold ${getScoreColor(metrics.ttfb, webVitalsThresholds.ttfb)}`}>
              {(metrics.ttfb / 1000).toFixed(2)}s
            </div>
            <p className="text-xs text-muted-foreground mt-1">Time to First Byte</p>
          </div>
        </div>
      </Card>

      {/* 리소스 분석 */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">리소스 분석</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(resourcesByType).map(([type, data]) => (
            <div key={type} className="p-4 bg-muted/30 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium text-foreground capitalize">{type}</span>
              </div>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">개수:</span>
                  <span className="text-foreground">{data.count}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">크기:</span>
                  <span className="text-foreground">{formatBytes(data.totalSize)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">로딩:</span>
                  <span className="text-foreground">{(data.totalTime / data.count).toFixed(0)}ms</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 메모리 사용량 */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">시스템 리소스</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">메모리 사용량</span>
              <span className="text-sm font-medium">{metrics.memoryUsage.toFixed(1)}%</span>
            </div>
            <Progress value={metrics.memoryUsage} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">API 응답시간</span>
              <span className="text-sm font-medium">{metrics.apiResponseTime.toFixed(0)}ms</span>
            </div>
            <Progress value={(300 - metrics.apiResponseTime) / 300 * 100} className="h-2" />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">오류율</span>
              <span className="text-sm font-medium">{metrics.errorRate.toFixed(2)}%</span>
            </div>
            <Progress value={100 - metrics.errorRate * 10} className="h-2" />
          </div>
        </div>
      </Card>

      {/* 최적화 제안 */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">성능 최적화 제안</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {optimizationSuggestions.map((category, index) => (
            <div key={index} className="space-y-3">
              <h4 className="font-medium text-foreground flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-500" />
                {category.category}
              </h4>
              <ul className="space-y-2">
                {category.suggestions.map((suggestion, idx) => (
                  <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}