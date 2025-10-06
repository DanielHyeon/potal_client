import { useState, memo, useCallback, useMemo } from 'react';
import { 
  Bell, 
  Search, 
  User, 
  Sun, 
  Moon, 
  Monitor,
  AlertCircle, 
  Settings,
  Globe,
  Wifi,
  WifiOff,
  Menu,
  X
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger 
} from './ui/dropdown-menu';
import { useTheme } from './ThemeProvider';
import { LiveStatusIndicator } from './LiveStatusIndicator';

export const Header = memo(function Header() {
  const { theme, actualTheme, toggleTheme } = useTheme();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  
  // 알림 데이터를 메모이제이션 (정적 데이터)
  const notifications = useMemo(() => [
    { id: 1, title: '새로운 청구 접수', message: 'CLAIM-2024-59303이 접수되었습니다.', time: '2분 전', type: 'info' },
    { id: 2, title: '자동 승인 완료', message: '15건의 청구가 자동 승인되었습니다.', time: '5분 전', type: 'success' },
    { id: 3, title: '시스템 알림', message: 'AI 모델 정확도가 94.8%로 향상되었습니다.', time: '10분 전', type: 'info' },
  ], []);

  // 검색 토글 핸들러를 메모이제이션
  const handleSearchToggle = useCallback(() => {
    setIsSearchOpen(prev => !prev);
  }, []);

  // 검색 닫기 핸들러를 메모이제이션  
  const handleSearchClose = useCallback(() => {
    setIsSearchOpen(false);
  }, []);

  // 읽지 않은 알림 수를 메모이제이션
  const unreadCount = useMemo(() => {
    return notifications.filter(n => n.type === 'info' || n.type === 'success').length;
  }, [notifications]);
  
  return (
    <header className="bg-background-tertiary border-b border-border shadow-soft">
      <div 
        className="px-4 sm:px-6 lg:px-8 flex items-center justify-between w-full"
        style={{ height: '110px' }}
      >
        {/* Left Section - Title (Hidden on mobile) */}
        <div className="hidden lg:flex flex-col justify-center min-w-0 flex-1">
          <h1 className="text-2xl xl:text-3xl font-semibold text-foreground leading-tight truncate">
            AI 손해보험 자동화 대시보드
          </h1>
          <div className="flex items-center gap-4 mt-2 xl:mt-3">
            <p className="text-base xl:text-lg text-foreground-muted leading-tight truncate">
              실시간 사고 및 청구 처리 모니터링
            </p>
            <LiveStatusIndicator />
          </div>
        </div>

        {/* Mobile Title */}
        <div className="lg:hidden flex flex-col justify-center min-w-0 flex-1">
          <h1 className="text-xl font-semibold text-foreground leading-tight truncate">
            AI 손해보험
          </h1>
          <div className="mt-1.5">
            <LiveStatusIndicator />
          </div>
        </div>
        
        {/* Right Section - Actions */}
        <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0 ml-4">
          {/* Search - Desktop */}
          <div className="hidden md:block relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground-muted w-5 h-5 sm:w-6 sm:h-6" />
            <Input 
              placeholder="검색어를 입력하세요" 
              className="pl-12 sm:pl-14 w-52 lg:w-72 h-11 sm:h-14 bg-input-background border-border text-foreground placeholder:text-foreground-muted focus:ring-2 focus:ring-primary transition-all duration-200 text-base"
            />
          </div>

          {/* Search - Mobile */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden w-11 h-11 sm:w-14 sm:h-14"
            onClick={handleSearchToggle}
          >
            <Search className="w-6 h-6 sm:w-7 sm:h-7" />
          </Button>

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="relative w-11 h-11 sm:w-14 sm:h-14">
                <Bell className="w-6 h-6 sm:w-7 sm:h-7" />
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-6 w-6 sm:h-7 sm:w-7 text-sm p-0 flex items-center justify-center"
                >
                  {notifications.length}
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 max-h-96 overflow-y-auto">
              <div className="p-3 border-b border-border">
                <h3 className="font-medium text-foreground">알림</h3>
                <p className="text-sm text-foreground-muted">{notifications.length}개의 새 알림</p>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {notifications.map((notification) => (
                  <DropdownMenuItem key={notification.id} className="p-3 cursor-pointer">
                    <div className="flex gap-3 w-full">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        notification.type === 'success' ? 'bg-success' : 
                        notification.type === 'warning' ? 'bg-warning' : 'bg-info'
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm text-foreground truncate">
                          {notification.title}
                        </p>
                        <p className="text-sm text-foreground-muted line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-foreground-muted mt-1">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </DropdownMenuItem>
                ))}
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="p-3 text-center text-primary font-medium cursor-pointer">
                모든 알림 보기
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="transition-colors duration-200 w-11 h-11 sm:w-14 sm:h-14"
            title={`현재 테마: ${theme === 'system' ? '시스템 (' + actualTheme + ')' : theme === 'light' ? '라이트' : '다크'}`}
          >
            {theme === 'system' ? (
              <Monitor className="w-6 h-6 sm:w-7 sm:h-7" />
            ) : theme === 'dark' ? (
              <Sun className="w-6 h-6 sm:w-7 sm:h-7" />
            ) : (
              <Moon className="w-6 h-6 sm:w-7 sm:h-7" />
            )}
          </Button>

          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="hidden sm:flex w-11 h-11 sm:w-14 sm:h-14">
                <Globe className="w-6 h-6 sm:w-7 sm:h-7" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>🇰🇷 한국어</DropdownMenuItem>
              <DropdownMenuItem>🇺🇸 English</DropdownMenuItem>
              <DropdownMenuItem>🇯🇵 日본語</DropdownMenuItem>
              <DropdownMenuItem>🇨🇳 中文</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="relative w-11 h-11 sm:w-14 sm:h-14">
                <User className="w-6 h-6 sm:w-7 sm:h-7" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="p-3 border-b border-border">
                <p className="font-medium text-foreground">김사정관</p>
                <p className="text-sm text-foreground-muted">손해사정부</p>
              </div>
              <DropdownMenuItem className="cursor-pointer">
                <User className="w-4 h-4 mr-2" />
                프로필 설정
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <Settings className="w-4 h-4 mr-2" />
                환경 설정
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer text-destructive">
                <AlertCircle className="w-4 h-4 mr-2" />
                로그아웃
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {/* Mobile Search Bar */}
      {isSearchOpen && (
        <div className="md:hidden px-4 sm:px-6 lg:px-8 pb-5 sm:pb-6 animate-slide-up">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-foreground-muted w-5 h-5" />
            <Input 
              placeholder="검색어를 입력하세요" 
              className="pl-12 w-full h-12 bg-input-background border-border text-foreground placeholder:text-foreground-muted text-base"
              autoFocus
            />
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 transform -translate-y-1/2"
              onClick={handleSearchClose}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </header>
  );
});