import { useState } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Avatar } from './ui/avatar';
import { 
  MessageSquare, 
  Send, 
  MoreHorizontal, 
  Heart,
  Reply,
  Clock,
  Pin,
  AlertCircle
} from 'lucide-react';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from './ui/dropdown-menu';
import { toast } from 'sonner@2.0.3';

const comments = [
  {
    id: 1,
    author: '김사정관',
    role: '손해사정부',
    content: 'CLAIM-2024-59302 건에 대해 추가 서류 검토가 필요합니다. 차량 손상 정도와 수리비 견적서를 다시 확인해주세요.',
    timestamp: '10분 전',
    priority: 'high',
    likes: 3,
    replies: 1,
    isPinned: true
  },
  {
    id: 2,
    author: '박분석가',
    role: 'AI분석팀',
    content: '오늘 AI 모델 정확도가 94.8%로 향상되었습니다. 새로운 특성 엔지니어링 적용 결과가 긍정적으로 나타나고 있어요.',
    timestamp: '25분 전',
    priority: 'normal',
    likes: 8,
    replies: 3,
    isPinned: false
  },
  {
    id: 3,
    author: '이개발자',
    role: '시스템개발팀',
    content: '네트워크 사용률이 높아지고 있습니다. 트래픽 분산을 위한 로드밸런서 추가 구성을 검토해보겠습니다.',
    timestamp: '1시간 전',
    priority: 'medium',
    likes: 2,
    replies: 0,
    isPinned: false
  },
  {
    id: 4,
    author: '최품질관리',
    role: '품질관리팀',
    content: '이번 주 처리 품질 검사 결과 전반적으로 우수한 성과를 보이고 있습니다. 특히 자동 승인 정확도가 크게 개선되었네요.',
    timestamp: '2시간 전',
    priority: 'normal',
    likes: 5,
    replies: 2,
    isPinned: false
  }
];

export function Comments() {
  const [newComment, setNewComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!newComment.trim()) return;
    
    setIsSubmitting(true);
    
    // 시뮬레이션: 댓글 제출
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success('댓글이 성공적으로 등록되었습니다.');
    setNewComment('');
    setIsSubmitting(false);
  };

  const handleLike = (commentId: number) => {
    toast.success('좋아요를 눌렀습니다.');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'medium':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted text-foreground-muted border-border';
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'high':
        return '긴급';
      case 'medium':
        return '보통';
      default:
        return '일반';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case '손해사정부':
        return 'bg-primary/10 text-primary border-primary/20';
      case 'AI분석팀':
        return 'bg-success/10 text-success border-success/20';
      case '시스템개발팀':
        return 'bg-info/10 text-info border-info/20';
      case '품질관리팀':
        return 'bg-warning/10 text-warning border-warning/20';
      default:
        return 'bg-muted text-foreground-muted border-border';
    }
  };

  return (
    <ResponsiveCard>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">팀 커뮤니케이션</h3>
        </div>
        <Badge variant="secondary" className="text-xs">
          {comments.length}개 메시지
        </Badge>
      </div>

      {/* New Comment Input */}
      <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-muted/30 rounded-lg border border-border">
        <Textarea
          placeholder="팀원들과 소통해보세요..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="min-h-[80px] mb-3 resize-none border-0 bg-transparent focus:ring-0 text-sm"
        />
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs">
              김사정관
            </Badge>
            <span className="text-xs text-foreground-muted">손해사정부</span>
          </div>
          <Button
            size="sm"
            onClick={handleSubmit}
            disabled={!newComment.trim() || isSubmitting}
            className="gap-2"
          >
            <Send className="w-3 h-3" />
            {isSubmitting ? '전송 중...' : '전송'}
          </Button>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-3 sm:space-y-4 max-h-96 overflow-y-auto">
        {comments.map((comment, index) => (
          <div
            key={comment.id}
            className={`p-3 sm:p-4 rounded-lg border transition-all duration-200 hover:shadow-soft animate-slide-up ${
              comment.isPinned ? 'bg-primary/5 border-primary/20' : 'bg-card border-border'
            }`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Comment Header */}
            <div className="flex items-start justify-between mb-2 sm:mb-3">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                {comment.isPinned && (
                  <Pin className="w-3 h-3 text-primary flex-shrink-0" />
                )}
                
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-foreground truncate">
                      {comment.author}
                    </span>
                    <Badge className={`text-xs ${getRoleColor(comment.role)}`}>
                      {comment.role}
                    </Badge>
                    {comment.priority !== 'normal' && (
                      <Badge className={`text-xs ${getPriorityColor(comment.priority)}`}>
                        {getPriorityLabel(comment.priority)}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-foreground-muted">
                    <Clock className="w-3 h-3" />
                    <span>{comment.timestamp}</span>
                  </div>
                </div>
              </div>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Reply className="w-4 h-4 mr-2" />
                    답글
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Pin className="w-4 h-4 mr-2" />
                    {comment.isPinned ? '고정 해제' : '고정'}
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    신고
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Comment Content */}
            <p className="text-sm text-foreground-secondary leading-relaxed mb-3">
              {comment.content}
            </p>

            {/* Comment Actions */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleLike(comment.id)}
                  className="h-auto p-1 text-foreground-muted hover:text-destructive transition-colors duration-200"
                >
                  <Heart className="w-4 h-4 mr-1" />
                  <span className="text-xs">{comment.likes}</span>
                </Button>

                {comment.replies > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto p-1 text-foreground-muted hover:text-primary transition-colors duration-200"
                  >
                    <Reply className="w-4 h-4 mr-1" />
                    <span className="text-xs">{comment.replies}개 답글</span>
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
          <MessageSquare className="w-4 h-4 mr-2" />
          모든 메시지 보기
        </Button>
      </div>
    </ResponsiveCard>
  );
}