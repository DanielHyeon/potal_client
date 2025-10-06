import { X, FileText, User, Calendar, DollarSign, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';

interface CaseDetail {
  id: string;
  customerName: string;
  claimAmount: number;
  date: string;
  status: string;
  confidence: number;
  fraudScore: number;
  documents: Array<{
    name: string;
    type: string;
    uploaded: string;
  }>;
  timeline: Array<{
    date: string;
    action: string;
    user: string;
    status: string;
  }>;
  analysis: {
    riskFactors: Array<{
      factor: string;
      level: 'low' | 'medium' | 'high';
      description: string;
    }>;
    recommendations: string[];
  };
}

interface DetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  caseData: CaseDetail | null;
}

export function DetailModal({ isOpen, onClose, caseData }: DetailModalProps) {
  if (!caseData) return null;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case '승인': return 'bg-green-600';
      case '검토중': return 'bg-yellow-600';
      case '거부': return 'bg-red-600';
      default: return 'bg-gray-600';
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>케이스 상세 정보 - {caseData.id}</span>
            <Badge className={`${getStatusColor(caseData.status)} text-white`}>
              {caseData.status}
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* 기본 정보 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-blue-500" />
                <div>
                  <p className="text-sm text-muted-foreground">고객명</p>
                  <p className="font-medium text-foreground">{caseData.customerName}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-green-500" />
                <div>
                  <p className="text-sm text-muted-foreground">청구 금액</p>
                  <p className="font-medium text-foreground">₩{caseData.claimAmount.toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-purple-500" />
                <div>
                  <p className="text-sm text-muted-foreground">접수일</p>
                  <p className="font-medium text-foreground">{caseData.date}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-2">AI 신뢰도</p>
                <div className="flex items-center gap-2">
                  <Progress value={caseData.confidence} className="flex-1" />
                  <span className="text-sm font-medium">{caseData.confidence}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* 위험 분석 */}
          <div className="bg-muted/30 rounded-lg p-4">
            <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
              위험 요인 분석
            </h3>
            
            <div className="space-y-3">
              {caseData.analysis.riskFactors.map((factor, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-background rounded border border-border">
                  <div>
                    <p className="font-medium text-foreground">{factor.factor}</p>
                    <p className="text-sm text-muted-foreground">{factor.description}</p>
                  </div>
                  <Badge variant="outline" className={getRiskColor(factor.level)}>
                    {factor.level === 'high' ? '높음' : factor.level === 'medium' ? '보통' : '낮음'}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* 제출 문서 */}
          <div>
            <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              제출 문서
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {caseData.documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded border border-border">
                  <div>
                    <p className="font-medium text-foreground">{doc.name}</p>
                    <p className="text-sm text-muted-foreground">{doc.type} • {doc.uploaded}</p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-green-500" />
                </div>
              ))}
            </div>
          </div>

          {/* 처리 이력 */}
          <div>
            <h3 className="font-medium text-foreground mb-3">처리 이력</h3>
            
            <div className="space-y-3">
              {caseData.timeline.map((event, index) => (
                <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-foreground">{event.action}</p>
                      <span className="text-sm text-muted-foreground">{event.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">담당자: {event.user}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 권장사항 */}
          <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-4">
            <h3 className="font-medium text-blue-700 dark:text-blue-300 mb-3">AI 권장사항</h3>
            <ul className="space-y-2">
              {caseData.analysis.recommendations.map((rec, index) => (
                <li key={index} className="text-sm text-blue-600 dark:text-blue-400 flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-4 border-t border-border">
          <Button variant="outline" onClick={onClose}>
            닫기
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white">
            처리 계속
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}