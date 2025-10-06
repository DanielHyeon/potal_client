import { createContext, useContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';

type Theme = 'light' | 'dark' | 'system';
type ActualTheme = 'light' | 'dark';

interface ThemeContextType {
  theme: Theme;
  actualTheme: ActualTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const THEME_STORAGE_KEY = 'theme';
const VALID_THEMES: Theme[] = ['light', 'dark', 'system'];

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeState, setThemeState] = useState<{
    theme: Theme;
    actualTheme: ActualTheme;
    isLoading: boolean;
  }>({
    theme: 'system',
    actualTheme: 'light',
    isLoading: true
  });

  // 시스템 테마 감지 - 메모이제이션
  const getSystemTheme = useCallback((): ActualTheme => {
    if (typeof window === 'undefined') return 'light';
    
    try {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch (error) {
      console.warn('시스템 테마 감지 실패, 기본값 사용:', error);
      return 'light';
    }
  }, []);

  // 테마 적용 함수 - 메모이제이션
  const applyTheme = useCallback((theme: ActualTheme) => {
    if (typeof window === 'undefined') return;
    
    try {
      const root = document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(theme);
      
      // 메타 태그 업데이트 (PWA 지원)
      const themeColorMeta = document.querySelector('meta[name="theme-color"]');
      if (themeColorMeta) {
        themeColorMeta.setAttribute('content', theme === 'dark' ? '#1f2937' : '#ffffff');
      }
    } catch (error) {
      console.warn('테마 적용 실패:', error);
    }
  }, []);

  // 실제 테마 계산 - 메모이제이션
  const calculateActualTheme = useCallback((theme: Theme): ActualTheme => {
    if (theme === 'system') {
      return getSystemTheme();
    }
    return theme as ActualTheme;
  }, [getSystemTheme]);

  // 초기 테마 설정
  useEffect(() => {
    const initializeTheme = () => {
      try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) as Theme;
        const initialTheme = (savedTheme && VALID_THEMES.includes(savedTheme)) 
          ? savedTheme 
          : 'system';
        
        const actualTheme = calculateActualTheme(initialTheme);
        
        setThemeState({
          theme: initialTheme,
          actualTheme,
          isLoading: false
        });
        
        applyTheme(actualTheme);
      } catch (error) {
        console.warn('테마 초기화 실패, 기본 테마 사용:', error);
        const defaultActualTheme = getSystemTheme();
        
        setThemeState({
          theme: 'system',
          actualTheme: defaultActualTheme,
          isLoading: false
        });
        
        applyTheme(defaultActualTheme);
      }
    };

    initializeTheme();
  }, [calculateActualTheme, applyTheme, getSystemTheme]);

  // 시스템 테마 변경 감지
  useEffect(() => {
    if (themeState.theme !== 'system' || typeof window === 'undefined') return;

    let mediaQuery: MediaQueryList;
    
    try {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      const handleSystemThemeChange = (e: MediaQueryListEvent) => {
        const newSystemTheme: ActualTheme = e.matches ? 'dark' : 'light';
        
        setThemeState(prev => ({
          ...prev,
          actualTheme: newSystemTheme
        }));
        
        applyTheme(newSystemTheme);
      };

      // 최신 브라우저의 addEventListener 사용
      if (mediaQuery.addEventListener) {
        mediaQuery.addEventListener('change', handleSystemThemeChange);
        return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
      } else {
        // 레거시 브라우저 지원
        mediaQuery.addListener(handleSystemThemeChange);
        return () => mediaQuery.removeListener(handleSystemThemeChange);
      }
    } catch (error) {
      console.warn('시스템 테마 변경 감지 설정 실패:', error);
    }
  }, [themeState.theme, applyTheme]);

  // 테마 설정 함수 - 메모이제이션
  const setTheme = useCallback((newTheme: Theme) => {
    if (!VALID_THEMES.includes(newTheme)) {
      console.warn('유효하지 않은 테마:', newTheme);
      return;
    }

    const actualTheme = calculateActualTheme(newTheme);
    
    setThemeState(prev => ({
      ...prev,
      theme: newTheme,
      actualTheme
    }));
    
    applyTheme(actualTheme);
    
    try {
      localStorage.setItem(THEME_STORAGE_KEY, newTheme);
    } catch (error) {
      console.warn('테마 저장 실패:', error);
    }
  }, [calculateActualTheme, applyTheme]);

  // 테마 토글 함수 - 메모이제이션
  const toggleTheme = useCallback(() => {
    if (themeState.theme === 'system') {
      // 시스템 모드에서는 현재 시스템 테마의 반대로 설정
      const systemTheme = getSystemTheme();
      setTheme(systemTheme === 'light' ? 'dark' : 'light');
    } else {
      // 라이트/다크 모드에서는 토글
      setTheme(themeState.theme === 'light' ? 'dark' : 'light');
    }
  }, [themeState.theme, getSystemTheme, setTheme]);

  // 컨텍스트 값 메모이제이션
  const contextValue = useMemo(() => ({
    theme: themeState.theme,
    actualTheme: themeState.actualTheme,
    setTheme,
    toggleTheme,
    isLoading: themeState.isLoading
  }), [themeState.theme, themeState.actualTheme, setTheme, toggleTheme, themeState.isLoading]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

// 테마 상태만 필요한 경우를 위한 최적화된 훅
export function useThemeValue() {
  const { theme, actualTheme } = useTheme();
  return useMemo(() => ({ theme, actualTheme }), [theme, actualTheme]);
}

// 테마 액션만 필요한 경우를 위한 최적화된 훅
export function useThemeActions() {
  const { setTheme, toggleTheme } = useTheme();
  return useMemo(() => ({ setTheme, toggleTheme }), [setTheme, toggleTheme]);
}