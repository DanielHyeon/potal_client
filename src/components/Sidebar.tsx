import { useState, memo, useCallback, useMemo } from 'react';
import { 
  Home, 
  FileCheck, 
  BarChart3, 
  Settings, 
  Users, 
  MessageSquare,
  HelpCircle,
  Code,
  Activity,
  Database,
  Monitor,
  Zap,
  TrendingUp,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  FileText,
  Plus,
  Clipboard,
  Brain,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowLeftToLine,
  ArrowRightFromLine
} from 'lucide-react';
import { Button } from './ui/button';

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export const Sidebar = memo(function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  // 메뉴 항목들을 메모이제이션 (정적 데이터)
  const menuItems = useMemo(() => [
    { icon: Home, label: '대시보드', key: 'dashboard' },
    { icon: Plus, label: '케이스 접수', key: 'intake' },
    { icon: FileCheck, label: '워크플로우 관리', key: 'workflow' },
    { icon: BarChart3, label: '통합 통계 분석', key: 'analytics' },
    { icon: TrendingUp, label: '고급 분석', key: 'advanced-analytics' },
    { icon: Monitor, label: '성능 모니터링', key: 'performance' },
    { icon: Activity, label: 'AI 모델 관리', key: 'aimodel' },
    { icon: MessageSquare, label: '감사 로그', key: 'audit' },
    { icon: Settings, label: '시스템 설정', key: 'settings' },
  ], []);

  const serviceItems = useMemo(() => [
    { label: 'RFC 관리', key: 'rfc', active: false, icon: FileText },
    { label: '거버넌스', key: 'governance', active: false, icon: Database },
    { label: '설명가능한 AI', key: 'xai', active: false, icon: Brain },
    { label: 'MRM', key: 'mrm', active: false, icon: Monitor },
    { label: 'MLOps', key: 'mlops', active: false, icon: Code },
    { label: '데모', key: 'demo', active: false, icon: Zap },
    { label: '결과분석', key: 'results', active: false, icon: BarChart3 },
  ], []);

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // 모바일 메뉴 토글 핸들러를 메모이제이션
  const handleMobileMenuToggle = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  // 사이드바 축소/확장 핸들러를 메모이제이션
  const handleCollapseToggle = useCallback(() => {
    setIsCollapsed(prev => !prev);
  }, []);

  // 페이지 변경 핸들러를 메모이제이션
  const handlePageClick = useCallback((pageKey: string) => {
    onPageChange(pageKey);
    if (isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  }, [onPageChange, isMobileMenuOpen]);
  
  const SidebarContent = () => (
    <div className="flex flex-col min-h-full">
      {/* Logo */}
      <div className="border-b border-sidebar-border bg-sidebar sidebar-header-transition">
        <div 
          className="px-4 sm:px-6 flex items-center justify-between w-full"
          style={{ height: '110px' }}
        >
          {isCollapsed ? (
            /* 축소된 상태: 로고와 버튼을 세로로 배치 */
            <div 
              className="flex flex-col items-center justify-center gap-3 sm:gap-4 w-full"
              style={{ height: '110px' }}
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-primary rounded-xl flex items-center justify-center shadow-soft flex-shrink-0">
                <Activity className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
              <div className="hidden lg:block">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCollapseToggle}
                  className="sidebar-collapse-button w-9 h-8 sm:w-10 sm:h-9 p-0 rounded-md text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/80 transition-all duration-300 flex items-center justify-center group border border-transparent hover:border-sidebar-border/30 hover:shadow-sm"
                  title="사이드바 확장"
                >
                  <ArrowRightFromLine className="w-4 h-4 sm:w-5 sm:h-5 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3" />
                </Button>
              </div>
            </div>
          ) : (
            /* 확장된 상태: 로고, 텍스트, 버튼을 가로로 배치 */
            <>
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-10 h-10 sm:w-12 sm:h-12 gradient-primary rounded-xl flex items-center justify-center shadow-soft flex-shrink-0">
                  <Activity className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-sidebar-foreground truncate text-base sm:text-lg leading-tight">
                    AI 손해보험
                  </h2>
                  <p className="text-sm sm:text-base text-sidebar-foreground/70 truncate leading-tight">자동화 포털</p>
                </div>
              </div>
              
              <div className="hidden lg:flex items-center flex-shrink-0 ml-3">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleCollapseToggle}
                  className="sidebar-collapse-button w-10 h-10 sm:w-12 sm:h-12 p-0 rounded-lg text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/80 transition-all duration-300 flex items-center justify-center group border border-transparent hover:border-sidebar-border/30 hover:shadow-sm"
                  title="사이드바 축소"
                >
                  <ArrowLeftToLine className="w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-3" />
                </Button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav 
        className="flex-1 p-4 sm:p-6 space-y-3 overflow-y-auto bg-sidebar"
        style={{ minHeight: 'calc(100vh - 110px)' }}
      >
        {/* Main Menu */}
        <div className="space-y-2">
          {!isCollapsed && (
            <p className="text-sm font-medium text-sidebar-foreground/60 px-4 py-3 uppercase tracking-wider">
              메인 메뉴
            </p>
          )}
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.key;
            
            return (
              <button
                key={item.key}
                onClick={() => handlePageClick(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-soft'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-sidebar-primary-foreground' : ''}`} />
                {!isCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-sidebar-accent text-sidebar-accent-foreground rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    {item.label}
                  </div>
                )}
                {isActive && (
                  <div className="absolute right-2 w-1.5 h-1.5 bg-sidebar-primary-foreground rounded-full" />
                )}
              </button>
            );
          })}
        </div>

        {/* Service Menu */}
        <div className="space-y-2 pt-6 border-t border-sidebar-border/50">
          {!isCollapsed && (
            <p className="text-sm font-medium text-sidebar-foreground/60 px-4 py-3 uppercase tracking-wider">
              서비스
            </p>
          )}
          {serviceItems.map((item) => {
            const isActive = currentPage === item.key;
            const Icon = item.icon;
            
            return (
              <button
                key={item.key}
                onClick={() => handlePageClick(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium'
                    : 'text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {!isCollapsed && (
                  <span className="truncate">{item.label}</span>
                )}
                <div className={`ml-auto w-2 h-2 rounded-full flex-shrink-0 ${
                  item.active ? 'bg-green-500' : 'bg-sidebar-foreground/20'
                }`} />
                {isCollapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-sidebar-accent text-sidebar-accent-foreground rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-10">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </nav>


    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={handleMobileMenuToggle}
          className="bg-card shadow-soft"
        >
          {isMobileMenuOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <Menu className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40 animate-fade-in"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div 
        className={`lg:hidden fixed left-0 top-0 w-80 max-w-[85vw] z-50 transform transition-transform duration-300 ease-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ height: '100vh' }}
      >
        <div 
          className="shadow-soft-hover"
          style={{ height: '100vh' }}
        >
          <SidebarContent />
        </div>
      </div>

      {/* Desktop Sidebar */}
      <div 
        className={`hidden lg:flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-out ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
        style={{ minHeight: '100vh', height: '100vh' }}
      >
        <SidebarContent />
      </div>
    </>
  );
});