import { useState, useEffect } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Tooltip } from './ui/tooltip';
import { 
  MapPin,
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Clock,
  Eye,
  Filter,
  Maximize2,
  BarChart3,
  Activity
} from 'lucide-react';

// Mock regional data
const regionData = [
  {
    id: 'seoul',
    name: '서울',
    position: { x: 60, y: 35 },
    claims: 1247,
    approvalRate: 76.8,
    avgProcessTime: 11.2,
    totalAmount: 45600000000,
    trend: 'up',
    change: '+5.2%',
    risk: 'low',
    status: 'active'
  },
  {
    id: 'busan',
    name: '부산',
    position: { x: 85, y: 70 },
    claims: 789,
    approvalRate: 71.3,
    avgProcessTime: 13.8,
    totalAmount: 28900000000,
    trend: 'up',
    change: '+2.1%',
    risk: 'medium',
    status: 'active'
  },
  {
    id: 'incheon',
    name: '인천',
    position: { x: 45, y: 32 },
    claims: 543,
    approvalRate: 68.9,
    avgProcessTime: 15.1,
    totalAmount: 19800000000,
    trend: 'down',
    change: '-1.2%',
    risk: 'medium',
    status: 'warning'
  },
  {
    id: 'daegu',
    name: '대구',
    position: { x: 70, y: 55 },
    claims: 456,
    approvalRate: 74.2,
    avgProcessTime: 12.3,
    totalAmount: 16700000000,
    trend: 'up',
    change: '+3.8%',
    risk: 'low',
    status: 'active'
  },
  {
    id: 'gwangju',
    name: '광주',
    position: { x: 50, y: 65 },
    claims: 334,
    approvalRate: 70.5,
    avgProcessTime: 14.2,
    totalAmount: 12300000000,
    trend: 'up',
    change: '+1.7%',
    risk: 'low',
    status: 'active'
  },
  {
    id: 'daejeon',
    name: '대전',
    position: { x: 55, y: 45 },
    claims: 387,
    approvalRate: 72.8,
    avgProcessTime: 13.1,
    totalAmount: 14200000000,
    trend: 'up',
    change: '+2.9%',
    risk: 'low',
    status: 'active'
  },
  {
    id: 'ulsan',
    name: '울산',
    position: { x: 82, y: 58 },
    claims: 298,
    approvalRate: 69.7,
    avgProcessTime: 16.2,
    totalAmount: 10900000000,
    trend: 'down',
    change: '-0.8%',
    risk: 'high',
    status: 'error'
  }
];

const weatherData = [
  { region: '서울', weather: 'sunny', impact: 'low' },
  { region: '부산', weather: 'rainy', impact: 'high' },
  { region: '인천', weather: 'cloudy', impact: 'medium' },
  { region: '대구', weather: 'sunny', impact: 'low' },
  { region: '광주', weather: 'rainy', impact: 'medium' },
  { region: '대전', weather: 'sunny', impact: 'low' },
  { region: '울산', weather: 'stormy', impact: 'high' }
];

export function RegionalMap() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'claims' | 'approval' | 'amount'>('claims');
  const [showWeather, setShowWeather] = useState(false);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW',
      notation: 'compact',
      maximumFractionDigits: 1
    }).format(amount);
  };

  const getRegionColor = (region: any) => {
    if (region.status === 'error') return '#ef4444';
    if (region.status === 'warning') return '#f59e0b';
    return '#10b981';
  };

  const getRegionSize = (region: any) => {
    switch (viewMode) {
      case 'claims':
        return Math.max(8, Math.min(20, region.claims / 100));
      case 'approval':
        return Math.max(8, Math.min(20, region.approvalRate / 5));
      case 'amount':
        return Math.max(8, Math.min(20, region.totalAmount / 3000000000));
      default:
        return 12;
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'high':
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20">고위험</Badge>;
      case 'medium':
        return <Badge className="bg-warning/10 text-warning border-warning/20">보통</Badge>;
      case 'low':
        return <Badge className="bg-success/10 text-success border-success/20">저위험</Badge>;
      default:
        return null;
    }
  };

  const selectedRegionData = selectedRegion ? regionData.find(r => r.id === selectedRegion) : null;
  const totalClaims = regionData.reduce((sum, region) => sum + region.claims, 0);
  const avgApprovalRate = regionData.reduce((sum, region) => sum + region.approvalRate, 0) / regionData.length;

  return (
    <ResponsiveCard>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-600/10 flex items-center justify-center">
            <MapPin className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">지역별 현황 지도</h3>
            <p className="text-sm text-foreground-muted">실시간 지역별 청구 및 처리 현황</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant={showWeather ? "default" : "outline"} 
            size="sm"
            onClick={() => setShowWeather(!showWeather)}
          >
            <Activity className="w-4 h-4 mr-2" />
            날씨 영향
          </Button>
          <Button variant="outline" size="sm">
            <Maximize2 className="w-4 h-4 mr-2" />
            전체화면
          </Button>
        </div>
      </div>

      {/* View Mode Selector */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-sm text-foreground-muted">표시 모드:</span>
        <Button 
          variant={viewMode === 'claims' ? 'default' : 'ghost'} 
          size="sm"
          onClick={() => setViewMode('claims')}
        >
          청구 건수
        </Button>
        <Button 
          variant={viewMode === 'approval' ? 'default' : 'ghost'} 
          size="sm"
          onClick={() => setViewMode('approval')}
        >
          승인률
        </Button>
        <Button 
          variant={viewMode === 'amount' ? 'default' : 'ghost'} 
          size="sm"
          onClick={() => setViewMode('amount')}
        >
          처리 금액
        </Button>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Area */}
        <div className="lg:col-span-2">
          <div className="relative bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-lg border border-blue-200 dark:border-blue-800 h-80 overflow-hidden">
            {/* Korea Map Outline */}
            <svg 
              viewBox="0 0 100 100" 
              className="absolute inset-0 w-full h-full"
              style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
            >
              {/* Simplified Korea outline */}
              <path
                d="M30 20 L70 15 L85 25 L90 45 L85 75 L70 85 L45 90 L25 85 L20 65 L25 45 L30 20 Z"
                fill="rgba(59, 130, 246, 0.1)"
                stroke="rgba(59, 130, 246, 0.3)"
                strokeWidth="0.5"
              />
            </svg>

            {/* Region Markers */}
            {regionData.map((region) => (
              <div
                key={region.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{
                  left: `${region.position.x}%`,
                  top: `${region.position.y}%`
                }}
                onClick={() => setSelectedRegion(selectedRegion === region.id ? null : region.id)}
              >
                {/* Marker Circle */}
                <div
                  className="rounded-full border-2 border-white shadow-lg transition-all duration-200 group-hover:scale-110"
                  style={{
                    width: `${getRegionSize(region)}px`,
                    height: `${getRegionSize(region)}px`,
                    backgroundColor: getRegionColor(region)
                  }}
                />
                
                {/* Pulse Animation for Active Regions */}
                {region.status === 'active' && (
                  <div
                    className="absolute inset-0 rounded-full animate-ping opacity-75"
                    style={{ backgroundColor: getRegionColor(region) }}
                  />
                )}

                {/* Region Label */}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="bg-foreground text-background text-xs px-2 py-1 rounded whitespace-nowrap">
                    {region.name}
                  </div>
                </div>

                {/* Weather Icon */}
                {showWeather && (
                  <div className="absolute -top-6 -right-6">
                    <div className="w-4 h-4 bg-white rounded-full shadow-sm flex items-center justify-center">
                      {weatherData.find(w => w.region === region.name)?.weather === 'rainy' && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      )}
                      {weatherData.find(w => w.region === region.name)?.weather === 'stormy' && (
                        <div className="w-2 h-2 bg-red-500 rounded-full" />
                      )}
                      {weatherData.find(w => w.region === region.name)?.weather === 'sunny' && (
                        <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                      )}
                      {weatherData.find(w => w.region === region.name)?.weather === 'cloudy' && (
                        <div className="w-2 h-2 bg-gray-400 rounded-full" />
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white dark:bg-background/90 rounded-lg p-3 shadow-lg">
              <div className="text-xs font-medium text-foreground mb-2">범례</div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-success rounded-full" />
                  <span className="text-xs text-foreground-muted">정상</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-warning rounded-full" />
                  <span className="text-xs text-foreground-muted">주의</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-destructive rounded-full" />
                  <span className="text-xs text-foreground-muted">위험</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Region Details */}
        <div className="space-y-4">
          {selectedRegionData ? (
            <>
              <div className="p-4 bg-muted/30 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-semibold text-foreground">{selectedRegionData.name}</h4>
                  {getRiskBadge(selectedRegionData.risk)}
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground-muted">청구 건수</span>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">{selectedRegionData.claims.toLocaleString()}</span>
                      <span className={`text-xs ${selectedRegionData.trend === 'up' ? 'text-success' : 'text-destructive'}`}>
                        {selectedRegionData.change}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground-muted">자동 승인률</span>
                    <span className="font-medium text-foreground">{selectedRegionData.approvalRate}%</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground-muted">평균 처리시간</span>
                    <span className="font-medium text-foreground">{selectedRegionData.avgProcessTime}분</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-foreground-muted">처리 금액</span>
                    <span className="font-medium text-foreground">{formatCurrency(selectedRegionData.totalAmount)}</span>
                  </div>
                </div>

                {showWeather && (
                  <div className="mt-3 pt-3 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-foreground-muted">날씨 영향도</span>
                      <Badge className={
                        weatherData.find(w => w.region === selectedRegionData.name)?.impact === 'high' 
                          ? 'bg-destructive/10 text-destructive border-destructive/20'
                          : weatherData.find(w => w.region === selectedRegionData.name)?.impact === 'medium'
                          ? 'bg-warning/10 text-warning border-warning/20'
                          : 'bg-success/10 text-success border-success/20'
                      }>
                        {weatherData.find(w => w.region === selectedRegionData.name)?.impact === 'high' ? '높음' : 
                         weatherData.find(w => w.region === selectedRegionData.name)?.impact === 'medium' ? '보통' : '낮음'}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="p-4 bg-muted/30 rounded-lg text-center">
              <MapPin className="w-8 h-8 text-foreground-muted mx-auto mb-2" />
              <p className="text-sm text-foreground-muted">지도에서 지역을 선택하세요</p>
            </div>
          )}

          {/* Top Performing Regions */}
          <div className="p-4 bg-muted/30 rounded-lg">
            <h4 className="text-sm font-medium text-foreground mb-3">상위 성과 지역</h4>
            <div className="space-y-2">
              {regionData
                .sort((a, b) => b.approvalRate - a.approvalRate)
                .slice(0, 3)
                .map((region, index) => (
                  <div key={region.id} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                        index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : 'bg-orange-600'
                      }`}>
                        {index + 1}
                      </div>
                      <span className="text-sm text-foreground">{region.name}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">{region.approvalRate}%</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-lg font-bold text-foreground">{totalClaims.toLocaleString()}</div>
            <div className="text-xs text-foreground-muted">전체 청구</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-success">{avgApprovalRate.toFixed(1)}%</div>
            <div className="text-xs text-foreground-muted">평균 승인률</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-blue-600">{regionData.filter(r => r.status === 'active').length}</div>
            <div className="text-xs text-foreground-muted">정상 운영</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-warning">{regionData.filter(r => r.risk === 'high').length}</div>
            <div className="text-xs text-foreground-muted">고위험 지역</div>
          </div>
        </div>
      </div>
    </ResponsiveCard>
  );
}