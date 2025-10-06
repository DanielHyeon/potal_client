import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { toast } from 'sonner@2.0.3';

interface AccessibilitySettings {
  highContrast: boolean;
  largeText: boolean;
  reducedMotion: boolean;
  screenReader: boolean;
  keyboardNavigation: boolean;
  focusVisible: boolean;
}

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  updateSetting: (key: keyof AccessibilitySettings, value: boolean) => void;
  announceToScreenReader: (message: string) => void;
  currentFocus: string | null;
  setCurrentFocus: (element: string | null) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType>({
  settings: {
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    screenReader: false,
    keyboardNavigation: true,
    focusVisible: true
  },
  updateSetting: () => {},
  announceToScreenReader: () => {},
  currentFocus: null,
  setCurrentFocus: () => {}
});

export const useAccessibility = () => useContext(AccessibilityContext);

interface AccessibilityProviderProps {
  children: ReactNode;
}

export function AccessibilityProvider({ children }: AccessibilityProviderProps) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    // 로컬 스토리지에서 설정 로드
    const saved = localStorage.getItem('accessibility-settings');
    if (saved) {
      return JSON.parse(saved);
    }
    
    // 시스템 설정 감지
    return {
      highContrast: window.matchMedia('(prefers-contrast: high)').matches,
      largeText: false,
      reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
      screenReader: false,
      keyboardNavigation: true,
      focusVisible: true
    };
  });

  const [currentFocus, setCurrentFocus] = useState<string | null>(null);
  const [announcements, setAnnouncements] = useState<string[]>([]);

  const updateSetting = (key: keyof AccessibilitySettings, value: boolean) => {
    setSettings(prev => {
      const newSettings = { ...prev, [key]: value };
      localStorage.setItem('accessibility-settings', JSON.stringify(newSettings));
      return newSettings;
    });

    // 설정 변경 알림
    const settingNames = {
      highContrast: '고대비 모드',
      largeText: '큰 텍스트',
      reducedMotion: '모션 감소',
      screenReader: '스크린 리더',
      keyboardNavigation: '키보드 탐색',
      focusVisible: '포커스 표시'
    };

    toast.success(`${settingNames[key]}가 ${value ? '활성화' : '비활성화'}되었습니다.`);
  };

  const announceToScreenReader = (message: string) => {
    setAnnouncements(prev => [...prev, message]);
    
    // 스크린 리더를 위한 live region 업데이트
    const liveRegion = document.getElementById('sr-live-region');
    if (liveRegion) {
      liveRegion.textContent = message;
      
      // 메시지 초기화 (중복 읽기 방지)
      setTimeout(() => {
        liveRegion.textContent = '';
      }, 1000);
    }
  };

  // CSS 변수 업데이트
  useEffect(() => {
    const root = document.documentElement;
    
    if (settings.highContrast) {
      root.style.setProperty('--background', '#000000');
      root.style.setProperty('--foreground', '#ffffff');
      root.style.setProperty('--border', '#ffffff');
      root.style.setProperty('--muted', '#333333');
    } else {
      root.style.removeProperty('--background');
      root.style.removeProperty('--foreground');
      root.style.removeProperty('--border');
      root.style.removeProperty('--muted');
    }

    if (settings.largeText) {
      root.style.setProperty('--font-size', '20px');
    } else {
      root.style.setProperty('--font-size', '16px');
    }

    if (settings.reducedMotion) {
      root.style.setProperty('--animation-duration', '0.01s');
      root.style.setProperty('--transition-duration', '0.01s');
    } else {
      root.style.removeProperty('--animation-duration');
      root.style.removeProperty('--transition-duration');
    }
  }, [settings]);

  // 키보드 탐색 지원
  useEffect(() => {
    if (!settings.keyboardNavigation) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Tab 키로 포커스 이동 추적
      if (e.key === 'Tab') {
        setTimeout(() => {
          const activeElement = document.activeElement;
          if (activeElement && activeElement.id) {
            setCurrentFocus(activeElement.id);
          }
        }, 0);
      }

      // ESC 키로 모달/오버레이 닫기
      if (e.key === 'Escape') {
        const openDialog = document.querySelector('[role="dialog"]');
        if (openDialog) {
          const closeButton = openDialog.querySelector('[data-close]') as HTMLElement;
          if (closeButton) {
            closeButton.click();
          }
        }
      }

      // 화살표 키로 메뉴 탐색
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        const currentElement = document.activeElement;
        const role = currentElement?.getAttribute('role');
        
        if (role === 'menuitem' || role === 'tab' || role === 'button') {
          e.preventDefault();
          navigateWithArrows(e.key, currentElement as HTMLElement);
        }
      }

      // Enter/Space 키로 버튼 활성화
      if ((e.key === 'Enter' || e.key === ' ') && e.target) {
        const target = e.target as HTMLElement;
        if (target.role === 'button' || target.tagName === 'BUTTON') {
          e.preventDefault();
          target.click();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [settings.keyboardNavigation]);

  const navigateWithArrows = (key: string, currentElement: HTMLElement) => {
    const parent = currentElement.closest('[role="menu"], [role="tablist"], [role="group"]');
    if (!parent) return;

    const focusableElements = Array.from(
      parent.querySelectorAll('[role="menuitem"], [role="tab"], button:not([disabled])')
    ) as HTMLElement[];

    const currentIndex = focusableElements.indexOf(currentElement);
    let nextIndex = currentIndex;

    switch (key) {
      case 'ArrowUp':
      case 'ArrowLeft':
        nextIndex = currentIndex > 0 ? currentIndex - 1 : focusableElements.length - 1;
        break;
      case 'ArrowDown':
      case 'ArrowRight':
        nextIndex = currentIndex < focusableElements.length - 1 ? currentIndex + 1 : 0;
        break;
    }

    if (focusableElements[nextIndex]) {
      focusableElements[nextIndex].focus();
    }
  };

  // 포커스 트랩 (모달용)
  const trapFocus = (container: HTMLElement) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    ) as NodeListOf<HTMLElement>;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    container.addEventListener('keydown', handleTabKey);
    return () => container.removeEventListener('keydown', handleTabKey);
  };

  // 스크린 리더 지원
  useEffect(() => {
    // Live region 생성
    if (!document.getElementById('sr-live-region')) {
      const liveRegion = document.createElement('div');
      liveRegion.id = 'sr-live-region';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.style.position = 'absolute';
      liveRegion.style.left = '-10000px';
      liveRegion.style.width = '1px';
      liveRegion.style.height = '1px';
      liveRegion.style.overflow = 'hidden';
      document.body.appendChild(liveRegion);
    }

    // Skip links 추가
    if (!document.getElementById('skip-links')) {
      const skipLinks = document.createElement('div');
      skipLinks.id = 'skip-links';
      skipLinks.innerHTML = `
        <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-600 text-white p-2 z-50">
          메인 콘텐츠로 건너뛰기
        </a>
        <a href="#sidebar" class="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-32 bg-blue-600 text-white p-2 z-50">
          사이드바로 건너뛰기
        </a>
      `;
      document.body.insertBefore(skipLinks, document.body.firstChild);
    }
  }, []);

  const contextValue = {
    settings,
    updateSetting,
    announceToScreenReader,
    currentFocus,
    setCurrentFocus
  };

  return (
    <AccessibilityContext.Provider value={contextValue}>
      <div className={`
        ${settings.highContrast ? 'high-contrast' : ''}
        ${settings.largeText ? 'large-text' : ''}
        ${settings.reducedMotion ? 'reduced-motion' : ''}
        ${settings.focusVisible ? 'focus-visible' : ''}
      `}>
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
}