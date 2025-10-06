import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { CheckCircle, Clock, AlertCircle, XCircle, TrendingUp, ArrowRight, Activity, Database } from 'lucide-react';

const pipelineItems = [
  { 
    name: 'ETL', 
    description: '각종 API 수집/처리/전달', 
    status: 'active',
    progress: 98,
    latency: '1.2초',
    icon: Database
  },
  { 
    name: 'DocCheck', 
    description: '문서 검증 로직', 
    status: 'active',
    progress: 95,
    latency: '0.8초',
    icon: CheckCircle
  },
  { 
    name: 'FeatureEng', 
    description: '피쳐 엔지니어링', 
    status: 'active',
    progress: 97,
    latency: '2.1초',
    icon: TrendingUp
  },
  { 
    name: 'Scoring', 
    description: '점수 산출하기', 
    status: 'active',
    progress: 99,
    latency: '0.5초',
    icon: Activity
  },
  { 
    name: 'PolicyEng', 
    description: '정책 엔진', 
    status: 'warning',
    progress: 85,
    latency: '3.2초',
    icon: AlertCircle
  },
  { 
    name: 'Log', 
    description: '로그 수집', 
    status: 'active',
    progress: 100,
    latency: '0.1초',
    icon: CheckCircle
  },
];

export function PipelineStatus() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-destructive';
      default:
        return 'text-foreground-muted';
    }
  };

  const getStatusBadge = (status: string, progress: number) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-success/10 text-success border-success/20 text-xs">
            정상
          </Badge>
        );
      case 'warning':
        return (
          <Badge className="bg-warning/10 text-warning border-warning/20 text-xs">
            주의
          </Badge>
        );
      case 'error':
        return (
          <Badge className="bg-destructive/10 text-destructive border-destructive/20 text-xs">
            오류
          </Badge>
        );
      default:
        return (
          <Badge variant="secondary" className="text-xs">
            대기
          </Badge>
        );
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-success';
      case 'warning':
        return 'bg-warning';
      case 'error':
        return 'bg-destructive';
      default:
        return 'bg-muted';
    }
  };

  const overallHealth = Math.round(
    pipelineItems.reduce((sum, item) => sum + item.progress, 0) / pipelineItems.length
  );

  return (
    <Card className="h-full">
      <CardContent className="p-4 sm:p-6 h-full flex flex-col">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-semibold text-foreground">PIPELINE</h3>
            <Badge className={`${getStatusColor('active')} bg-success/10 border-success/20`}>
              전체 {overallHealth}%
            </Badge>
          </div>
          <p className="text-sm text-foreground-muted">AI 기반 손해보험 접수 파이프라인 현황</p>
        </div>

      {/* Overall Status */}
      <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">전체 상태</span>
          <span className="text-sm text-foreground-muted">{overallHealth}%</span>
        </div>
        <Progress 
          value={overallHealth} 
          className="h-2"
        />
      </div>
      
      {/* Pipeline Items */}
      <div className="space-y-3 sm:space-y-4">
        {pipelineItems.map((item, index) => {
          const Icon = item.icon;
          
          return (
            <div
              key={index}
              className="group p-3 sm:p-4 border border-border rounded-lg hover:border-opacity-60 transition-all duration-200 hover:shadow-soft animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Mobile Layout */}
              <div className="sm:hidden">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center`}>
                      <Icon className={`w-4 h-4 ${getStatusColor(item.status)}`} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-foreground">{item.name}</h4>
                      <p className="text-xs text-foreground-muted">{item.latency}</p>
                    </div>
                  </div>
                  {getStatusBadge(item.status, item.progress)}
                </div>
                
                <p className="text-xs text-foreground-muted mb-2">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  <Progress 
                    value={item.progress} 
                    className="flex-1 h-2 mr-3"
                  />
                  <span className="text-xs font-medium text-foreground">{item.progress}%</span>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden sm:block">
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mr-4`}>
                    <Icon className={`w-5 h-5 ${getStatusColor(item.status)}`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="text-sm font-medium text-foreground">{item.name}</h4>
                      {getStatusBadge(item.status, item.progress)}
                      <span className="text-xs text-foreground-muted">{item.latency}</span>
                    </div>
                    <p className="text-xs text-foreground-muted mb-2">{item.description}</p>
                    
                    <div className="flex items-center gap-3">
                      <Progress 
                        value={item.progress} 
                        className="flex-1 h-2"
                      />
                      <span className="text-sm font-medium text-foreground min-w-[3rem] text-right">
                        {item.progress}%
                      </span>
                    </div>
                  </div>
                  
                  <div className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <ArrowRight className="w-4 h-4 text-foreground-muted" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

        {/* Footer */}
        <div className="mt-4 sm:mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-foreground-muted">마지막 업데이트</span>
            <span className="text-foreground font-medium">방금 전</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}