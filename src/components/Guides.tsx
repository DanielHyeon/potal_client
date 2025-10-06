import { useState } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  BookOpen, 
  ExternalLink, 
  Download, 
  Play,
  FileText,
  Video,
  HelpCircle,
  Lightbulb,
  Star,
  Clock
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const guides = [
  {
    id: 1,
    title: 'AI 모델 해석 가이드',
    description: '머신러닝 모델의 예측 결과를 이해하고 해석하는 방법',
    type: 'document',
    difficulty: 'intermediate',
    duration: '15분',
    rating: 4.8,
    isNew: true,
    category: 'AI/ML'
  },
  {
    id: 2,
    title: '청구 처리 워크플로우',
    description: '보험 청구부터 승인까지 전체 프로세스 안내',
    type: 'video',
    difficulty: 'beginner',
    duration: '8분',
    rating: 4.9,
    isNew: false,
    category: '프로세스'
  },
  {
    id: 3,
    title: '사기 탐지 시스템 활용법',
    description: 'AI 기반 사기 탐지 시스템 사용 및 결과 분석 방법',
    type: 'interactive',
    difficulty: 'advanced',
    duration: '25분',
    rating: 4.7,
    isNew: true,
    category: '보안'
  },
  {
    id: 4,
    title: '대시보드 커스터마이징',
    description: '개인 맞춤형 대시보드 설정 및 위젯 구성 방법',
    type: 'document',
    difficulty: 'beginner',
    duration: '5분',
    rating: 4.6,
    isNew: false,
    category: 'UI/UX'
  },
  {
    id: 5,
    title: '성능 최적화 팁',
    description: '시스템 성능 향상을 위한 실용적인 팁과 모범 사례',
    type: 'document',
    difficulty: 'intermediate',
    duration: '12분',
    rating: 4.5,
    isNew: false,
    category: '시스템'
  }
];

const quickTips = [
  {
    title: '키보드 단축키',
    description: 'Ctrl+K로 빠른 검색을 이용해보세요',
    icon: Lightbulb
  },
  {
    title: '실시간 알림',
    description: '중요한 케이스 업데이트를 놓치지 마세요',
    icon: HelpCircle
  },
  {
    title: '데이터 내보내기',
    description: '보고서 데이터를 Excel/PDF로 내보낼 수 있습니다',
    icon: Download
  }
];

export function Guides() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleViewGuide = (guide: typeof guides[0]) => {
    toast.success(`"${guide.title}" 가이드를 열었습니다.`);
  };

  const handleDownload = (guide: typeof guides[0]) => {
    toast.success(`"${guide.title}" 다운로드를 시작합니다.`);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'interactive':
        return <Play className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'interactive':
        return 'bg-success/10 text-success border-success/20';
      default:
        return 'bg-primary/10 text-primary border-primary/20';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-success/10 text-success border-success/20';
      case 'intermediate':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'advanced':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      default:
        return 'bg-muted text-foreground-muted border-border';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return '초급';
      case 'intermediate':
        return '중급';
      case 'advanced':
        return '고급';
      default:
        return '미분류';
    }
  };

  const categories = ['all', ...Array.from(new Set(guides.map(g => g.category)))];
  const filteredGuides = selectedCategory === 'all' 
    ? guides 
    : guides.filter(g => g.category === selectedCategory);

  return (
    <ResponsiveCard>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">학습 자료</h3>
        </div>
        <Badge variant="secondary" className="text-xs">
          {guides.length}개 가이드
        </Badge>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className="whitespace-nowrap text-xs"
          >
            {category === 'all' ? '전체' : category}
          </Button>
        ))}
      </div>

      {/* Quick Tips */}
      <div className="mb-4 sm:mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">빠른 팁</h4>
        <div className="grid gap-2">
          {quickTips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <div
                key={index}
                className="p-2 sm:p-3 bg-muted/30 rounded-lg border border-border hover:border-opacity-60 transition-all duration-200 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-2 sm:gap-3">
                  <Icon className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground">{tip.title}</p>
                    <p className="text-xs text-foreground-muted">{tip.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Guides List */}
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {filteredGuides.map((guide, index) => (
          <div
            key={guide.id}
            className="p-3 sm:p-4 border border-border rounded-lg hover:border-opacity-60 transition-all duration-200 hover:shadow-soft group animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Guide Header */}
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <div className={`p-1.5 rounded ${getTypeColor(guide.type)}`}>
                  {getTypeIcon(guide.type)}
                </div>
                
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {guide.title}
                    </h4>
                    {guide.isNew && (
                      <Badge className="bg-success/10 text-success border-success/20 text-xs">
                        NEW
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-foreground-muted">
                    <Badge className={`text-xs ${getDifficultyColor(guide.difficulty)}`}>
                      {getDifficultyLabel(guide.difficulty)}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{guide.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-warning fill-current" />
                      <span>{guide.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Guide Description */}
            <p className="text-xs sm:text-sm text-foreground-muted mb-3 leading-relaxed">
              {guide.description}
            </p>

            {/* Guide Actions */}
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="text-xs">
                {guide.category}
              </Badge>
              
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleViewGuide(guide)}
                  className="h-auto p-1 text-xs"
                >
                  <ExternalLink className="w-3 h-3 mr-1" />
                  보기
                </Button>
                
                {guide.type === 'document' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDownload(guide)}
                    className="h-auto p-1 text-xs"
                  >
                    <Download className="w-3 h-3 mr-1" />
                    다운로드
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-border">
        <Button variant="outline" className="w-full text-sm">
          <BookOpen className="w-4 h-4 mr-2" />
          학습 센터 방문
        </Button>
      </div>
    </ResponsiveCard>
  );
}