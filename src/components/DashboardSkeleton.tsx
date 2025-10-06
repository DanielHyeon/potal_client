import { memo } from 'react';
import { Skeleton } from './ui/skeleton';

interface DashboardSkeletonProps {
  role: string;
}

export const DashboardSkeleton = memo(function DashboardSkeleton({ role }: DashboardSkeletonProps) {
  return (
    <div className="space-y-8 skeleton-pulse">
      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="bg-card border border-card-border rounded-xl p-4 sm:p-6 space-y-4 animate-fade-in"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Skeleton className="w-2 h-2 rounded-full" />
                <Skeleton className="h-4 w-24" />
              </div>
              <Skeleton className="h-6 w-12 rounded-md" />
            </div>
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-4 w-32" />
            <div className="flex items-center gap-2">
              <Skeleton className="w-3 h-3 rounded-full" />
              <Skeleton className="h-3 w-20" />
            </div>
          </div>
        ))}
      </div>

      {/* Content Grid Skeleton */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
        {/* Main Content */}
        <div className="xl:col-span-8 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="bg-card border border-card-border rounded-xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <Skeleton className="h-6 w-32" />
                  <Skeleton className="h-8 w-8 rounded-md" />
                </div>
                <div className="space-y-3">
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
                <Skeleton className="h-32 w-full rounded-md" />
              </div>
            ))}
          </div>

          {/* 역할별 추가 콘텐츠 */}
          {role === 'manager' && (
            <div className="bg-card border border-card-border rounded-xl p-6 space-y-4">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-48 w-full rounded-md" />
            </div>
          )}

          {(role === 'sysadmin' || role === 'developer') && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-card border border-card-border rounded-xl p-6 space-y-4"
                >
                  <Skeleton className="h-6 w-36" />
                  <Skeleton className="h-40 w-full rounded-md" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Sidebar Content */}
        <div className="xl:col-span-4 space-y-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div
              key={i}
              className="bg-card border border-card-border rounded-xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <Skeleton className="h-5 w-28" />
                <Skeleton className="h-6 w-6 rounded-full" />
              </div>
              <div className="space-y-3">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <Skeleton className="w-8 h-8 rounded-md" />
                    <div className="flex-1 space-y-1">
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-3 w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Content */}
      <div className="space-y-6">
        {role === 'developer' && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="bg-card border border-card-border rounded-xl p-6 space-y-4"
              >
                <Skeleton className="h-6 w-44" />
                <Skeleton className="h-56 w-full rounded-md" />
              </div>
            ))}
          </div>
        )}

        <div className="bg-card border border-card-border rounded-xl p-6 space-y-4">
          <Skeleton className="h-6 w-48" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-16 w-full rounded-md" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

export default DashboardSkeleton;