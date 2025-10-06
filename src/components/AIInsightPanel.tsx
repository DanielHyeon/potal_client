import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  Brain,
  Lightbulb,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Target,
  Zap,
  BarChart3,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  ArrowRight,
  Sparkles,
  Eye,
  Clock
} from 'lucide-react';

interface AIInsight {
  id: string;
  type: 'trend' | 'anomaly' | 'recommendation' | 'prediction' | 'alert';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
  priority: number;
  timestamp: Date;
  actionable: boolean;
  category: string;
  metrics?: {
    current: number;
    predicted: number;
    unit: string;
  };
}

// Mock AI insights data
const mockInsights: AIInsight[] = [
  {
    id: '1',
    type: 'trend',
    title: '자동 승인률 상승 추세 지속',
    description: '머신러닝 모델 분석 결과, 향후 2주간 자동 승인률이 지속적으로 상승할 것으로 예측됩니다. 새로운 피처 엔지니어링 효과가 나타나고 있습니다.',
    confidence: 92,
    impact: 'high',
    priority: 1,
    timestamp: new Date(Date.now() - 10 * 60 * 1000),
    actionable: true,
    category: '성과 분석',
    metrics: {
      current: 72.4,
      predicted: 78.2,
      unit: '%'
    }
  },
  {
    id: '2',
    type: 'anomaly',
    title: '처리 시간 이상 패턴 감지',
    description: '특정 보험 상품군에서 처리 시간이 평균보다 30% 증가했습니다. 데이터 품질 문제나 새로운 사기 패턴일 가능성이 있습니다.',
    confidence: 87,
    impact: 'medium',
    priority: 2,
    timestamp: new Date(Date.now() - 25 * 60 * 1000),
    actionable: true,
    category: '이상 탐지',
    metrics: {
      current: 16.8,
      predicted: 12.8,
      unit: '분'
    }
  },
  {
    id: '3',
    type: 'recommendation',
    title: '인프라 확장 권장',
    description: '현재 트래픽 증가 패턴을 분석한 결과, 다음 달 말까지 서버 용량을 25% 증설하는 것이 권장됩니다.',
    confidence: 94,
    impact: 'high',
    priority: 1,
    timestamp: new Date(Date.now() - 35 * 60 * 1000),
    actionable: true,
    category: '시스템 최적화'
  },
  {
    id: '4',
    type: 'prediction',
    title: '고객 만족도 개선 예상',
    description: 'UX 개선 및 처리 속도 향상으로 인해 다음 분기 고객 만족도가 5-7% 개선될 것으로 예측됩니다.',
    confidence: 89,
    impact: 'medium',
    priority: 3,
    timestamp: new Date(Date.now() - 45 * 60 * 1000),
    actionable: false,
    category: '고객 경험'
  },
  {
    id: '5',
    type: 'alert',
    title: '모델 드리프트 조기 감지',
    description: '주요 AI 모델에서 미세한 성능 저하가 감지되었습니다. 재학습 스케줄링을 고려해보세요.',
    confidence: 85,
    impact: 'medium',
    priority: 2,
    timestamp: new Date(Date.now() - 60 * 60 * 1000),
    actionable: true,
    category: 'AI/ML 관리'
  }
];

export function AIInsightPanel() {
  const [insights, setInsights] = useState<AIInsight[]>(mockInsights);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showDetails, setShowDetails] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Record<string, 'helpful' | 'not-helpful' | null>>({});

  const categories = ['all', ...Array.from(new Set(insights.map(i => i.category)))];

  const filteredInsights = selectedCategory === 'all' 
    ? insights 
    : insights.filter(i => i.category === selectedCategory);

  const sortedInsights = filteredInsights.sort((a, b) => b.priority - a.priority);

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'trend':
        return <TrendingUp className="w-4 h-4 text-blue-600" />;
      case 'anomaly':
        return <AlertTriangle className="w-4 h-4 text-warning" />;
      case 'recommendation':
        return <Lightbulb className="w-4 h-4 text-purple-600" />;
      case 'prediction':
        return <Target className="w-4 h-4 text-green-600" />;
      case 'alert':
        return <Zap className="w-4 h-4 text-destructive" />;
      default:
        return <Brain className="w-4 h-4 text-foreground-muted" />;
    }
  };

  const getInsightBadge = (type: string) => {
    switch (type) {
      case 'trend':
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">트렌드</Badge>;
      case 'anomaly':
        return <Badge className="bg-warning/10 text-warning border-warning/20">이상</Badge>;
      case 'recommendation':
        return <Badge className="bg-purple-500/10 text-purple-600 border-purple-500/20">권장</Badge>;
      case 'prediction':
        return <Badge className="bg-green-500/10 text-green-600 border-green-500/20">예측</Badge>;
      case 'alert':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">알림</Badge>;
      default:
        return <Badge variant="secondary">기타</Badge>;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high':
        return 'text-destructive';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-foreground-muted';
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (diff < 60) return `${diff}초 전`;
    if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
    return `${Math.floor(diff / 3600)}시간 전`;
  };

  const handleFeedback = (insightId: string, type: 'helpful' | 'not-helpful') => {
    setFeedback(prev => ({
      ...prev,
      [insightId]: type
    }));
  };

  const highImpactCount = insights.filter(i => i.impact === 'high').length;
  const actionableCount = insights.filter(i => i.actionable).length;
  const avgConfidence = insights.reduce((sum, i) => sum + i.confidence, 0) / insights.length;

  return (
    <Card>
      <CardContent className="p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-600/10 flex items-center justify-center">
            <Brain className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI 인사이트</h3>
            <p className="text-sm text-foreground-muted">머신러닝 기반 비즈니스 인텔리전스</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge className="bg-indigo-500/10 text-indigo-600 border-indigo-500/20">
            <Sparkles className="w-3 h-3 mr-1" />
            GPT-4 기반
          </Badge>
          <Button variant="outline" size="sm">
            <Eye className="w-4 h-4 mr-2" />
            상세 분석
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <div className="p-3 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 rounded-lg border border-indigo-200 dark:border-indigo-800">
          <div className="text-lg font-bold text-foreground">{insights.length}</div>
          <div className="text-xs text-foreground-muted">총 인사이트</div>
        </div>
        <div className="p-3 bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/20 dark:to-orange-950/20 rounded-lg border border-red-200 dark:border-red-800">
          <div className="text-lg font-bold text-destructive">{highImpactCount}</div>
          <div className="text-xs text-foreground-muted">고임팩트</div>
        </div>
        <div className="p-3 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-lg border border-green-200 dark:border-green-800">
          <div className="text-lg font-bold text-success">{actionableCount}</div>
          <div className="text-xs text-foreground-muted">실행 가능</div>
        </div>
        <div className="p-3 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="text-lg font-bold text-blue-600">{avgConfidence.toFixed(0)}%</div>
          <div className="text-xs text-foreground-muted">평균 신뢰도</div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto">
        <span className="text-sm text-foreground-muted whitespace-nowrap">카테고리:</span>
        {categories.map((category) => (
          <Button 
            key={category}
            variant={selectedCategory === category ? 'default' : 'ghost'} 
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="whitespace-nowrap"
          >
            {category === 'all' ? '전체' : category}
          </Button>
        ))}
      </div>

      {/* Insights List */}
      <div className="space-y-4">
        {sortedInsights.length === 0 ? (
          <div className="text-center py-8">
            <Brain className="w-8 h-8 text-foreground-muted mx-auto mb-2" />
            <p className="text-sm text-foreground-muted">표시할 인사이트가 없습니다</p>
          </div>
        ) : (
          sortedInsights.map((insight, index) => (
            <div
              key={insight.id}
              className="p-4 bg-muted/30 rounded-lg border border-border hover:border-opacity-60 transition-all duration-200 group"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {getInsightIcon(insight.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-medium text-foreground line-clamp-1">
                        {insight.title}
                      </h4>
                      {getInsightBadge(insight.type)}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getImpactColor(insight.impact)} bg-transparent border-current/20`}>
                        {insight.impact === 'high' ? '고' : insight.impact === 'medium' ? '중' : '저'}임팩트
                      </Badge>
                      <span className="text-xs text-foreground-muted">{insight.confidence}%</span>
                    </div>
                  </div>
                  
                  <p className="text-sm text-foreground-muted mb-3 line-clamp-2">
                    {insight.description}
                  </p>

                  {/* Metrics */}
                  {insight.metrics && (
                    <div className="mb-3 p-3 bg-background rounded-lg border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-foreground-muted">현재 → 예측</span>
                        <span className="text-xs font-medium text-foreground">
                          신뢰도 {insight.confidence}%
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-lg font-bold text-foreground">
                          {insight.metrics.current}{insight.metrics.unit}
                        </div>
                        <ArrowRight className="w-4 h-4 text-foreground-muted" />
                        <div className="text-lg font-bold text-primary">
                          {insight.metrics.predicted}{insight.metrics.unit}
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {insight.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-foreground-muted">
                        <Clock className="w-3 h-3" />
                        {formatTimestamp(insight.timestamp)}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {insight.actionable && (
                        <Button size="sm" variant="ghost" className="h-6 px-2 text-xs">
                          실행
                        </Button>
                      )}
                      
                      {/* Feedback Buttons */}
                      <div className="flex items-center gap-1">
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className={`h-6 w-6 p-0 ${feedback[insight.id] === 'helpful' ? 'text-success' : 'text-foreground-muted'}`}
                          onClick={() => handleFeedback(insight.id, 'helpful')}
                        >
                          <ThumbsUp className="w-3 h-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className={`h-6 w-6 p-0 ${feedback[insight.id] === 'not-helpful' ? 'text-destructive' : 'text-foreground-muted'}`}
                          onClick={() => handleFeedback(insight.id, 'not-helpful')}
                        >
                          <ThumbsDown className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* AI Learning Status */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-foreground">AI 학습 상태</h4>
          <Badge className="bg-success/10 text-success border-success/20">최신</Badge>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-foreground-muted">모델 정확도</span>
            <span className="text-sm font-medium text-foreground">94.6%</span>
          </div>
          <Progress value={94.6} className="h-2" />
          
          <div className="flex items-center justify-between text-xs text-foreground-muted">
            <span>마지막 학습: 2시간 전</span>
            <span>다음 업데이트: 22시간 후</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <span className="text-xs text-foreground-muted">
            AI가 학습한 데이터 포인트: 1,247,832개
          </span>
          <Button variant="outline" size="sm">
            <BarChart3 className="w-4 h-4 mr-2" />
            학습 리포트
          </Button>
        </div>
      </div>
      </CardContent>
    </Card>
  );
}