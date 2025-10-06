import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Clock, Target, TrendingUp, Award, CheckCircle, AlertCircle,
  BarChart3, Calendar, User, Zap, Activity, Star
} from 'lucide-react';

// 개인 성과 데이터
const personalStats = {
  thisWeek: {
    processed: 47,
    target: 50,
    avgTime: 11.2,
    accuracy: 94.8,
    autoApprovals: 34,
    manualReviews: 13
  },
  thisMonth: {
    processed: 198,
    target: 200,
    avgTime: 11.8,
    accuracy: 93.2,
    autoApprovals: 142,
    manualReviews: 56
  },
  achievements: [
    { name: '처리 속도 개선', description: '평균 처리시간 12% 단축', type: 'speed', earned: true },
    { name: '정확도 마스터', description: '정확도 95% 달성', type: 'accuracy', earned: false },
    { name: '주간 목표 달성', description: '주간 처리 목표 100% 완료', type: 'target', earned: true },
    { name: '연속 처리', description: '5일 연속 목표 달성', type: 'streak', earned: true }
  ],
  weeklyTrend: [
    { day: '월', processed: 8, target: 10, accuracy: 95 },
    { day: '화', processed: 12, target: 10, accuracy: 93 },
    { day: '수', processed: 9, target: 10, accuracy: 96 },
    { day: '목', processed: 11, target: 10, accuracy: 94 },
    { day: '금', processed: 7, target: 10, accuracy: 95 }
  ]
};

export function PersonalProductivity() {
  const [activeTab, setActiveTab] = useState('overview');
  const { thisWeek, thisMonth, achievements, weeklyTrend } = personalStats;

  const getAchievementIcon = (type: string) => {
    switch (type) {
      case 'speed': return <Zap className="w-4 h-4" />;
      case 'accuracy': return <Target className="w-4 h-4" />;
      case 'target': return <CheckCircle className="w-4 h-4" />;
      case 'streak': return <Star className="w-4 h-4" />;
      default: return <Award className="w-4 h-4" />;
    }
  };

  const getPerformanceColor = (value: number, target: number) => {
    const percentage = (value / target) * 100;
    if (percentage >= 100) return 'text-green-600';
    if (percentage >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="w-5 h-5" />
          개인 업무 성과
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">개요</TabsTrigger>
            <TabsTrigger value="trends">트렌드</TabsTrigger>
            <TabsTrigger value="achievements">성취</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* 주간/월간 성과 비교 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  이번 주 성과
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">처리 건수</span>
                    <div className="text-right">
                      <span className={`font-medium ${getPerformanceColor(thisWeek.processed, thisWeek.target)}`}>
                        {thisWeek.processed}/{thisWeek.target}건
                      </span>
                    </div>
                  </div>
                  <Progress value={(thisWeek.processed / thisWeek.target) * 100} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">평균 처리시간</span>
                    <span className="font-medium text-blue-600">{thisWeek.avgTime}분</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">정확도</span>
                    <span className="font-medium text-green-600">{thisWeek.accuracy}%</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <BarChart3 className="w-4 h-4" />
                  이번 달 성과
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">처리 건수</span>
                    <div className="text-right">
                      <span className={`font-medium ${getPerformanceColor(thisMonth.processed, thisMonth.target)}`}>
                        {thisMonth.processed}/{thisMonth.target}건
                      </span>
                    </div>
                  </div>
                  <Progress value={(thisMonth.processed / thisMonth.target) * 100} className="h-2" />
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">평균 처리시간</span>
                    <span className="font-medium text-blue-600">{thisMonth.avgTime}분</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">정확도</span>
                    <span className="font-medium text-green-600">{thisMonth.accuracy}%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 처리 유형 분석 */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4" />
                이번 주 처리 유형
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">자동 승인</span>
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="text-2xl font-bold text-green-600">{thisWeek.autoApprovals}건</div>
                  <div className="text-xs text-muted-foreground">
                    전체의 {Math.round((thisWeek.autoApprovals / thisWeek.processed) * 100)}%
                  </div>
                </div>
                <div className="p-4 bg-orange-50 dark:bg-orange-950/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">수동 검토</span>
                    <AlertCircle className="w-4 h-4 text-orange-600" />
                  </div>
                  <div className="text-2xl font-bold text-orange-600">{thisWeek.manualReviews}건</div>
                  <div className="text-xs text-muted-foreground">
                    전체의 {Math.round((thisWeek.manualReviews / thisWeek.processed) * 100)}%
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                주간 성과 트렌드
              </h3>
              <div className="space-y-4">
                {weeklyTrend.map((day, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className="w-8 text-center font-medium">{day.day}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm">처리 건수</span>
                        <span className={`text-sm font-medium ${getPerformanceColor(day.processed, day.target)}`}>
                          {day.processed}/{day.target}건
                        </span>
                      </div>
                      <Progress value={(day.processed / day.target) * 100} className="h-1.5" />
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">정확도</div>
                      <div className="font-medium text-green-600">{day.accuracy}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 성과 요약 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg text-center">
                <Clock className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                <div className="text-sm text-muted-foreground">최고 처리량</div>
                <div className="text-lg font-bold text-blue-600">12건/일</div>
              </div>
              <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg text-center">
                <Target className="w-6 h-6 mx-auto mb-2 text-green-600" />
                <div className="text-sm text-muted-foreground">최고 정확도</div>
                <div className="text-lg font-bold text-green-600">96%</div>
              </div>
              <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg text-center">
                <Zap className="w-6 h-6 mx-auto mb-2 text-purple-600" />
                <div className="text-sm text-muted-foreground">최단 처리시간</div>
                <div className="text-lg font-bold text-purple-600">8.5분</div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Award className="w-4 h-4" />
                성취 및 배지
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index} 
                    className={`p-4 border rounded-lg ${
                      achievement.earned 
                        ? 'bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800' 
                        : 'bg-gray-50 dark:bg-gray-950/20 border-gray-200 dark:border-gray-800'
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-2 rounded-full ${
                        achievement.earned 
                          ? 'bg-green-100 dark:bg-green-900 text-green-600' 
                          : 'bg-gray-100 dark:bg-gray-900 text-gray-500'
                      }`}>
                        {getAchievementIcon(achievement.type)}
                      </div>
                      <div>
                        <h4 className={`font-medium ${
                          achievement.earned ? 'text-foreground' : 'text-muted-foreground'
                        }`}>
                          {achievement.name}
                        </h4>
                        {achievement.earned && (
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            달성
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className={`text-sm ${
                      achievement.earned ? 'text-foreground-secondary' : 'text-muted-foreground'
                    }`}>
                      {achievement.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 진행 중인 목표 */}
            <div>
              <h3 className="font-semibold mb-4">진행 중인 목표</h3>
              <div className="space-y-3">
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">월간 목표 달성</span>
                    <span className="text-sm text-muted-foreground">198/200건</span>
                  </div>
                  <Progress value={99} className="h-2" />
                  <div className="text-xs text-muted-foreground mt-1">2건 더 처리하면 달성</div>
                </div>
                <div className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">정확도 95% 달성</span>
                    <span className="text-sm text-muted-foreground">94.8%</span>
                  </div>
                  <Progress value={94.8} className="h-2" />
                  <div className="text-xs text-muted-foreground mt-1">0.2% 더 향상 필요</div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}