import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Users, Trophy, TrendingUp, TrendingDown, Star, Target, Clock,
  BarChart3, PieChart, Award, AlertTriangle, CheckCircle, Calendar
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

// 팀 성과 데이터
const teamPerformance = {
  overview: {
    totalMembers: 12,
    activeMembers: 11,
    avgTeamAccuracy: 93.4,
    teamTarget: 600,
    teamProcessed: 658,
    topPerformer: '김손해사정',
    teamEfficiency: 127
  },
  members: [
    { 
      id: 1, 
      name: '김손해사정', 
      avatar: '/api/placeholder/40/40',
      processed: 65, 
      target: 50, 
      accuracy: 96.2, 
      avgTime: 10.5,
      rank: 1,
      trend: 'up',
      specialty: '자동차'
    },
    { 
      id: 2, 
      name: '이조사관', 
      avatar: '/api/placeholder/40/40',
      processed: 58, 
      target: 50, 
      accuracy: 94.8, 
      avgTime: 11.2,
      rank: 2,
      trend: 'up',
      specialty: '재산'
    },
    { 
      id: 3, 
      name: '박검토자', 
      avatar: '/api/placeholder/40/40',
      processed: 52, 
      target: 50, 
      accuracy: 93.1, 
      avgTime: 12.8,
      rank: 3,
      trend: 'stable',
      specialty: '상해'
    },
    { 
      id: 4, 
      name: '정사정사', 
      avatar: '/api/placeholder/40/40',
      processed: 49, 
      target: 50, 
      accuracy: 91.5, 
      avgTime: 13.5,
      rank: 4,
      trend: 'down',
      specialty: '화재'
    },
    { 
      id: 5, 
      name: '최전문가', 
      avatar: '/api/placeholder/40/40',
      processed: 47, 
      target: 50, 
      accuracy: 89.2, 
      avgTime: 14.1,
      rank: 5,
      trend: 'down',
      specialty: '자동차'
    }
  ],
  departmentStats: [
    { department: '자동차팀', processed: 245, target: 200, accuracy: 94.5, efficiency: 122 },
    { department: '재산팀', processed: 189, target: 180, accuracy: 92.1, efficiency: 105 },
    { department: '상해팀', processed: 156, target: 150, accuracy: 95.2, efficiency: 104 },
    { department: '화재팀', processed: 68, target: 70, accuracy: 88.9, efficiency: 97 }
  ],
  monthlyTrend: [
    { month: '8월', processed: 542, target: 600, accuracy: 91.2 },
    { month: '9월', processed: 587, target: 600, accuracy: 92.1 },
    { month: '10월', processed: 623, target: 600, accuracy: 92.8 },
    { month: '11월', processed: 645, target: 600, accuracy: 93.1 },
    { month: '12월', processed: 658, target: 600, accuracy: 93.4 }
  ],
  specialtyDistribution: [
    { name: '자동차', value: 38, color: '#3b82f6' },
    { name: '재산', value: 29, color: '#10b981' },
    { name: '상해', value: 24, color: '#f59e0b' },
    { name: '화재', value: 9, color: '#ef4444' }
  ]
};

export function TeamPerformance() {
  const [activeTab, setActiveTab] = useState('overview');
  const { overview, members, departmentStats, monthlyTrend, specialtyDistribution } = teamPerformance;

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Target className="w-4 h-4 text-gray-600" />;
    }
  };

  const getRankBadge = (rank: number) => {
    const colors = ['bg-yellow-100 text-yellow-800', 'bg-gray-100 text-gray-800', 'bg-orange-100 text-orange-800'];
    return colors[rank - 1] || 'bg-blue-100 text-blue-800';
  };

  const getPerformanceColor = (value: number, target: number) => {
    const percentage = (value / target) * 100;
    if (percentage >= 110) return 'text-green-600';
    if (percentage >= 100) return 'text-blue-600';
    if (percentage >= 90) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          팀 성과 관리
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="members">팀원</TabsTrigger>
            <TabsTrigger value="departments">부서별</TabsTrigger>
            <TabsTrigger value="trends">트렌드</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* 팀 전체 요약 */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <Users className="w-5 h-5 text-blue-600" />
                  <Badge variant="outline">{overview.activeMembers}/{overview.totalMembers}</Badge>
                </div>
                <div className="text-lg font-bold text-blue-600">활성 팀원</div>
                <div className="text-sm text-muted-foreground">현재 업무 중</div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <Target className="w-5 h-5 text-green-600" />
                  <Badge variant="outline" className="text-green-600">+{overview.teamEfficiency - 100}%</Badge>
                </div>
                <div className="text-lg font-bold text-green-600">{overview.teamProcessed}건</div>
                <div className="text-sm text-muted-foreground">목표: {overview.teamTarget}건</div>
              </div>

              <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <BarChart3 className="w-5 h-5 text-purple-600" />
                  <Star className="w-4 h-4 text-yellow-500" />
                </div>
                <div className="text-lg font-bold text-purple-600">{overview.avgTeamAccuracy}%</div>
                <div className="text-sm text-muted-foreground">팀 평균 정확도</div>
              </div>

              <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  <Badge className="bg-yellow-100 text-yellow-800">TOP</Badge>
                </div>
                <div className="text-lg font-bold text-yellow-600">{overview.topPerformer}</div>
                <div className="text-sm text-muted-foreground">최고 성과자</div>
              </div>
            </div>

            {/* 팀 성과 분포 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <PieChart className="w-4 h-4" />
                  전문 분야별 처리 현황
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RechartsPieChart>
                      <Pie
                        data={specialtyDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {specialtyDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RechartsPieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  월별 성과 추이
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={monthlyTrend}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                      <XAxis 
                        dataKey="month" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                      />
                      <Tooltip />
                      <Bar dataKey="processed" fill="rgb(59, 130, 246)" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="target" fill="rgba(59, 130, 246, 0.3)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="members" className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Award className="w-4 h-4" />
                팀원별 성과 순위
              </h3>
              <div className="space-y-3">
                {members.map((member) => (
                  <div key={member.id} className="p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-3">
                        <Badge className={getRankBadge(member.rank)}>
                          #{member.rank}
                        </Badge>
                        <Avatar>
                          <AvatarImage src={member.avatar} />
                          <AvatarFallback>{member.name.slice(0, 2)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">{member.name}</div>
                          <div className="text-sm text-muted-foreground">{member.specialty} 전문</div>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <div className="text-muted-foreground">처리량</div>
                          <div className={`font-medium ${getPerformanceColor(member.processed, member.target)}`}>
                            {member.processed}/{member.target}
                          </div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">정확도</div>
                          <div className="font-medium text-green-600">{member.accuracy}%</div>
                        </div>
                        <div>
                          <div className="text-muted-foreground">평균시간</div>
                          <div className="font-medium text-blue-600">{member.avgTime}분</div>
                        </div>
                        <div className="flex items-center justify-end">
                          {getTrendIcon(member.trend)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">목표 달성률</span>
                        <span className="text-xs font-medium">
                          {Math.round((member.processed / member.target) * 100)}%
                        </span>
                      </div>
                      <Progress 
                        value={(member.processed / member.target) * 100} 
                        className="h-1.5"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 성과 분석 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg text-center">
                <CheckCircle className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <div className="text-lg font-bold text-green-600">
                  {members.filter(m => m.processed >= m.target).length}명
                </div>
                <div className="text-sm text-muted-foreground">목표 달성</div>
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg text-center">
                <Star className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <div className="text-lg font-bold text-blue-600">
                  {members.filter(m => m.accuracy >= 95).length}명
                </div>
                <div className="text-sm text-muted-foreground">고성과자 (95%+)</div>
              </div>
              
              <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg text-center">
                <AlertTriangle className="w-6 h-6 mx-auto mb-2 text-orange-600" />
                <div className="text-lg font-bold text-orange-600">
                  {members.filter(m => m.processed < m.target * 0.9).length}명
                </div>
                <div className="text-sm text-muted-foreground">개선 필요</div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="departments" className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                부서별 성과 비교
              </h3>
              <div className="space-y-4">
                {departmentStats.map((dept, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium">{dept.department}</h4>
                      <Badge 
                        variant="outline" 
                        className={
                          dept.efficiency >= 110 ? 'text-green-600 border-green-600' :
                          dept.efficiency >= 100 ? 'text-blue-600 border-blue-600' :
                          'text-orange-600 border-orange-600'
                        }
                      >
                        효율성 {dept.efficiency}%
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <div className="text-sm text-muted-foreground">처리량</div>
                        <div className={`font-medium ${getPerformanceColor(dept.processed, dept.target)}`}>
                          {dept.processed}/{dept.target}건
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">정확도</div>
                        <div className="font-medium text-green-600">{dept.accuracy}%</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">효율성</div>
                        <div className={`font-medium ${
                          dept.efficiency >= 110 ? 'text-green-600' :
                          dept.efficiency >= 100 ? 'text-blue-600' : 'text-orange-600'
                        }`}>
                          {dept.efficiency}%
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span>목표 달성률</span>
                        <span>{Math.round((dept.processed / dept.target) * 100)}%</span>
                      </div>
                      <Progress 
                        value={(dept.processed / dept.target) * 100} 
                        className="h-2"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 부서별 순위 */}
            <div>
              <h3 className="font-semibold mb-4">부서별 종합 순위</h3>
              <div className="space-y-2">
                {departmentStats
                  .sort((a, b) => b.efficiency - a.efficiency)
                  .map((dept, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center gap-3">
                        <Badge className={getRankBadge(index + 1)}>
                          #{index + 1}
                        </Badge>
                        <span className="font-medium">{dept.department}</span>
                      </div>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-muted-foreground">효율성</span>
                        <span className={`font-medium ${
                          dept.efficiency >= 110 ? 'text-green-600' :
                          dept.efficiency >= 100 ? 'text-blue-600' : 'text-orange-600'
                        }`}>
                          {dept.efficiency}%
                        </span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                성과 트렌드 분석
              </h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.2)" />
                    <XAxis 
                      dataKey="month" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                    />
                    <YAxis 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: 'rgb(100, 116, 139)' }}
                    />
                    <Tooltip />
                    <Bar dataKey="processed" name="처리량" fill="rgb(59, 130, 246)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="target" name="목표" fill="rgba(59, 130, 246, 0.3)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 트렌드 요약 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                <TrendingUp className="w-6 h-6 mb-2 text-green-600" />
                <div className="text-lg font-bold text-green-600">+9.6%</div>
                <div className="text-sm text-muted-foreground">월평균 성장률</div>
              </div>
              
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                <Target className="w-6 h-6 mb-2 text-blue-600" />
                <div className="text-lg font-bold text-blue-600">109.7%</div>
                <div className="text-sm text-muted-foreground">평균 목표 달성률</div>
              </div>
              
              <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg">
                <Clock className="w-6 h-6 mb-2 text-purple-600" />
                <div className="text-lg font-bold text-purple-600">5개월</div>
                <div className="text-sm text-muted-foreground">연속 목표 달성</div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}