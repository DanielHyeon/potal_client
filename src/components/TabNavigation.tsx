import { memo, useState, useCallback } from 'react';
import { cn } from './ui/utils';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: number | string;
  disabled?: boolean;
  warning?: boolean;
}

interface TabNavigationProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  variant?: 'default' | 'pills' | 'underline';
  size?: 'sm' | 'default' | 'lg';
  orientation?: 'horizontal' | 'vertical';
  className?: string;
  fullWidth?: boolean;
}

export const TabNavigation = memo(function TabNavigation({
  tabs,
  activeTab,
  onTabChange,
  variant = 'default',
  size = 'default',
  orientation = 'horizontal',
  className,
  fullWidth = false
}: TabNavigationProps) {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const handleTabClick = useCallback((tabId: string, disabled?: boolean) => {
    if (!disabled && tabId !== activeTab) {
      onTabChange(tabId);
    }
  }, [activeTab, onTabChange]);

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-sm';
      case 'lg':
        return 'px-6 py-3 text-base';
      default:
        return 'px-4 py-2 text-sm';
    }
  };

  const getVariantClasses = (tab: Tab, isActive: boolean, isHovered: boolean) => {
    const baseClasses = 'relative transition-all duration-200 font-medium';
    const sizeClasses = getSizeClasses();

    switch (variant) {
      case 'pills':
        return cn(
          baseClasses,
          sizeClasses,
          'rounded-full',
          isActive && 'bg-primary text-primary-foreground shadow-sm',
          !isActive && !tab.disabled && 'hover:bg-accent text-muted-foreground hover:text-foreground',
          tab.disabled && 'opacity-50 cursor-not-allowed',
          tab.warning && !isActive && 'text-warning hover:text-warning'
        );
      
      case 'underline':
        return cn(
          baseClasses,
          sizeClasses,
          'border-b-2 rounded-none',
          isActive && 'border-primary text-primary',
          !isActive && 'border-transparent text-muted-foreground hover:text-foreground hover:border-border',
          tab.disabled && 'opacity-50 cursor-not-allowed',
          tab.warning && !isActive && 'text-warning hover:text-warning'
        );
      
      default:
        return cn(
          baseClasses,
          sizeClasses,
          'rounded-md',
          isActive && 'bg-accent text-foreground',
          !isActive && !tab.disabled && 'hover:bg-accent/50 text-muted-foreground hover:text-foreground',
          tab.disabled && 'opacity-50 cursor-not-allowed',
          tab.warning && !isActive && 'text-warning hover:text-warning'
        );
    }
  };

  return (
    <div 
      className={cn(
        "flex",
        orientation === 'horizontal' ? 'flex-row' : 'flex-col',
        orientation === 'horizontal' && 'border-b border-border',
        orientation === 'vertical' && 'border-r border-border',
        fullWidth && orientation === 'horizontal' && 'w-full',
        className
      )}
      role="tablist"
      aria-orientation={orientation}
    >
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeTab;
        const isHovered = tab.id === hoveredTab;
        
        return (
          <Button
            key={tab.id}
            variant="ghost"
            className={cn(
              getVariantClasses(tab, isActive, isHovered),
              fullWidth && orientation === 'horizontal' && 'flex-1',
              'justify-start gap-2'
            )}
            onClick={() => handleTabClick(tab.id, tab.disabled)}
            onMouseEnter={() => setHoveredTab(tab.id)}
            onMouseLeave={() => setHoveredTab(null)}
            disabled={tab.disabled}
            role="tab"
            aria-selected={isActive}
            aria-controls={`tabpanel-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
          >
            {tab.icon && (
              <span className={cn(
                "flex-shrink-0",
                size === 'sm' && "w-4 h-4",
                size === 'default' && "w-4 h-4",
                size === 'lg' && "w-5 h-5"
              )}>
                {tab.icon}
              </span>
            )}
            
            <span className="truncate">{tab.label}</span>
            
            {tab.badge !== undefined && (
              <Badge 
                variant={tab.warning ? "destructive" : "secondary"}
                className={cn(
                  "flex-shrink-0",
                  size === 'sm' && "h-4 px-1.5 text-xs",
                  size === 'default' && "h-5 px-2 text-xs",
                  size === 'lg' && "h-6 px-2.5 text-sm"
                )}
              >
                {tab.badge}
              </Badge>
            )}
            
            {/* 언더라인 변형에서 활성 상태 표시 */}
            {variant === 'underline' && isActive && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
            
            {/* 호버 효과 인디케이터 */}
            {variant === 'default' && isHovered && !isActive && (
              <div className="absolute inset-0 bg-accent/30 rounded-md -z-10" />
            )}
          </Button>
        );
      })}
      
      {/* 저장되지 않은 변경사항 경고 */}
      {tabs.some(tab => tab.warning) && (
        <div className={cn(
          "flex items-center px-2",
          orientation === 'horizontal' && 'ml-auto',
          orientation === 'vertical' && 'mt-auto'
        )}>
          <div className="w-2 h-2 bg-warning rounded-full animate-pulse" />
          <span className="ml-2 text-xs text-warning">변경사항 있음</span>
        </div>
      )}
    </div>
  );
});

// 탭 패널 컴포넌트
interface TabPanelProps {
  tabId: string;
  activeTab: string;
  children: React.ReactNode;
  className?: string;
}

export const TabPanel = memo(function TabPanel({
  tabId,
  activeTab,
  children,
  className
}: TabPanelProps) {
  const isActive = tabId === activeTab;
  
  return (
    <div
      id={`tabpanel-${tabId}`}
      role="tabpanel"
      aria-labelledby={`tab-${tabId}`}
      hidden={!isActive}
      className={cn(
        "focus:outline-none",
        isActive && "animate-fade-in",
        className
      )}
      tabIndex={0}
    >
      {isActive && children}
    </div>
  );
});