import { useState, useEffect, useCallback, useMemo, memo } from 'react';
import { ThemeProvider } from './components/ThemeProvider';
import { WebSocketProvider } from './components/WebSocketProvider';
import { AccessibilityProvider } from './components/OptimizedAccessibilityProvider';
import { InternationalizationProvider } from './components/InternationalizationProvider';
import { OfflineProvider } from './components/OfflineProvider';
import { Toaster } from './components/ui/sonner';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { StatCard } from './components/StatCard';
import { PipelineStatus } from './components/PipelineStatus';
import { ReviewChart } from './components/ReviewChart';
import { CasesList } from './components/CasesList';
import { SystemMetrics } from './components/SystemMetrics';
import { Comments } from './components/Comments';
import { Guides } from './components/Guides';
import { RealTimeMetrics } from './components/RealTimeMetrics';
import { AdvancedAnalytics } from './components/AdvancedAnalytics';
import { PerformanceMonitor } from './components/PerformanceMonitor';
import { ComprehensiveAnalyticsPage } from './components/ComprehensiveAnalyticsPage';
import { CaseIntakePage } from './components/CaseIntakePage';
import { PredictiveAnalytics } from './components/PredictiveAnalytics';
import { BusinessImpactMetrics } from './components/BusinessImpactMetrics';
import { NotificationCenter } from './components/NotificationCenter';
import { RegionalMap } from './components/RegionalMap';
import { AIInsightPanel } from './components/AIInsightPanel';
import { PersonalProductivity } from './components/PersonalProductivity';
import { TeamPerformance } from './components/TeamPerformance';
import { SystemStatusMonitor } from './components/SystemStatusMonitor';
import { DeveloperMetrics } from './components/DeveloperMetrics';
import { EnhancedWorkflowPage } from './components/EnhancedWorkflowPage';
import { RFCPage } from './components/RFCPage';
import { AuditPage } from './components/AuditPage';
import { AIModelPage } from './components/AIModelPage';
import { SettingsPage } from './components/SettingsPage';
import { DataGovernancePage } from './components/DataGovernancePage';
import { XAIPage } from './components/XAIPage';
import { MRMPage } from './components/MRMPage';
import { MLOpsPage } from './components/MLOpsPage';
import { DemoPage } from './components/DemoPage';
import { ResultsPage } from './components/ResultsPage';

// 캐시 정리
if (typeof window !== 'undefined') {
  const cleanup = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        registrations.forEach(reg => reg.unregister().catch(() => {}));
      }
      if ('caches' in window) {
        const names = await caches.keys();
        names.forEach(name => caches.delete(name).catch(() => {}));
      }
    } catch {
      // 무시
    }
  };
  cleanup();
}

// 역할별 대시보드 컴포넌트들을 메모이제이션
const UserDashboard = memo(function UserDashboard({ lastUpdated }: { lastUpdated: Date }) {
  return (
    <div className="space-y-8">
      {/* 개인 업무 지표 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard 
          title="나의 처리 건수"
          value="47건"
          subtitle="이번 주 처리"
          change="+6건"
          trend="up"
          color="blue"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="평균 처리시간"
          value="11.2분"
          subtitle="목표 대비 12% 개선"
          change="-12%"
          trend="down"
          color="green"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="정확도"
          value="94.8%"
          subtitle="개인 예측 정확도"
          change="+2.1%"
          trend="up"
          color="purple"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="대기 중 케이스"
          value="12건"
          subtitle="검토 필요"
          change="-3건"
          trend="down"
          color="orange"
          lastUpdated={lastUpdated}
        />
      </div>

      {/* 개인 업무 중심 콘텐츠 - 케이스 처리 우선 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
        <div className="xl:col-span-8 space-y-6">
          <CasesList />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PersonalProductivity />
            <ReviewChart />
          </div>
        </div>
        <div className="xl:col-span-4 space-y-6">
          <Guides />
          <Comments />
          <PipelineStatus />
        </div>
      </div>
    </div>
  );
});

const ManagerDashboard = memo(function ManagerDashboard({ lastUpdated }: { lastUpdated: Date }) {
  return (
    <div className="space-y-8">
      {/* 비즈니스 핵심 지표 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard 
          title="팀 자동 승인률"
          value="72.4%"
          subtitle="3.1% WoW 증가"
          change="+3.1%"
          trend="up"
          color="green"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="비용 절감"
          value="₩84,500,000"
          subtitle="월간 비용 절감"
          change="+12.5%"
          trend="up"
          color="yellow"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="고객 만족도"
          value="8.4점"
          subtitle="NPS 점수"
          change="+0.3점"
          trend="up"
          color="purple"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="팀 생산성"
          value="156%"
          subtitle="목표 대비 달성율"
          change="+23%"
          trend="up"
          color="blue"
          lastUpdated={lastUpdated}
        />
      </div>

      {/* 관리자 전용 콘텐츠 - 비즈니스 인사이트 우선 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <PredictiveAnalytics />
        <BusinessImpactMetrics />
        <NotificationCenter />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RegionalMap />
        <TeamPerformance />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ReviewChart />
        <PipelineStatus />
      </div>
    </div>
  );
});

const SysAdminDashboard = memo(function SysAdminDashboard({ lastUpdated }: { lastUpdated: Date }) {
  return (
    <div className="space-y-8">
      {/* 시스템 운영 지표 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard 
          title="시스템 가동률"
          value="99.9%"
          subtitle="월간 평균"
          change="+0.1%"
          trend="up"
          color="green"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="평균 응답시간"
          value="1.2초"
          subtitle="API 응답시간"
          change="-0.3초"
          trend="down"
          color="blue"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="동시 접속자"
          value="156명"
          subtitle="현재 활성 사용자"
          change="+12명"
          trend="up"
          color="purple"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="디스크 사용률"
          value="67%"
          subtitle="스토리지 사용량"
          change="+3%"
          trend="up"
          color="orange"
          lastUpdated={lastUpdated}
        />
      </div>

      {/* 시스템 관리 전용 콘텐츠 - 시스템 모니터링 우선 */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <SystemMetrics />
        </div>
        <NotificationCenter />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RealTimeMetrics />
        <SystemStatusMonitor />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PipelineStatus />
        <ReviewChart />
      </div>
    </div>
  );
});

const DeveloperDashboard = memo(function DeveloperDashboard({ lastUpdated }: { lastUpdated: Date }) {
  return (
    <div className="space-y-8">
      {/* AI/ML 개발 지표 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <StatCard 
          title="모델 정확도"
          value="94.6%"
          subtitle="프로덕션 모델"
          change="+1.2%"
          trend="up"
          color="green"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="추론 지연시간"
          value="245ms"
          subtitle="평균 추론 시간"
          change="-15ms"
          trend="down"
          color="blue"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="데이터 품질"
          value="97.8%"
          subtitle="학습 데이터 품질"
          change="+0.5%"
          trend="up"
          color="purple"
          lastUpdated={lastUpdated}
        />
        <StatCard 
          title="모델 버전"
          value="v3.2.1"
          subtitle="최신 배포 버전"
          change="새 버전"
          trend="up"
          color="orange"
          lastUpdated={lastUpdated}
        />
      </div>

      {/* 개발자 전용 콘텐츠 - AI/ML 개발 우선 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <AIInsightPanel />
        <PredictiveAnalytics />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <SystemMetrics />
        </div>
        <DeveloperMetrics />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RealTimeMetrics />
        <BusinessImpactMetrics />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CasesList />
        <ReviewChart />
      </div>
    </div>
  );
});

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [userRole, setUserRole] = useState('user');

  // 실시간 데이터 업데이트 - 메모이제이션된 콜백
  const updateLastUpdated = useCallback(() => {
    setLastUpdated(new Date());
  }, []);

  useEffect(() => {
    const interval = setInterval(updateLastUpdated, 30000);
    return () => clearInterval(interval);
  }, [updateLastUpdated]);

  // 사용자 역할 초기화
  useEffect(() => {
    try {
      const savedRole = localStorage.getItem('userRole') || 'user';
      setUserRole(savedRole);
    } catch (error) {
      console.warn('localStorage 접근 실패:', error);
    }
  }, []);

  // 페이지 변경 핸들러 - 메모이제이션
  const handlePageChange = useCallback((page: string) => {
    if (page !== currentPage) {
      setCurrentPage(page);
    }
  }, [currentPage]);

  // 역할 변경 핸들러 - 최적화된 버전
  const handleRoleChange = useCallback((newRole: string) => {
    if (newRole === userRole) return;
    
    setUserRole(newRole);
    try {
      localStorage.setItem('userRole', newRole);
    } catch (error) {
      console.warn('localStorage 저장 실패:', error);
    }
  }, [userRole]);

  // 대시보드 렌더링 - 단순화
  const renderDashboard = useMemo(() => {
    switch (userRole) {
      case 'user':
        return <UserDashboard lastUpdated={lastUpdated} />;
      case 'manager':
        return <ManagerDashboard lastUpdated={lastUpdated} />;
      case 'sysadmin':
        return <SysAdminDashboard lastUpdated={lastUpdated} />;
      case 'developer':
        return <DeveloperDashboard lastUpdated={lastUpdated} />;
      default:
        return <UserDashboard lastUpdated={lastUpdated} />;
    }
  }, [userRole, lastUpdated]);

  // 역할별 설명 텍스트를 메모이제이션
  const roleDescription = useMemo(() => {
    const descriptions = {
      'user': '개인 업무 효율성 및 케이스 처리 현황',
      'manager': '팀 성과 관리 및 비즈니스 인사이트',
      'sysadmin': '시스템 운영 및 성능 모니터링',
      'developer': 'AI 모델 개발 및 기술 메트릭'
    };
    return descriptions[userRole as keyof typeof descriptions] || descriptions.user;
  }, [userRole]);

  // 대시보드 헤더를 메모이제이션
  const dashboardHeader = useMemo(() => (
    <div className="mb-6 sm:mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-2">
            AI 손해보험 자동화 대시보드
          </h1>
          <p className="text-sm sm:text-base text-foreground-muted">
            {roleDescription}
          </p>
        </div>
        
        {/* 역할 선택 */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-foreground">
            역할 전환:
          </label>
          <select
            value={userRole}
            onChange={(e) => handleRoleChange(e.target.value)}
            className="px-3 py-1 text-sm border border-border rounded-md bg-input hover:border-ring/50 focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
          >
            <option value="user">일반 사용자</option>
            <option value="manager">관리자</option>
            <option value="sysadmin">시스템 관리자</option>
            <option value="developer">개발자</option>
          </select>
        </div>
      </div>
    </div>
  ), [userRole, roleDescription, handleRoleChange]);

  // 메인 콘텐츠 렌더링을 메모이제이션
  const renderMainContent = useMemo(() => {
    switch (currentPage) {
      case 'intake':
        return <CaseIntakePage />;
      case 'analytics':
        return <ComprehensiveAnalyticsPage />;
      case 'advanced-analytics':
        return <AdvancedAnalytics />;
      case 'performance':
        return <PerformanceMonitor />;
      case 'workflow':
        return <EnhancedWorkflowPage />;
      case 'rfc':
        return <RFCPage />;
      case 'audit':
        return <AuditPage />;
      case 'aimodel':
        return <AIModelPage />;
      case 'settings':
        return <SettingsPage />;
      case 'governance':
        return <DataGovernancePage />;
      case 'xai':
        return <XAIPage />;
      case 'mrm':
        return <MRMPage />;
      case 'mlops':
        return <MLOpsPage />;
      case 'demo':
        return <DemoPage />;
      case 'results':
        return <ResultsPage />;
      case 'dashboard':
      default:
        return (
          <main className="flex-1 min-h-full bg-background">
            <div className="p-4 sm:p-6 lg:p-8 space-y-6">
              {dashboardHeader}
              
              {/* 대시보드 콘텐츠 */}
              <div className="animate-fade-in">
                {renderDashboard}
              </div>
            </div>
          </main>
        );
    }
  }, [currentPage, dashboardHeader, renderDashboard]);

  return (
    <ThemeProvider>
      <InternationalizationProvider>
        <AccessibilityProvider>
          <OfflineProvider>
            <WebSocketProvider>
              <div className="min-h-screen bg-background flex relative" id="main-content">
                <Sidebar currentPage={currentPage} onPageChange={handlePageChange} />
                
                <div className="flex-1 flex flex-col min-w-0 min-h-screen">
                  <Header />
                  
                  <div 
                    className="flex-1 overflow-auto"
                    style={{ minHeight: 'calc(100vh - 110px)' }}
                  >
                    {renderMainContent}
                  </div>
                </div>
                
                <Toaster position="top-right" />
              </div>
            </WebSocketProvider>
          </OfflineProvider>
        </AccessibilityProvider>
      </InternationalizationProvider>
    </ThemeProvider>
  );
}