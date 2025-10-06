import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Language = 'ko' | 'en' | 'ja' | 'zh';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
  formatDate: (date: Date) => string;
  formatNumber: (num: number) => string;
  formatCurrency: (amount: number) => string;
}

const translations = {
  ko: {
    // 네비게이션
    'nav.dashboard': '대시보드',
    'nav.analytics': '통계 분석',
    'nav.workflow': '워크플로우',
    'nav.xai': '설명가능 AI',
    'nav.mlops': 'MLOps',
    'nav.mrm': 'MRM',
    'nav.governance': '데이터 거버넌스',
    'nav.audit': '감사 추적',
    'nav.demo': '데모',
    'nav.results': '결과 분석',
    'nav.settings': '시스템 설정',

    // 대시보드
    'dashboard.title': 'AI 손해보험 자동화 대시보드',
    'dashboard.subtitle': '실시간 사고 및 청구 처리 모니터링',
    'dashboard.approval_rate': '자동 승인률',
    'dashboard.processing_time': '평균 처리시간',
    'dashboard.cost_savings': '비용 절감',
    'dashboard.api_usage': 'API 활용률',
    'dashboard.wow_increase': '{percent}% WoW 증가',
    'dashboard.reduction': '{percent}% 단축',
    'dashboard.monthly_savings': '월간 비용 절감',
    'dashboard.nps_score': '고객 만족도 NPS {score}점',

    // 통계
    'stats.total_claims': '전체 청구',
    'stats.approved_claims': '승인된 청구',
    'stats.rejected_claims': '거부된 청구',
    'stats.fraud_detected': '사기 탐지',
    'stats.accuracy': '정확도',
    'stats.uptime': '가동률',
    'stats.response_time': '응답시간',

    // 상태
    'status.approved': '승인',
    'status.rejected': '거부',
    'status.pending': '검토중',
    'status.processing': '처리중',
    'status.completed': '완료',
    'status.urgent': '긴급',
    'status.normal': '보통',
    'status.low': '낮음',

    // 액션
    'action.view_details': '상세보기',
    'action.refresh': '새로고침',
    'action.export': '내보내기',
    'action.download': '다운로드',
    'action.save': '저장',
    'action.cancel': '취소',
    'action.close': '닫기',
    'action.edit': '편집',
    'action.delete': '삭제',

    // 메시지
    'message.data_refreshed': '데이터가 새로고침되었습니다',
    'message.connection_restored': '네트워크 연결이 복구되었습니다',
    'message.connection_lost': '네트워크 연결이 끊어졌습니다',
    'message.loading': '로딩 중...',
    'message.no_data': '데이터가 없습니다',
    'message.error_occurred': '오류가 발생했습니다',

    // 접근성
    'a11y.skip_to_main': '메인 콘텐츠로 건너뛰기',
    'a11y.skip_to_sidebar': '사이드바로 건너뛰기',
    'a11y.high_contrast': '고대비 모드',
    'a11y.large_text': '큰 텍스트',
    'a11y.reduced_motion': '모션 감소',
    'a11y.keyboard_navigation': '키보드 탐색',

    // 시간
    'time.minutes_ago': '{count}분 전',
    'time.hours_ago': '{count}시간 전',
    'time.days_ago': '{count}일 전',
    'time.last_updated': '마지막 업데이트',
    'time.real_time': '실시간'
  },
  
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.analytics': 'Analytics',
    'nav.workflow': 'Workflow',
    'nav.xai': 'Explainable AI',
    'nav.mlops': 'MLOps',
    'nav.mrm': 'MRM',
    'nav.governance': 'Data Governance',
    'nav.audit': 'Audit Trail',
    'nav.demo': 'Demo',
    'nav.results': 'Results',
    'nav.settings': 'Settings',

    // Dashboard
    'dashboard.title': 'AI Insurance Automation Dashboard',
    'dashboard.subtitle': 'Real-time Accident and Claims Processing Monitoring',
    'dashboard.approval_rate': 'Auto Approval Rate',
    'dashboard.processing_time': 'Avg Processing Time',
    'dashboard.cost_savings': 'Cost Savings',
    'dashboard.api_usage': 'API Usage',
    'dashboard.wow_increase': '{percent}% WoW Increase',
    'dashboard.reduction': '{percent}% Reduction',
    'dashboard.monthly_savings': 'Monthly Cost Savings',
    'dashboard.nps_score': 'Customer Satisfaction NPS {score}',

    // Statistics
    'stats.total_claims': 'Total Claims',
    'stats.approved_claims': 'Approved Claims',
    'stats.rejected_claims': 'Rejected Claims',
    'stats.fraud_detected': 'Fraud Detected',
    'stats.accuracy': 'Accuracy',
    'stats.uptime': 'Uptime',
    'stats.response_time': 'Response Time',

    // Status
    'status.approved': 'Approved',
    'status.rejected': 'Rejected',
    'status.pending': 'Pending',
    'status.processing': 'Processing',
    'status.completed': 'Completed',
    'status.urgent': 'Urgent',
    'status.normal': 'Normal',
    'status.low': 'Low',

    // Actions
    'action.view_details': 'View Details',
    'action.refresh': 'Refresh',
    'action.export': 'Export',
    'action.download': 'Download',
    'action.save': 'Save',
    'action.cancel': 'Cancel',
    'action.close': 'Close',
    'action.edit': 'Edit',
    'action.delete': 'Delete',

    // Messages
    'message.data_refreshed': 'Data has been refreshed',
    'message.connection_restored': 'Network connection restored',
    'message.connection_lost': 'Network connection lost',
    'message.loading': 'Loading...',
    'message.no_data': 'No data available',
    'message.error_occurred': 'An error occurred',

    // Accessibility
    'a11y.skip_to_main': 'Skip to main content',
    'a11y.skip_to_sidebar': 'Skip to sidebar',
    'a11y.high_contrast': 'High Contrast',
    'a11y.large_text': 'Large Text',
    'a11y.reduced_motion': 'Reduced Motion',
    'a11y.keyboard_navigation': 'Keyboard Navigation',

    // Time
    'time.minutes_ago': '{count} minutes ago',
    'time.hours_ago': '{count} hours ago',
    'time.days_ago': '{count} days ago',
    'time.last_updated': 'Last Updated',
    'time.real_time': 'Real Time'
  },

  ja: {
    // Navigation
    'nav.dashboard': 'ダッシュボード',
    'nav.analytics': '分析',
    'nav.workflow': 'ワークフロー',
    'nav.xai': '説明可能AI',
    'nav.mlops': 'MLOps',
    'nav.mrm': 'MRM',
    'nav.governance': 'データガバナンス',
    'nav.audit': '監査証跡',
    'nav.demo': 'デモ',
    'nav.results': '結果',
    'nav.settings': '設定',

    // Dashboard
    'dashboard.title': 'AI保険自動化ダッシュボード',
    'dashboard.subtitle': 'リアルタイム事故・請求処理監視',
    'dashboard.approval_rate': '自動承認率',
    'dashboard.processing_time': '平均処理時間',
    'dashboard.cost_savings': 'コスト削減',
    'dashboard.api_usage': 'API使用率',
    'dashboard.wow_increase': 'WoW {percent}% 増加',
    'dashboard.reduction': '{percent}% 短縮',
    'dashboard.monthly_savings': '月間コスト削減',
    'dashboard.nps_score': '顧客満足度NPS {score}',

    // Add more Japanese translations as needed...
    'action.refresh': '更新',
    'message.data_refreshed': 'データが更新されました',
    'time.real_time': 'リアルタイム'
  },

  zh: {
    // Navigation  
    'nav.dashboard': '仪表板',
    'nav.analytics': '分析',
    'nav.workflow': '工作流程',
    'nav.xai': '可解释AI',
    'nav.mlops': 'MLOps',
    'nav.mrm': 'MRM',
    'nav.governance': '数据治理',
    'nav.audit': '审计追踪',
    'nav.demo': '演示',
    'nav.results': '结果',
    'nav.settings': '设置',

    // Dashboard
    'dashboard.title': 'AI保险自动化仪表板',
    'dashboard.subtitle': '实时事故和理赔处理监控',
    'dashboard.approval_rate': '自动批准率',
    'dashboard.processing_time': '平均处理时间',
    'dashboard.cost_savings': '成本节约',
    'dashboard.api_usage': 'API使用率',
    'dashboard.wow_increase': '环比增长 {percent}%',
    'dashboard.reduction': '缩短 {percent}%',
    'dashboard.monthly_savings': '月度成本节约',
    'dashboard.nps_score': '客户满意度NPS {score}',

    // Add more Chinese translations as needed...
    'action.refresh': '刷新',
    'message.data_refreshed': '数据已刷新',
    'time.real_time': '实时'
  }
};

const TranslationContext = createContext<TranslationContextType>({
  language: 'ko',
  setLanguage: () => {},
  t: (key: string) => key,
  formatDate: (date: Date) => date.toLocaleDateString(),
  formatNumber: (num: number) => num.toString(),
  formatCurrency: (amount: number) => `₩${amount.toLocaleString()}`
});

export const useTranslation = () => useContext(TranslationContext);

interface InternationalizationProviderProps {
  children: ReactNode;
}

export function InternationalizationProvider({ children }: InternationalizationProviderProps) {
  const [language, setLanguage] = useState<Language>(() => {
    // 저장된 언어 설정 로드
    const saved = localStorage.getItem('app-language') as Language;
    if (saved && ['ko', 'en', 'ja', 'zh'].includes(saved)) {
      return saved;
    }

    // 브라우저 언어 감지
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('ko')) return 'ko';
    if (browserLang.startsWith('ja')) return 'ja';
    if (browserLang.startsWith('zh')) return 'zh';
    return 'en'; // 기본값
  });

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('app-language', lang);
    
    // 문서 언어 속성 업데이트
    document.documentElement.lang = lang;
    
    // 방향성 업데이트 (RTL 언어의 경우)
    document.documentElement.dir = 'ltr'; // 현재 지원 언어는 모두 LTR
  };

  const t = (key: string, params?: Record<string, string | number>): string => {
    const langTranslations = translations[language] || translations.ko;
    let translation = langTranslations[key as keyof typeof langTranslations] || key;

    // 매개변수 치환
    if (params) {
      Object.entries(params).forEach(([paramKey, value]) => {
        translation = translation.replace(`{${paramKey}}`, String(value));
      });
    }

    return translation;
  };

  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    };

    switch (language) {
      case 'ko':
        return date.toLocaleDateString('ko-KR', options);
      case 'ja':
        return date.toLocaleDateString('ja-JP', options);
      case 'zh':
        return date.toLocaleDateString('zh-CN', options);
      default:
        return date.toLocaleDateString('en-US', options);
    }
  };

  const formatNumber = (num: number): string => {
    switch (language) {
      case 'ko':
        return num.toLocaleString('ko-KR');
      case 'ja':
        return num.toLocaleString('ja-JP');
      case 'zh':
        return num.toLocaleString('zh-CN');
      default:
        return num.toLocaleString('en-US');
    }
  };

  const formatCurrency = (amount: number): string => {
    switch (language) {
      case 'ko':
        return `₩${amount.toLocaleString('ko-KR')}`;
      case 'ja':
        return `¥${amount.toLocaleString('ja-JP')}`;
      case 'zh':
        return `¥${amount.toLocaleString('zh-CN')}`;
      default:
        return `$${amount.toLocaleString('en-US')}`;
    }
  };

  // 언어 변경 시 HTML lang 속성 업데이트
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const contextValue = {
    language,
    setLanguage: handleLanguageChange,
    t,
    formatDate,
    formatNumber,
    formatCurrency
  };

  return (
    <TranslationContext.Provider value={contextValue}>
      {children}
    </TranslationContext.Provider>
  );
}