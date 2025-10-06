import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from 'recharts';
import { ResponsiveCard } from './ResponsiveCard';
import { Badge } from './ui/badge';
import { TrendingUp, Calendar, MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger 
} from './ui/dropdown-menu';

const chartData = [
  { date: '12/10', approved: 45, rejected: 8, pending: 12 },
  { date: '12/11', approved: 52, rejected: 6, pending: 15 },
  { date: '12/12', approved: 48, rejected: 9, pending: 18 },
  { date: '12/13', approved: 61, rejected: 4, pending: 14 },
  { date: '12/14', approved: 55, rejected: 7, pending: 16 },
  { date: '12/15', approved: 67, rejected: 3, pending: 11 },
  { date: '12/16', approved: 58, rejected: 5, pending: 13 },
  { date: '12/17', approved: 72, rejected: 2, pending: 9 },
];

export function ReviewChart() {
  const totalApproved = chartData.reduce((sum, item) => sum + item.approved, 0);
  const totalRejected = chartData.reduce((sum, item) => sum + item.rejected, 0);
  const totalPending = chartData.reduce((sum, item) => sum + item.pending, 0);
  const total = totalApproved + totalRejected + totalPending;
  
  const approvalRate = Math.round((totalApproved / total) * 100);
  const trend = chartData[chartData.length - 1].approved > chartData[chartData.length - 2].approved ? 'up' : 'down';

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-soft">
          <p className="text-sm font-medium text-foreground mb-2">{`날짜: ${label}`}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {`${entry.name}: ${entry.value}건`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveCard fullHeight>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 sm:mb-6 gap-3">
        <div>
          <h3 className="text-lg font-semibold text-foreground">청구 처리 현황</h3>
          <p className="text-sm text-foreground-muted">최근 8일간 처리 동향</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Badge className={`${trend === 'up' ? 'bg-success/10 text-success border-success/20' : 'bg-destructive/10 text-destructive border-destructive/20'} flex items-center gap-1`}>
            <TrendingUp className="w-3 h-3" />
            {trend === 'up' ? '상승' : '하락'}
          </Badge>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">7일</span>
                <MoreHorizontal className="w-4 h-4 sm:hidden" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>최근 7일</DropdownMenuItem>
              <DropdownMenuItem>최근 30일</DropdownMenuItem>
              <DropdownMenuItem>최근 90일</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="text-center p-3 bg-success/5 rounded-lg border border-success/20">
          <div className="text-lg sm:text-xl font-bold text-success">{totalApproved}</div>
          <div className="text-xs sm:text-sm text-foreground-muted">승인</div>
        </div>
        <div className="text-center p-3 bg-destructive/5 rounded-lg border border-destructive/20">
          <div className="text-lg sm:text-xl font-bold text-destructive">{totalRejected}</div>
          <div className="text-xs sm:text-sm text-foreground-muted">거부</div>
        </div>
        <div className="text-center p-3 bg-warning/5 rounded-lg border border-warning/20">
          <div className="text-lg sm:text-xl font-bold text-warning">{totalPending}</div>
          <div className="text-xs sm:text-sm text-foreground-muted">대기</div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-48 sm:h-64 lg:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <defs>
              <linearGradient id="approvedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0.05}/>
              </linearGradient>
              <linearGradient id="rejectedGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-destructive)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-destructive)" stopOpacity={0.05}/>
              </linearGradient>
              <linearGradient id="pendingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--color-warning)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--color-warning)" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.3} />
            <XAxis 
              dataKey="date" 
              stroke="var(--color-foreground-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="var(--color-foreground-muted)"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            
            <Area
              type="monotone"
              dataKey="approved"
              stackId="1"
              stroke="var(--color-success)"
              strokeWidth={2}
              fill="url(#approvedGradient)"
              name="승인"
            />
            <Area
              type="monotone"
              dataKey="pending"
              stackId="1"
              stroke="var(--color-warning)"
              strokeWidth={2}
              fill="url(#pendingGradient)"
              name="대기"
            />
            <Area
              type="monotone"
              dataKey="rejected"
              stackId="1"
              stroke="var(--color-destructive)"
              strokeWidth={2}
              fill="url(#rejectedGradient)"
              name="거부"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="text-sm text-foreground-muted">
            평균 승인률: <span className="font-medium text-success">{approvalRate}%</span>
          </div>
          <div className="text-xs text-foreground-muted">
            실시간 업데이트 • 마지막 갱신: 방금 전
          </div>
        </div>
      </div>
    </ResponsiveCard>
  );
}