import { 
  createContext, 
  useContext, 
  useEffect, 
  useState, 
  ReactNode, 
  useCallback,
  useMemo,
  useRef
} from 'react';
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

// 디바운스 훅
function useDebounce<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<NodeJS.Timeout>();

  return useCallback((...args: Parameters<T>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      callback(...args);
    }, delay);
  }, [callback, delay]);
}

// 스로틀 훅
function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<NodeJS.Timeout>();
  const lastExecRef = useRef<number>(0);

  return useCallback((...args: Parameters<T>) => {
    const now = Date.now();
    
    if (now - lastExecRef.current > delay) {
      callback(...args);
      lastExecRef.current = now;
    } else {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        callback(...args);
        lastExecRef.current = Date.now();
      }, delay - (now - lastExecRef.current));
    }
  }, [callback, delay]);
}

export function OptimizedAccessibilityProvider({ children }: AccessibilityProviderProps) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    // 안전한 localStorage 접근
    try {
      const saved = localStorage.getItem('accessibility-settings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (error) {
      console.warn('Failed to load accessibility settings from localStorage:', error);
    }
    
    // 시스템 설정 감지 (안전하게)
    const getSystemPreference = (query: string, fallback: boolean = false) => {
      try {
        return window.matchMedia?.(query)?.matches ?? fallback;
      } catch {
        return fallback;
      }
    };

    return {
      highContrast: getSystemPreference('(prefers-contrast: high)'),
      largeText: false,
      reducedMotion: getSystemPreference('(prefers-reduced-motion: reduce)'),
      screenReader: false,
      keyboardNavigation: true,
      focusVisible: true
    };
  });

  const [currentFocus, setCurrentFocus] = useState<string | null>(null);
  const settingsRef = useRef(settings);
  
  // 설정 변경 시 ref 업데이트
  useEffect(() => {
    settingsRef.current = settings;
  }, [settings]);

  // CSS 변수 업데이트를 위한 디바운스된 함수
  const updateCSSVariables = useDebounce((newSettings: AccessibilitySettings) => {
    const root = document.documentElement;
    
    // 배치 업데이트로 리플로우 최소화
    requestAnimationFrame(() => {
      // High contrast
      if (newSettings.highContrast) {
        root.style.setProperty('--accessibility-bg', '#000000');
        root.style.setProperty('--accessibility-fg', '#ffffff');
        root.style.setProperty('--accessibility-border', '#ffffff');
        root.style.setProperty('--accessibility-muted', '#333333');
        root.setAttribute('data-high-contrast', 'true');
      } else {
        root.style.removeProperty('--accessibility-bg');
        root.style.removeProperty('--accessibility-fg');
        root.style.removeProperty('--accessibility-border');
        root.style.removeProperty('--accessibility-muted');
        root.removeAttribute('data-high-contrast');
      }

      // Large text
      root.style.setProperty(
        '--accessibility-font-scale', 
        newSettings.largeText ? '1.25' : '1'
      );
      root.setAttribute('data-large-text', newSettings.largeText.toString());

      // Reduced motion
      root.style.setProperty(
        '--accessibility-animation-duration',
        newSettings.reducedMotion ? '0.01s' : 'var(--animation-duration-normal)'
      );
      root.style.setProperty(
        '--accessibility-transition-duration',
        newSettings.reducedMotion ? '0.01s' : 'var(--animation-duration-normal)'
      );
      root.setAttribute('data-reduced-motion', newSettings.reducedMotion.toString());

      // Focus visible
      root.setAttribute('data-focus-visible', newSettings.focusVisible.toString());
    });
  }, 100); // 100ms 디바운스

  // 스크린 리더 알림을 위한 스로틀된 함수
  const announceToScreenReader = useThrottle((message: string) => {
    const liveRegion = document.getElementById('sr-live-region');
    if (liveRegion) {
      liveRegion.textContent = message;
      
      // 메시지 초기화 (중복 읽기 방지)
      setTimeout(() => {
        if (liveRegion.textContent === message) {
          liveRegion.textContent = '';
        }
      }, 1000);
    }
  }, 200); // 200ms 스로틀

  // 설정 업데이트 함수 (메모이제이션)
  const updateSetting = useCallback((key: keyof AccessibilitySettings, value: boolean) => {
    setSettings(prevSettings => {
      const newSettings = { ...prevSettings, [key]: value };
      
      // localStorage 저장 (비동기)
      requestIdleCallback(() => {
        try {
          localStorage.setItem('accessibility-settings', JSON.stringify(newSettings));
        } catch (error) {
          console.warn('Failed to save accessibility settings:', error);
        }
      });

      // CSS 변수 업데이트
      updateCSSVariables(newSettings);

      return newSettings;
    });

    // 설정 변경 알림
    const settingNames: Record<keyof AccessibilitySettings, string> = {
      highContrast: '고대비 모드',
      largeText: '큰 텍스트',
      reducedMotion: '모션 감소',
      screenReader: '스크린 리더',
      keyboardNavigation: '키보드 탐색',
      focusVisible: '포커스 표시'
    };

    // 토스트 알림도 스로틀
    requestIdleCallback(() => {
      toast.success(`${settingNames[key]}가 ${value ? '활성화' : '비활성화'}되었습니다.`);
    });
  }, [updateCSSVariables]);

  // 초기 CSS 변수 설정
  useEffect(() => {
    updateCSSVariables(settings);
  }, []); // 빈 의존성 배열로 초기화만

  // 키보드 탐색 지원 (스로틀된 이벤트 핸들러)
  const handleKeyDown = useThrottle((e: KeyboardEvent) => {
    if (!settingsRef.current.keyboardNavigation) return;

    switch (e.key) {
      case 'Tab':
        // 포커스 추적을 다음 프레임으로 지연
        requestAnimationFrame(() => {
          const activeElement = document.activeElement;
          if (activeElement?.id) {
            setCurrentFocus(activeElement.id);
          }
        });
        break;

      case 'Escape':
        const openDialog = document.querySelector('[role="dialog"]');
        if (openDialog) {
          const closeButton = openDialog.querySelector('[data-close]') as HTMLElement;
          closeButton?.click();
        }
        break;

      case 'ArrowUp':
      case 'ArrowDown':
      case 'ArrowLeft':
      case 'ArrowRight':
        const currentElement = document.activeElement as HTMLElement;
        const role = currentElement?.getAttribute('role');
        
        if (role === 'menuitem' || role === 'tab' || role === 'button') {
          e.preventDefault();
          navigateWithArrows(e.key, currentElement);
        }
        break;

      case 'Enter':
      case ' ':
        const target = e.target as HTMLElement;
        if (target.role === 'button' || target.tagName === 'BUTTON') {
          e.preventDefault();
          target.click();
        }
        break;
    }
  }, 50); // 50ms 스로틀

  const navigateWithArrows = useCallback((key: string, currentElement: HTMLElement) => {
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

    focusableElements[nextIndex]?.focus();
  }, []);

  // 키보드 이벤트 리스너 등록
  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // 스크린 리더 지원 초기화 (한 번만 실행)
  useEffect(() => {
    // Live region 생성
    if (!document.getElementById('sr-live-region')) {
      const liveRegion = document.createElement('div');
      liveRegion.id = 'sr-live-region';
      liveRegion.setAttribute('aria-live', 'polite');
      liveRegion.setAttribute('aria-atomic', 'true');
      liveRegion.className = 'sr-only';
      document.body.appendChild(liveRegion);
    }

    // Skip links 추가
    if (!document.getElementById('skip-links')) {
      const skipLinks = document.createElement('div');
      skipLinks.id = 'skip-links';
      skipLinks.innerHTML = `
        <a href="#main-content" class="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-primary text-primary-foreground p-2 z-50 rounded">
          메인 콘텐츠로 건너뛰기
        </a>
        <a href="#sidebar" class="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-32 bg-primary text-primary-foreground p-2 z-50 rounded">
          사이드바로 건너뛰기
        </a>
      `;
      document.body.insertBefore(skipLinks, document.body.firstChild);
    }
  }, []);

  // 컨텍스트 값 메모이제이션
  const contextValue = useMemo(() => ({
    settings,
    updateSetting,
    announceToScreenReader,
    currentFocus,
    setCurrentFocus
  }), [settings, updateSetting, announceToScreenReader, currentFocus]);

  // 클래스명 메모이제이션
  const containerClasses = useMemo(() => {
    return [
      settings.highContrast && 'accessibility-high-contrast',
      settings.largeText && 'accessibility-large-text',
      settings.reducedMotion && 'accessibility-reduced-motion',
      settings.focusVisible && 'accessibility-focus-visible'
    ].filter(Boolean).join(' ');
  }, [settings]);

  return (
    <AccessibilityContext.Provider value={contextValue}>
      <div className={containerClasses} data-accessibility-provider>
        {children}
      </div>
    </AccessibilityContext.Provider>
  );
}

// 기존 AccessibilityProvider를 최적화된 버전으로 대체
export { OptimizedAccessibilityProvider as AccessibilityProvider };