import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { StatCard } from './StatCard';

const kpiData = [
  { month: '1월', value: 0.7 },
  { month: '2월', value: 0.8 },
  { month: '3월', value: 0.75 },
  { month: '4월', value: 0.85 },
  { month: '5월', value: 0.9 },
  { month: '6월', value: 0.85 },
];

const throughputData = [
  { time: '00시', value: 1500 },
  { time: '06시', value: 2000 },
  { time: '12시', value: 3500 },
  { time: '18시', value: 2800 },
  { time: '24시', value: 1200 },
];

const modelPerformanceData = [
  { model: 'Precision', accuracy: 94.8, color: '#3b82f6' },
  { model: 'Recall', accuracy: 95.7, color: '#10b981' },
  { model: 'F1-Score', accuracy: 95.1, color: '#f59e0b' },
  { model: 'AUC-ROC', accuracy: 98.2, color: '#8b5cf6' },
];

const pieData = [
  { name: '자동차', value: 45, color: '#3b82f6' },
  { name: '화재', value: 25, color: '#10b981' },
  { name: '상해', value: 20, color: '#f59e0b' },
  { name: '기타', value: 10, color: '#ef4444' },
];

export function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-white text-2xl mb-2">통계 분석</h1>
        <p className="text-zinc-400">모델 성능 및 업무 통계 분석</p>
      </div>

      {/* Main KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <StatCard 
          title="Precision"
          value="94.6%"
          subtitle="정밀도 지표"
          color="blue"
        />
        <StatCard 
          title="F1 Score"
          value="95.7%"
          subtitle="F1 점수"
          color="green"
        />
        <StatCard 
          title="Recall"
          value="89.2%"
          subtitle="재현율"
          color="yellow"
        />
        <StatCard 
          title="Latency (ms)"
          value="245"
          subtitle="평균 지연시간"
          color="purple"
        />
        <StatCard 
          title="Throughput (req/s)"
          value="1,240"
          subtitle="처리량"
          color="blue"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* KPI 변화율 */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h3 className="text-white text-lg mb-4">KPI 변화율</h3>
          <p className="text-zinc-400 text-sm mb-6">최근 6개월간 주요 지표 추이</p>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={kpiData}>
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#71717a', fontSize: 12 }}
                  domain={[0.6, 1]}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* KPI 점검률 */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h3 className="text-white text-lg mb-4">KPI 점검률</h3>
          <p className="text-zinc-400 text-sm mb-6">각종 업무별 보험 업무 점검률</p>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-white">자동차</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-zinc-700 rounded-full">
                  <div className="w-[85%] h-full bg-blue-500 rounded-full"></div>
                </div>
                <span className="text-white text-sm">85%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-white">화재</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-zinc-700 rounded-full">
                  <div className="w-[87%] h-full bg-green-500 rounded-full"></div>
                </div>
                <span className="text-white text-sm">87%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-white">상해</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-zinc-700 rounded-full">
                  <div className="w-[64%] h-full bg-yellow-500 rounded-full"></div>
                </div>
                <span className="text-white text-sm">64%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-white">기타</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-zinc-700 rounded-full">
                  <div className="w-[82%] h-full bg-purple-500 rounded-full"></div>
                </div>
                <span className="text-white text-sm">82%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span className="text-white">교통사고</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 h-2 bg-zinc-700 rounded-full">
                  <div className="w-[78%] h-full bg-red-500 rounded-full"></div>
                </div>
                <span className="text-white text-sm">78%</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-zinc-900 rounded-lg">
            <div className="text-center">
              <span className="text-2xl font-semibold text-white">8.4</span>
              <p className="text-zinc-400 text-sm">평균 업무점수</p>
            </div>
          </div>
        </div>
      </div>

      {/* Throughput Chart */}
      <div className="bg-zinc-800 rounded-lg p-6">
        <h3 className="text-white text-lg mb-4">통계 시간 분석</h3>
        <p className="text-zinc-400 text-sm mb-6">시간대별 처리량 분석</p>
        
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={throughputData}>
              <XAxis 
                dataKey="time" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#71717a', fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#71717a', fontSize: 12 }}
              />
              <Bar 
                dataKey="value" 
                fill="#3b82f6" 
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 총 처리 건수 */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h3 className="text-white text-lg mb-2">총 처리 건수</h3>
          <div className="text-center">
            <span className="text-3xl font-semibold text-white">1,247</span>
            <p className="text-zinc-400 text-sm">건</p>
          </div>
        </div>

        {/* 오류율 */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h3 className="text-white text-lg mb-2">오류율</h3>
          <div className="text-center">
            <span className="text-3xl font-semibold text-white">0.12%</span>
            <p className="text-zinc-400 text-sm">평균</p>
          </div>
        </div>

        {/* 시스템 가동률 */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h3 className="text-white text-lg mb-2">시스템 가동률</h3>
          <div className="text-center">
            <span className="text-3xl font-semibold text-white">99.98%</span>
            <p className="text-zinc-400 text-sm">지난 30일</p>
          </div>
        </div>
      </div>

      {/* Model Performance Metrics */}
      <div className="bg-zinc-800 rounded-lg p-6">
        <h3 className="text-white text-lg mb-4">성능 지표 분석</h3>
        <p className="text-zinc-400 text-sm mb-6">각종 기계학습 모델 정확도 및 성능 평가</p>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {modelPerformanceData.map((model, index) => (
            <div key={index} className="bg-zinc-900 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-white font-medium">{model.model}</h4>
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: model.color }}></div>
              </div>
              <div className="text-2xl font-semibold text-white mb-1">
                {model.accuracy}%
              </div>
              <p className="text-zinc-400 text-xs">정확도</p>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 업무 가이드 분석 */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h3 className="text-white text-lg mb-4">업무 가이드 분석</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-zinc-300">접수 분석 분석</span>
              <span className="text-white">48%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-300">접수 사전 분석</span>
              <span className="text-white">48%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-zinc-300">손해 금액</span>
              <span className="text-white">78%</span>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-green-900 rounded-lg">
            <div className="text-center">
              <span className="text-lg font-semibold text-green-400">92.1%</span>
              <p className="text-green-300 text-sm">효과 증대율</p>
            </div>
          </div>
        </div>

        {/* 품질 우선순위 */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h3 className="text-white text-lg mb-4">품질 우선순위</h3>
          <p className="text-zinc-400 text-sm mb-4">처리 시간 및 처리 우선순위</p>
          
          <div className="text-center mb-4">
            <span className="text-2xl font-semibold text-blue-400">117.2%</span>
            <p className="text-blue-300 text-sm">개선 효율성</p>
          </div>
        </div>

        {/* 구체 우선순위 차원 */}
        <div className="bg-zinc-800 rounded-lg p-6">
          <h3 className="text-white text-lg mb-4">구체 우선순위 차원</h3>
          <p className="text-zinc-400 text-sm mb-4">서비스 품질 평가</p>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-zinc-300">품질 지표</span>
              <span className="text-white">4.3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">만족도</span>
              <span className="text-white">4.1</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">성능</span>
              <span className="text-white">4.7</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">안정성</span>
              <span className="text-white">4.7</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-300">업무성 정도</span>
              <span className="text-white">4.8</span>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-amber-900 rounded-lg">
            <div className="text-center">
              <span className="text-lg font-semibold text-amber-400">4.5/5.0</span>
              <p className="text-amber-300 text-sm">종합 평가</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}