import { useCallback, useRef, useEffect, useState } from 'react';

/**
 * 디바운스 훅 - 빈번한 함수 호출을 제한
 */
export function useDebounce<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<NodeJS.Timeout>();
  const callbackRef = useRef(callback);

  // 콜백 업데이트
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback((...args: Parameters<T>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      callbackRef.current(...args);
    }, delay);
  }, [delay]);
}

/**
 * 스로틀 훅 - 일정 시간 간격으로 함수 호출 제한
 */
export function useThrottle<T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<NodeJS.Timeout>();
  const lastExecRef = useRef<number>(0);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback((...args: Parameters<T>) => {
    const now = Date.now();
    
    if (now - lastExecRef.current > delay) {
      callbackRef.current(...args);
      lastExecRef.current = now;
    } else {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      
      timeoutRef.current = setTimeout(() => {
        callbackRef.current(...args);
        lastExecRef.current = Date.now();
      }, delay - (now - lastExecRef.current));
    }
  }, [delay]);
}

/**
 * RAF 기반 스로틀 - 애니메이션 프레임에 맞춘 실행
 */
export function useRAFThrottle<T extends (...args: any[]) => any>(
  callback: T
): (...args: Parameters<T>) => void {
  const rafRef = useRef<number>();
  const callbackRef = useRef(callback);
  const argsRef = useRef<Parameters<T>>();

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback((...args: Parameters<T>) => {
    argsRef.current = args;
    
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    
    rafRef.current = requestAnimationFrame(() => {
      if (argsRef.current) {
        callbackRef.current(...argsRef.current);
      }
    });
  }, []);
}

/**
 * 배치 업데이트 훅 - 여러 상태 변경을 배치로 처리
 */
export function useBatchUpdate() {
  const batchRef = useRef<(() => void)[]>([]);
  const timeoutRef = useRef<NodeJS.Timeout>();

  const addToBatch = useCallback((update: () => void) => {
    batchRef.current.push(update);
    
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    timeoutRef.current = setTimeout(() => {
      const updates = batchRef.current.splice(0);
      
      // RAF를 사용하여 DOM 업데이트 최적화
      requestAnimationFrame(() => {
        updates.forEach(update => update());
      });
    }, 0);
  }, []);

  const flushBatch = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    
    const updates = batchRef.current.splice(0);
    updates.forEach(update => update());
  }, []);

  return { addToBatch, flushBatch };
}

/**
 * CSS 변수 업데이트 최적화 훅
 */
export function useOptimizedCSSUpdate() {
  const pendingUpdatesRef = useRef<Map<string, string>>(new Map());
  const rafRef = useRef<number>();

  const updateCSSVariable = useCallback((property: string, value: string) => {
    pendingUpdatesRef.current.set(property, value);
    
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }
    
    rafRef.current = requestAnimationFrame(() => {
      const root = document.documentElement;
      const updates = pendingUpdatesRef.current;
      
      // 배치로 CSS 변수 업데이트
      updates.forEach((val, prop) => {
        if (val === '') {
          root.style.removeProperty(prop);
        } else {
          root.style.setProperty(prop, val);
        }
      });
      
      updates.clear();
    });
  }, []);

  const removeCSSVariable = useCallback((property: string) => {
    updateCSSVariable(property, '');
  }, [updateCSSVariable]);

  return { updateCSSVariable, removeCSSVariable };
}

/**
 * 메모리 효율적인 이벤트 리스너 훅
 */
export function useOptimizedEventListener<K extends keyof WindowEventMap>(
  eventName: K,
  handler: (event: WindowEventMap[K]) => void,
  options?: AddEventListenerOptions & { throttle?: number; debounce?: number }
) {
  const handlerRef = useRef(handler);
  const { throttle, debounce, ...listenerOptions } = options || {};

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    let optimizedHandler = handlerRef.current;

    // 스로틀 적용
    if (throttle) {
      const throttledHandler = useThrottle(handlerRef.current, throttle);
      optimizedHandler = throttledHandler;
    }

    // 디바운스 적용
    if (debounce) {
      const debouncedHandler = useDebounce(handlerRef.current, debounce);
      optimizedHandler = debouncedHandler;
    }

    const eventHandler = (event: WindowEventMap[K]) => {
      optimizedHandler(event);
    };

    window.addEventListener(eventName, eventHandler, listenerOptions);

    return () => {
      window.removeEventListener(eventName, eventHandler, listenerOptions);
    };
  }, [eventName, throttle, debounce, listenerOptions]);
}

/**
 * 선택적 렌더링을 위한 훅
 */
export function useSelectiveRender<T>(
  data: T,
  selector: (data: T) => any,
  deps?: React.DependencyList
) {
  const selectedValueRef = useRef(selector(data));
  const selectedValue = selectedValueRef.current;

  useEffect(() => {
    const newValue = selector(data);
    if (!Object.is(selectedValue, newValue)) {
      selectedValueRef.current = newValue;
    }
  }, [data, selector, ...(deps || [])]);

  return selectedValue;
}

/**
 * 지연 로딩을 위한 인터섹션 옵저버 훅
 */
export function useLazyLoad(threshold = 0.1) {
  const elementRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [threshold]);

  return { elementRef, isVisible };
}

/**
 * 성능 모니터링 훅
 */
export function usePerformanceMonitor(componentName: string) {
  const renderCountRef = useRef(0);
  const startTimeRef = useRef<number>();

  useEffect(() => {
    renderCountRef.current++;
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`${componentName} rendered ${renderCountRef.current} times`);
    }
  });

  const startTiming = useCallback((operationName: string) => {
    startTimeRef.current = performance.now();
    
    if (process.env.NODE_ENV === 'development') {
      console.time(`${componentName} - ${operationName}`);
    }
  }, [componentName]);

  const endTiming = useCallback((operationName: string) => {
    if (startTimeRef.current && process.env.NODE_ENV === 'development') {
      const duration = performance.now() - startTimeRef.current;
      console.timeEnd(`${componentName} - ${operationName}`);
      console.log(`${componentName} - ${operationName} took ${duration.toFixed(2)}ms`);
    }
  }, [componentName]);

  return { startTiming, endTiming, renderCount: renderCountRef.current };
}