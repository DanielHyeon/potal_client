/**
 * 🚀 메모이제이션 최적화 가이드 및 개선된 컴포넌트들
 * 
 * 이 파일은 현재 프로젝트에서 메모이제이션이 필요한 컴포넌트들과
 * 최적화 방법을 보여주는 예시입니다.
 */

import { memo, useCallback, useMemo, useState } from 'react';

// ❌ 현재 문제: 많은 컴포넌트들이 memo로 감싸져 있지 않음
// ✅ 해결책: 자주 사용되는 컴포넌트들을 memo로 최적화

// 1. Header 컴포넌트 최적화 예시
const OptimizedHeader = memo(function OptimizedHeader({ 
  title, 
  userRole, 
  onRoleChange 
}: {
  title: string;
  userRole: string;
  onRoleChange: (role: string) => void;
}) {
  // 역할별 제목을 메모이제이션
  const roleTitle = useMemo(() => {
    const titles = {
      'user': '개인 업무 효율성 및 케이스 처리 현황',
      'manager': '팀 성과 관리 및 비즈니스 인사이트',
      'sysadmin': '시스템 운영 및 성능 모니터링',
      'developer': 'AI 모델 개발 및 기술 메트릭'
    };
    return titles[userRole as keyof typeof titles] || titles.user;
  }, [userRole]);

  return (
    <header className="mb-6 sm:mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-foreground-muted">
            {roleTitle}
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-foreground">
            역할 전환:
          </label>
          <select
            value={userRole}
            onChange={(e) => onRoleChange(e.target.value)}
            className="px-3 py-1 text-sm border border-border rounded-md bg-input hover:border-ring/50 focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
          >
            <option value="user">일반 사용자</option>
            <option value="manager">관리자</option>
            <option value="sysadmin">시스템 관리자</option>
            <option value="developer">개발자</option>
          </select>
        </div>
      </div>
    </header>
  );
});

// 2. Sidebar 컴포넌트 최적화 예시
const OptimizedSidebar = memo(function OptimizedSidebar({ 
  currentPage, 
  onPageChange 
}: {
  currentPage: string;
  onPageChange: (page: string) => void;
}) {
  // 메뉴 항목들을 메모이제이션 (정적 데이터)
  const menuItems = useMemo(() => [
    { id: 'dashboard', label: '대시보드', icon: '📊' },
    { id: 'intake', label: '케이스 접수', icon: '📝' },
    { id: 'analytics', label: '통합 분석', icon: '📈' },
    { id: 'workflow', label: '워크플로우', icon: '🔄' },
    { id: 'performance', label: '성능 모니터', icon: '⚡' },
    { id: 'aimodel', label: 'AI 모델', icon: '🤖' },
    { id: 'settings', label: '설정', icon: '⚙️' }
  ], []);

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border">
      <nav className="p-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`w-full text-left p-3 rounded-lg transition-colors ${
              currentPage === item.id 
                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
            }`}
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
});

// 3. 복잡한 계산이 있는 컴포넌트 최적화 예시
const OptimizedStatGrid = memo(function OptimizedStatGrid({ 
  userRole, 
  lastUpdated 
}: {
  userRole: string;
  lastUpdated: Date;
}) {
  // 역할별 통계 데이터를 메모이제이션 (복잡한 계산)
  const statsData = useMemo(() => {
    const baseStats = {
      user: [
        { title: "나의 처리 건수", value: "47건", change: "+6건", trend: "up" as const },
        { title: "평균 처리시간", value: "11.2분", change: "-12%", trend: "down" as const },
        { title: "정확도", value: "94.8%", change: "+2.1%", trend: "up" as const },
        { title: "대기 중 케이스", value: "12건", change: "-3건", trend: "down" as const }
      ],
      manager: [
        { title: "팀 자동 승인률", value: "72.4%", change: "+3.1%", trend: "up" as const },
        { title: "비용 절감", value: "₩84,500,000", change: "+12.5%", trend: "up" as const },
        { title: "고객 만족도", value: "8.4점", change: "+0.3점", trend: "up" as const },
        { title: "팀 생산성", value: "156%", change: "+23%", trend: "up" as const }
      ],
      sysadmin: [
        { title: "시스템 가동률", value: "99.9%", change: "+0.1%", trend: "up" as const },
        { title: "평균 응답시간", value: "1.2초", change: "-0.3초", trend: "down" as const },
        { title: "동시 접속자", value: "156명", change: "+12명", trend: "up" as const },
        { title: "디스크 사용률", value: "67%", change: "+3%", trend: "up" as const }
      ],
      developer: [
        { title: "모델 정확도", value: "94.6%", change: "+1.2%", trend: "up" as const },
        { title: "추론 지연시간", value: "245ms", change: "-15ms", trend: "down" as const },
        { title: "데이터 품질", value: "97.8%", change: "+0.5%", trend: "up" as const },
        { title: "모델 버전", value: "v3.2.1", change: "새 버전", trend: "up" as const }
      ]
    };

    return baseStats[userRole as keyof typeof baseStats] || baseStats.user;
  }, [userRole]);

  // 색상 배열을 메모이제이션
  const colors = useMemo(() => ['blue', 'green', 'purple', 'orange'] as const, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {statsData.map((stat, index) => (
        <OptimizedStatCard
          key={`${userRole}-${stat.title}`} // 역할과 제목으로 고유 키 생성
          title={stat.title}
          value={stat.value}
          subtitle={`${stat.change} 변화`}
          change={stat.change}
          trend={stat.trend}
          color={colors[index]}
          lastUpdated={lastUpdated}
        />
      ))}
    </div>
  );
});

// 4. StatCard 컴포넌트 추가 최적화
const OptimizedStatCard = memo(function OptimizedStatCard({ 
  title, 
  value, 
  subtitle, 
  color, 
  change, 
  trend, 
  lastUpdated 
}: {
  title: string;
  value: string;
  subtitle: string;
  color: 'blue' | 'green' | 'purple' | 'orange';
  change?: string;
  trend?: 'up' | 'down';
  lastUpdated?: Date;
}) {
  // 색상 설정을 메모이제이션
  const colorConfig = useMemo(() => {
    const configs = {
      blue: { bg: 'bg-blue-50 dark:bg-blue-950/20', border: 'border-blue-200', text: 'text-blue-600' },
      green: { bg: 'bg-green-50 dark:bg-green-950/20', border: 'border-green-200', text: 'text-green-600' },
      purple: { bg: 'bg-purple-50 dark:bg-purple-950/20', border: 'border-purple-200', text: 'text-purple-600' },
      orange: { bg: 'bg-orange-50 dark:bg-orange-950/20', border: 'border-orange-200', text: 'text-orange-600' }
    };
    return configs[color];
  }, [color]);

  // 시간 포맷팅을 메모이제이션
  const formattedTime = useMemo(() => {
    if (!lastUpdated) return '';
    const now = new Date();
    const diff = Math.floor((now.getTime() - lastUpdated.getTime()) / 1000);
    
    if (diff < 60) return `${diff}초 전`;
    if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
    return `${Math.floor(diff / 3600)}시간 전`;
  }, [lastUpdated]);

  return (
    <div className={`p-4 rounded-lg border ${colorConfig.bg} ${colorConfig.border} transition-all duration-200 hover:shadow-soft`}>
      <div className="flex items-center justify-between mb-2">
        <h3 className={`text-sm font-medium ${colorConfig.text}`}>{title}</h3>
        {trend && (
          <span className={`text-xs px-1.5 py-0.5 rounded-full ${
            trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {change}
          </span>
        )}
      </div>
      
      <div className="mb-1">
        <div className="text-2xl font-bold text-foreground">{value}</div>
        <div className="text-xs text-foreground-muted">{subtitle}</div>
      </div>
      
      {formattedTime && (
        <div className="text-xs text-foreground-muted">{formattedTime}</div>
      )}
    </div>
  );
});

// 5. 메인 앱 컴포넌트 최적화 예시
export function OptimizedApp() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [userRole, setUserRole] = useState('user');

  // 페이지 변경 핸들러를 메모이제이션
  const handlePageChange = useCallback((page: string) => {
    if (page !== currentPage) {
      setCurrentPage(page);
    }
  }, [currentPage]);

  // 역할 변경 핸들러를 메모이제이션
  const handleRoleChange = useCallback((newRole: string) => {
    if (newRole !== userRole) {
      setUserRole(newRole);
      try {
        localStorage.setItem('userRole', newRole);
      } catch (error) {
        console.warn('localStorage 저장 실패:', error);
      }
    }
  }, [userRole]);

  // 대시보드 콘텐츠를 메모이제이션
  const dashboardContent = useMemo(() => (
    <div className="space-y-8">
      <OptimizedStatGrid userRole={userRole} lastUpdated={lastUpdated} />
      {/* 추가 콘텐츠들 */}
    </div>
  ), [userRole, lastUpdated]);

  return (
    <div className="min-h-screen bg-background flex">
      <OptimizedSidebar 
        currentPage={currentPage} 
        onPageChange={handlePageChange} 
      />
      
      <div className="flex-1 flex flex-col">
        <OptimizedHeader 
          title="AI 손해보험 자동화 대시보드"
          userRole={userRole}
          onRoleChange={handleRoleChange}
        />
        
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {currentPage === 'dashboard' ? dashboardContent : <div>다른 페이지 콘텐츠</div>}
        </main>
      </div>
    </div>
  );
}

/**
 * 📋 메모이제이션 최적화 체크리스트
 * 
 * ✅ React.memo() 적용 필요한 컴포넌트들:
 * - Header 컴포넌트
 * - Sidebar 컴포넌트  
 * - PipelineStatus 컴포넌트
 * - ReviewChart 컴포넌트
 * - CasesList 컴포넌트
 * - SystemMetrics 컴포넌트
 * - Comments, Guides 컴포넌트
 * - 모든 페이지 컴포넌트들
 * 
 * ✅ useCallback 적용 필요한 함수들:
 * - setCurrentPage 함수
 * - 모든 이벤트 핸들러 함수들
 * - API 호출 함수들
 * 
 * ✅ useMemo 적용 필요한 계산들:
 * - 복잡한 데이터 변환
 * - 정적 객체/배열 생성
 * - 조건부 렌더링 로직
 * - 스타일 객체 생성
 */

export {
  OptimizedHeader,
  OptimizedSidebar,
  OptimizedStatGrid,
  OptimizedStatCard
};