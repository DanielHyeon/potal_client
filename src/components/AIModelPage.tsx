import { useState, useCallback } from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, CartesianGrid, Tooltip, Legend, Cell } from 'recharts';
import { Play, Pause, RotateCcw, Activity, Brain, Database, Target, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { toast } from 'sonner@2.0.3';

const modelProgress = [
  { name: '사고 유형 분류', progress: 100, status: 'completed' },
  { name: '손해 금액 추정', progress: 88, status: 'running' },
  { name: '문서 텍스트 분석', progress: 72, status: 'running' },
  { name: '이미지 손상 평가', progress: 100, status: 'completed' },
  { name: '자동 청구 처리', progress: 61, status: 'running' },
  { name: '사기 탐지 모델', progress: 0, status: 'pending' }
];

const performanceData = [
  { time: '09:00', accuracy: 93.4, precision: 91.2, recall: 89.8 },
  { time: '10:00', accuracy: 94.1, precision: 92.3, recall: 90.7 },
  { time: '11:00', accuracy: 95.2, precision: 93.8, recall: 92.1 },
  { time: '12:00', accuracy: 94.7, precision: 92.9, recall: 91.5 },
  { time: '13:00', accuracy: 96.1, precision: 94.6, recall: 93.2 },
  { time: '14:00', accuracy: 95.8, precision: 94.2, recall: 92.9 },
  { time: '15:00', accuracy: 96.3, precision: 95.1, recall: 93.7 },
];

const modelMetrics = [
  { label: '정밀도', value: 95.1, color: '#3b82f6', description: 'Precision' },
  { label: '정확도', value: 96.3, color: '#10b981', description: 'Accuracy' },
  { label: '재현율', value: 93.7, color: '#8b5cf6', description: 'Recall' },
  { label: 'F1-Score', value: 94.4, color: '#f59e0b', description: 'F1 Score' },
  { label: 'AUC-ROC', value: 97.2, color: '#ef4444', description: 'AUC-ROC' }
];

const realtimeProgress = [
  { name: '데이터 수집', progress: 0, stage: 1 },
  { name: '전처리', progress: 0, stage: 2 },
  { name: '특징 추출', progress: 0, stage: 3 },
  { name: '모델 예측', progress: 0, stage: 4 },
  { name: '결과 검증', progress: 0, stage: 5 },
  { name: '보고서 생성', progress: 0, stage: 6 }
];

export function AIModelPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [analysisStage, setAnalysisStage] = useState(0);

  const handleStartAnalysis = useCallback(() => {
    if (isRunning) {
      setIsRunning(false);
      setCurrentProgress(0);
      setAnalysisStage(0);
      toast.success('분석이 중단되었습니다.');
      return;
    }

    setIsRunning(true);
    toast.success('AI 모델 분석을 시작합니다.');
    
    // 시뮬레이션 진행
    let progress = 0;
    let stage = 0;
    
    const interval = setInterval(() => {
      progress += Math.random() * 10 + 5;
      
      if (progress >= 100) {
        stage++;
        progress = 0;
        
        if (stage >= 6) {
          clearInterval(interval);
          setIsRunning(false);
          setCurrentProgress(100);
          setAnalysisStage(6);
          toast.success('분석이 완료되었습니다!');
          return;
        }
      }
      
      setCurrentProgress(Math.min(progress, 100));
      setAnalysisStage(stage);
    }, 800);
  }, [isRunning]);

  const handleRestart = useCallback(() => {
    setCurrentProgress(0);
    setAnalysisStage(0);
    setIsRunning(false);
    toast.info('분석이 초기화되었습니다.');
  }, []);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background-secondary min-h-screen">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Brain className="w-8 h-8 text-primary" />
            AI 모델 관리
          </h1>
          <p className="text-foreground-muted text-base">
            손해보험 자동화를 위한 AI 모델 실시간 모니터링 및 분석
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleRestart}
            disabled={isRunning}
            className="min-w-[100px]"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            재시작
          </Button>
          <Button 
            onClick={handleStartAnalysis}
            className={`min-w-[120px] ${
              isRunning 
                ? 'bg-red-600 hover:bg-red-700' 
                : 'bg-primary hover:bg-primary-hover'
            }`}
          >
            {isRunning ? (
              <>
                <Pause className="w-4 h-4 mr-2" />
                분석 중단
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-2" />
                분석 시작
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Left Column - Model Progress */}
        <div className="xl:col-span-2 space-y-6">
          {/* Progress Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                모델 학습 진행 상황
              </CardTitle>
              <CardDescription>
                각 AI 모델의 학습 및 최적화 진행 상황을 실시간으로 모니터링합니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {modelProgress.map((item, index) => (
                  <div key={index} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-foreground">{item.name}</span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-foreground-muted font-medium">
                          {item.progress}%
                        </span>
                        {item.status === 'completed' && (
                          <Badge variant="default" className="bg-success text-success-foreground">
                            완료
                          </Badge>
                        )}
                        {item.status === 'running' && (
                          <Badge variant="default" className="bg-info text-info-foreground">
                            진행중
                          </Badge>
                        )}
                        {item.status === 'pending' && (
                          <Badge variant="secondary">
                            대기
                          </Badge>
                        )}
                      </div>
                    </div>
                    <Progress 
                      value={item.progress} 
                      className="h-3" 
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Performance Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                실시간 성능 모니터링
              </CardTitle>
              <CardDescription>
                모델의 정확도, 정밀도, 재현율을 실시간으로 추적합니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart 
                    data={performanceData}
                    margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                  >
                    <CartesianGrid 
                      strokeDasharray="2 4" 
                      stroke="hsl(var(--border))"
                      opacity={0.6}
                      vertical={true}
                      horizontal={true}
                    />
                    <XAxis 
                      dataKey="time" 
                      axisLine={true}
                      tickLine={true}
                      tick={{ 
                        fill: 'var(--chart-text-color, #1f2937)', 
                        fontSize: 14,
                        fontWeight: 700,
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                      tickMargin={15}
                      stroke="var(--chart-axis-color, #374151)"
                      strokeWidth={2}
                    />
                    <YAxis 
                      axisLine={true}
                      tickLine={true}
                      tick={{ 
                        fill: 'var(--chart-text-color, #1f2937)', 
                        fontSize: 14,
                        fontWeight: 700,
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                      domain={[85, 100]}
                      tickMargin={12}
                      stroke="var(--chart-axis-color, #374151)"
                      strokeWidth={2}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--tooltip-bg, #ffffff)',
                        border: '3px solid #3b82f6',
                        borderRadius: '12px',
                        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.2)',
                        color: 'var(--tooltip-text, #1f2937)',
                        fontWeight: 600,
                        fontSize: '15px',
                        padding: '16px 20px',
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                      labelStyle={{ 
                        color: 'var(--tooltip-text, #1f2937)',
                        fontWeight: 800,
                        fontSize: '16px',
                        marginBottom: '12px',
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                      formatter={(value, name) => [
                        <span style={{ 
                          fontWeight: 800, 
                          color: '#3b82f6',
                          fontSize: '16px',
                          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                        }}>
                          {value}%
                        </span>, 
                        <span style={{ 
                          fontWeight: 700,
                          color: 'var(--tooltip-text, #1f2937)',
                          fontSize: '14px',
                          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                        }}>
                          {name}
                        </span>
                      ]}
                      labelFormatter={(label) => (
                        <span style={{
                          fontWeight: 800,
                          color: 'var(--tooltip-text, #1f2937)',
                          fontSize: '16px',
                          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                        }}>
                          시간: {label}
                        </span>
                      )}
                    />
                    <Legend 
                      wrapperStyle={{ 
                        paddingTop: '28px',
                        color: 'var(--chart-text-color, #1f2937)',
                        fontWeight: 700,
                        fontSize: '15px',
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                      iconType="line"
                    />
                    <Line 
                      type="monotone" 
                      dataKey="accuracy" 
                      stroke="#3b82f6" 
                      strokeWidth={4}
                      dot={{ 
                        fill: '#ffffff', 
                        stroke: '#3b82f6', 
                        strokeWidth: 3, 
                        r: 6,
                        filter: 'drop-shadow(0 2px 4px rgba(59, 130, 246, 0.3))'
                      }}
                      activeDot={{ 
                        r: 8, 
                        stroke: '#3b82f6', 
                        strokeWidth: 3,
                        fill: '#ffffff',
                        filter: 'drop-shadow(0 4px 8px rgba(59, 130, 246, 0.4))'
                      }}
                      name="정확도"
                      connectNulls={false}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="precision" 
                      stroke="#10b981" 
                      strokeWidth={4}
                      dot={{ 
                        fill: '#ffffff', 
                        stroke: '#10b981', 
                        strokeWidth: 3, 
                        r: 6,
                        filter: 'drop-shadow(0 2px 4px rgba(16, 185, 129, 0.3))'
                      }}
                      activeDot={{ 
                        r: 8, 
                        stroke: '#10b981', 
                        strokeWidth: 3,
                        fill: '#ffffff',
                        filter: 'drop-shadow(0 4px 8px rgba(16, 185, 129, 0.4))'
                      }}
                      name="정밀도"
                      connectNulls={false}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="recall" 
                      stroke="#f59e0b" 
                      strokeWidth={4}
                      dot={{ 
                        fill: '#ffffff', 
                        stroke: '#f59e0b', 
                        strokeWidth: 3, 
                        r: 6,
                        filter: 'drop-shadow(0 2px 4px rgba(245, 158, 11, 0.3))'
                      }}
                      activeDot={{ 
                        r: 8, 
                        stroke: '#f59e0b', 
                        strokeWidth: 3,
                        fill: '#ffffff',
                        filter: 'drop-shadow(0 4px 8px rgba(245, 158, 11, 0.4))'
                      }}
                      name="재현율"
                      connectNulls={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Real-time Analysis */}
        <div className="space-y-6">
          {/* Real-time Analysis Progress */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                실시간 분석
              </CardTitle>
              <CardDescription>
                현재 실행 중인 분석 작업의 진행 상황입니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-foreground mb-2">
                    {Math.round(currentProgress)}%
                  </div>
                  <p className="text-foreground-muted text-sm">
                    {isRunning ? '분석 진행중' : '분석 대기중'}
                  </p>
                  <Progress 
                    value={currentProgress} 
                    className="mt-4 h-3"
                  />
                </div>
                
                <div className="space-y-3">
                  {realtimeProgress.map((item, index) => (
                    <div key={index} className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                      analysisStage === index && isRunning
                        ? 'bg-primary/10 border border-primary/20' 
                        : analysisStage > index
                        ? 'bg-success/10 border border-success/20'
                        : 'bg-muted/30'
                    }`}>
                      <span className={`font-medium ${
                        analysisStage === index && isRunning
                          ? 'text-primary' 
                          : analysisStage > index
                          ? 'text-success'
                          : 'text-foreground-muted'
                      }`}>
                        {item.name}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-foreground-muted">
                          {item.stage}/6
                        </span>
                        {analysisStage > index && (
                          <Badge variant="default" className="bg-success text-success-foreground text-xs">
                            완료
                          </Badge>
                        )}
                        {analysisStage === index && isRunning && (
                          <Badge variant="default" className="bg-primary text-primary-foreground text-xs">
                            진행중
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Model Performance Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="w-5 h-5 text-primary" />
                모델 성능 지표
              </CardTitle>
              <CardDescription>
                핵심 성능 지표별 현재 모델의 성능을 확인합니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={modelMetrics} 
                    margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                  >
                    <CartesianGrid 
                      strokeDasharray="2 4" 
                      stroke="hsl(var(--border))"
                      opacity={0.6}
                      vertical={false}
                      horizontal={true}
                    />
                    <XAxis 
                      dataKey="label" 
                      axisLine={true}
                      tickLine={true}
                      tick={{ 
                        fill: 'var(--chart-text-color, #1f2937)', 
                        fontSize: 13,
                        fontWeight: 800,
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                      tickMargin={18}
                      interval={0}
                      angle={-15}
                      textAnchor="end"
                      height={85}
                      stroke="var(--chart-axis-color, #374151)"
                      strokeWidth={2}
                    />
                    <YAxis 
                      axisLine={true}
                      tickLine={true}
                      tick={{ 
                        fill: 'var(--chart-text-color, #1f2937)', 
                        fontSize: 14,
                        fontWeight: 800,
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                      domain={[80, 100]}
                      tickMargin={12}
                      stroke="var(--chart-axis-color, #374151)"
                      strokeWidth={2}
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'var(--tooltip-bg, #ffffff)',
                        border: '3px solid #3b82f6',
                        borderRadius: '12px',
                        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.2)',
                        color: 'var(--tooltip-text, #1f2937)',
                        fontWeight: 600,
                        fontSize: '15px',
                        padding: '16px 20px',
                        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                      }}
                      formatter={(value, name) => [
                        <span style={{ 
                          fontWeight: 900, 
                          color: '#3b82f6',
                          fontSize: '18px',
                          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                        }}>
                          {value}%
                        </span>, 
                        <span style={{ 
                          fontWeight: 700,
                          color: 'var(--tooltip-text, #1f2937)',
                          fontSize: '14px',
                          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                        }}>
                          성능 지표
                        </span>
                      ]}
                      labelFormatter={(label) => {
                        const metric = modelMetrics.find(m => m.label === label);
                        return (
                          <span style={{ 
                            fontWeight: 900, 
                            fontSize: '16px',
                            color: 'var(--tooltip-text, #1f2937)',
                            fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif'
                          }}>
                            {metric ? `${metric.label} (${metric.description})` : label}
                          </span>
                        );
                      }}
                    />
                    <Bar 
                      dataKey="value" 
                      radius={[6, 6, 0, 0]}
                      stroke="transparent"
                      strokeWidth={0}
                    >
                      {modelMetrics.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* System Resource Monitoring */}
      <Card>
        <CardHeader>
          <CardTitle>시스템 리소스 모니터링</CardTitle>
          <CardDescription>AI 모델 실행에 필요한 시스템 리소스 사용량을 실시간으로 모니터링합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="text-3xl font-bold text-blue-600 mb-2">67.3%</div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-300">CPU 사용률</p>
              <div className="mt-2">
                <Progress value={67.3} className="h-2" />
              </div>
            </div>
            
            <div className="text-center p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
              <div className="text-3xl font-bold text-green-600 mb-2">2.1GB</div>
              <p className="text-sm font-medium text-green-700 dark:text-green-300">메모리 사용량</p>
              <div className="mt-2">
                <Progress value={52.5} className="h-2" />
              </div>
            </div>
            
            <div className="text-center p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg border border-orange-200 dark:border-orange-800">
              <div className="text-3xl font-bold text-orange-600 mb-2">147ms</div>
              <p className="text-sm font-medium text-orange-700 dark:text-orange-300">평균 응답시간</p>
              <div className="mt-2">
                <Badge variant="outline" className="text-xs">양호</Badge>
              </div>
            </div>
            
            <div className="text-center p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="text-3xl font-bold text-purple-600 mb-2">1,247</div>
              <p className="text-sm font-medium text-purple-700 dark:text-purple-300">시간당 처리량</p>
              <div className="mt-2">
                <Badge variant="outline" className="text-xs bg-success/10 text-success border-success">목표 달성</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* AI Model Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              📊 데이터 분석 모델
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">손해 금액 자동 추정 및 검증</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">사고 유형별 자동 분류 시스템</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">이미지 기반 손상도 평가</span>
              </li>
            </ul>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              🔧 자동화 처리
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">청구서류 자동 검토 및 승인</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">이상거래 패턴 탐지 시스템</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">고객 리스크 평가 모델</span>
              </li>
            </ul>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              📋 품질 관리
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">모델 성능 지속적 모니터링</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-pink-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">데이터 품질 검증 및 정제</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 flex-shrink-0"></div>
                <span className="text-foreground-secondary">편향성 검사 및 공정성 평가</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}