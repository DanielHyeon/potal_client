import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Eye, Filter, MoreHorizontal, Clock, AlertTriangle, CheckCircle, FileText, TrendingUp } from 'lucide-react';
import { DetailModal } from './DetailModal';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from './ui/dropdown-menu';

const cases = [
  {
    id: 'CLAIM-2024-59302',
    type: '자동차보험',
    status: '인공처리',
    priority: '보통',
    assignee: '담당자',
    date: '2024.12.17 08:51',
    customerName: '김철수',
    claimAmount: 2850000,
    confidence: 94.2,
    fraudScore: 0.12
  },
  {
    id: 'CLAIM-2024-59301',
    type: '화재보험',
    status: '검토완료',
    priority: '긴급',
    assignee: '담당자',
    date: '2024.12.17 08:51',
    customerName: '박영희',
    claimAmount: 4200000,
    confidence: 88.7,
    fraudScore: 0.05
  },
  {
    id: 'CLAIM-2024-59300',
    type: '건강보험',
    status: '승인완료',
    priority: '낮음',
    assignee: '담당자',
    date: '2024.12.17 08:50',
    customerName: '이민수',
    claimAmount: 850000,
    confidence: 96.8,
    fraudScore: 0.02
  },
  {
    id: 'CLAIM-2024-59299',
    type: '여행보험',
    status: '대기중',
    priority: '보통',
    assignee: '담당자',
    date: '2024.12.17 08:49',
    customerName: '정수진',
    claimAmount: 1200000,
    confidence: 85.3,
    fraudScore: 0.08
  },
  {
    id: 'CLAIM-2024-59298',
    type: '자동차보험',
    status: '거부',
    priority: '긴급',
    assignee: '담당자',
    date: '2024.12.17 08:48',
    customerName: '한지민',
    claimAmount: 3200000,
    confidence: 72.1,
    fraudScore: 0.45
  }
];

export function CasesList() {
  const [selectedCase, setSelectedCase] = useState<typeof cases[0] | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case '승인완료':
        return 'bg-success/10 text-success border-success/20';
      case '검토완료':
        return 'bg-info/10 text-info border-info/20';
      case '인공처리':
        return 'bg-warning/10 text-warning border-warning/20';
      case '대기중':
        return 'bg-muted text-foreground-muted border-border';
      case '거부':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-foreground-muted border-border';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case '긴급':
        return 'bg-destructive/10 text-destructive';
      case '보통':
        return 'bg-warning/10 text-warning';
      case '낮음':
        return 'bg-success/10 text-success';
      default:
        return 'bg-muted text-foreground-muted';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case '승인완료':
        return <CheckCircle className="w-3 h-3" />;
      case '검토완료':
        return <FileText className="w-3 h-3" />;
      case '인공처리':
        return <Clock className="w-3 h-3" />;
      case '대기중':
        return <Clock className="w-3 h-3" />;
      case '거부':
        return <AlertTriangle className="w-3 h-3" />;
      default:
        return <FileText className="w-3 h-3" />;
    }
  };

  const filteredCases = filterStatus === 'all' 
    ? cases 
    : cases.filter(case_ => case_.status === filterStatus);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
  };

  return (
    <Card className="h-full">
      <CardContent className="p-4 sm:p-6 h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">최근 케이스</h3>
          <p className="text-sm text-foreground-muted">실시간 청구 처리 현황</p>
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">필터</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setFilterStatus('all')}>
              전체 보기
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFilterStatus('승인완료')}>
              승인완료
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFilterStatus('검토완료')}>
              검토완료
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFilterStatus('인공처리')}>
              인공처리
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFilterStatus('대기중')}>
              대기중
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFilterStatus('거부')}>
              거부
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Cases List */}
      <div className="space-y-3 sm:space-y-4">
        {filteredCases.map((case_, index) => (
          <div
            key={case_.id}
            className="p-3 sm:p-4 border border-border rounded-lg hover:border-opacity-60 transition-all duration-200 hover:shadow-soft group animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Mobile Layout */}
            <div className="sm:hidden">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-foreground truncate">
                      {case_.id}
                    </span>
                    <Badge className={`text-xs ${getPriorityColor(case_.priority)}`}>
                      {case_.priority}
                    </Badge>
                  </div>
                  <p className="text-xs text-foreground-muted">{case_.customerName}</p>
                </div>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setSelectedCase(case_)}>
                      <Eye className="w-4 h-4 mr-2" />
                      상세보기
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <Badge className={`text-xs ${getStatusColor(case_.status)} flex items-center gap-1`}>
                  {getStatusIcon(case_.status)}
                  {case_.status}
                </Badge>
                <span className="text-xs text-foreground-muted">{case_.type}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  {formatCurrency(case_.claimAmount)}
                </span>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-success" />
                  <span className="text-xs text-success">{case_.confidence}%</span>
                </div>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden sm:block">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-medium text-foreground">
                      {case_.id}
                    </span>
                    <Badge className={`text-xs ${getStatusColor(case_.status)} flex items-center gap-1`}>
                      {getStatusIcon(case_.status)}
                      {case_.status}
                    </Badge>
                    <Badge className={`text-xs ${getPriorityColor(case_.priority)}`}>
                      {case_.priority}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-foreground-muted">고객명</p>
                      <p className="text-foreground font-medium">{case_.customerName}</p>
                    </div>
                    <div>
                      <p className="text-foreground-muted">보험종류</p>
                      <p className="text-foreground font-medium">{case_.type}</p>
                    </div>
                    <div>
                      <p className="text-foreground-muted">청구금액</p>
                      <p className="text-foreground font-medium">{formatCurrency(case_.claimAmount)}</p>
                    </div>
                    <div>
                      <p className="text-foreground-muted">신뢰도</p>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3 text-success" />
                        <span className="text-success font-medium">{case_.confidence}%</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedCase(case_)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  >
                    <Eye className="w-4 h-4 mr-2" />
                    상세보기
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 sm:mt-6 pt-4 border-t border-border">
        <Button variant="outline" className="w-full">
          더 많은 케이스 보기
        </Button>
      </div>

      {/* Detail Modal */}
      {selectedCase && (
        <DetailModal
          caseData={{
            ...selectedCase,
            documents: [
              { name: '사고증명서', type: 'PDF', uploaded: '2시간 전' },
              { name: '견적서', type: 'PDF', uploaded: '1시간 전' },
              { name: '의료비영수증', type: 'JPG', uploaded: '30분 전' }
            ],
            timeline: [
              { date: selectedCase.date, action: '청구 접수', user: '시스템', status: '완료' },
              { date: selectedCase.date, action: 'AI 분석 시작', user: 'AI Engine', status: '완료' },
              { date: selectedCase.date, action: '문서 검증', user: 'AI Engine', status: '완료' },
              { date: '진행 중', action: '담당자 검토', user: selectedCase.assignee, status: '진행중' }
            ],
            analysis: {
              riskFactors: [
                { factor: '청구 금액', level: selectedCase.claimAmount > 3000000 ? 'high' : 'low', description: '평균 대비 청구 금액 분석' },
                { factor: '사기 위험도', level: selectedCase.fraudScore > 0.3 ? 'high' : selectedCase.fraudScore > 0.1 ? 'medium' : 'low', description: 'AI 기반 사기 위험도 점수' },
                { factor: '고객 이력', level: 'low', description: '이전 청구 이력 및 패턴 분석' }
              ],
              recommendations: [
                '모든 필수 서류가 제출되었습니다.',
                'AI 분석 결과 정상 범위 내 청구로 판단됩니다.',
                '추가 검토 없이 승인 가능합니다.'
              ]
            }
          }}
          isOpen={!!selectedCase}
          onClose={() => setSelectedCase(null)}
        />
      )}
      </CardContent>
    </Card>
  );
}