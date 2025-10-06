import { useState, useRef, useCallback } from 'react';
import { ResponsiveCard } from './ResponsiveCard';
import { ProgressStepper } from './ProgressStepper';
import { FileUploadZone } from './FileUploadZone';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  Upload, FileText, Camera, MapPin, Calendar, User, Phone, Mail, 
  CreditCard, Shield, AlertTriangle, CheckCircle, Brain, Zap,
  Clock, DollarSign, Building, Car, Home as HomeIcon, Heart,
  Plus, X, Eye, Download, Scan, Mic, MicOff, Image
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const insuranceTypes = [
  { id: 'auto', label: '자동차보험', icon: Car, color: 'bg-blue-100 text-blue-800' },
  { id: 'fire', label: '화재보험', icon: HomeIcon, color: 'bg-red-100 text-red-800' },
  { id: 'health', label: '상해보험', icon: Heart, color: 'bg-green-100 text-green-800' },
  { id: 'theft', label: '도난보험', icon: Shield, color: 'bg-purple-100 text-purple-800' },
  { id: 'property', label: '재산보험', icon: Building, color: 'bg-orange-100 text-orange-800' }
];

const urgencyLevels = [
  { value: 'low', label: '일반', color: 'bg-gray-100 text-gray-800' },
  { value: 'medium', label: '보통', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'high', label: '긴급', color: 'bg-orange-100 text-orange-800' },
  { value: 'critical', label: '매우긴급', color: 'bg-red-100 text-red-800' }
];

const documentTypes = [
  { id: 'incident_report', label: '사고접수서', required: true },
  { id: 'id_copy', label: '신분증 사본', required: true },
  { id: 'medical_certificate', label: '의료진단서', required: false },
  { id: 'repair_estimate', label: '수리견적서', required: false },
  { id: 'police_report', label: '사고확인원', required: false },
  { id: 'photos', label: '현장사진', required: false },
  { id: 'witness_statement', label: '목격자 진술서', required: false }
];

export function CaseIntakePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    caseType: '',
    urgency: '',
    customerInfo: {
      name: '',
      phone: '',
      email: '',
      address: '',
      idNumber: ''
    },
    incidentInfo: {
      date: '',
      time: '',
      location: '',
      description: '',
      estimatedAmount: '',
      witnesses: []
    },
    documents: [],
    aiAnalysis: null
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isRecording, setIsRecording] = useState(false);
  const [aiProcessing, setAiProcessing] = useState(false);
  const fileInputRef = useRef(null);

  // 진행 단계 정의
  const steps = [
    {
      id: 'basic',
      title: '기본 정보',
      description: '보험 유형 및 긴급도',
      status: currentStep > 0 ? 'completed' : currentStep === 0 ? 'current' : 'pending'
    },
    {
      id: 'customer',
      title: '고객 정보',
      description: '고객 기본 정보',
      status: currentStep > 1 ? 'completed' : currentStep === 1 ? 'current' : 'pending'
    },
    {
      id: 'incident',
      title: '사고 정보',
      description: '사고 경위 및 상세',
      status: currentStep > 2 ? 'completed' : currentStep === 2 ? 'current' : 'pending'
    },
    {
      id: 'documents',
      title: '서류 업로드',
      description: '증빙 서류 제출',
      status: currentStep > 3 ? 'completed' : currentStep === 3 ? 'current' : 'pending'
    }
  ];

  const totalSteps = steps.length;

  const handleFileUpload = useCallback((files) => {
    const newFiles = Array.from(files).map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploading',
      progress: 0,
      ocrStatus: 'pending'
    }));
    
    setUploadedFiles(prev => [...prev, ...newFiles]);
    
    // 파일 업로드 및 OCR 처리 시뮬레이션
    newFiles.forEach(fileObj => {
      // 업로드 진행률 시뮬레이션
      let progress = 0;
      const uploadInterval = setInterval(() => {
        progress += 20;
        setUploadedFiles(prev => 
          prev.map(f => 
            f.id === fileObj.id 
              ? { ...f, progress: Math.min(progress, 100) }
              : f
          )
        );
        
        if (progress >= 100) {
          clearInterval(uploadInterval);
          // 업로드 완료 후 OCR 처리 시작
          setUploadedFiles(prev => 
            prev.map(f => 
              f.id === fileObj.id 
                ? { ...f, status: 'processing', ocrStatus: 'processing' }
                : f
            )
          );
          
          // OCR 처리 시뮬레이션
          setTimeout(() => {
            setUploadedFiles(prev => 
              prev.map(f => 
                f.id === fileObj.id 
                  ? { 
                      ...f, 
                      status: 'completed', 
                      ocrStatus: 'completed',
                      ocrConfidence: 0.85 + Math.random() * 0.15 // 85-100% 신뢰도
                    }
                  : f
              )
            );
          }, 2000 + Math.random() * 2000); // 2-4초
        }
      }, 200);
    });
    
    toast.success(`${files.length}개 파일이 업로드되었습니다.`);
  }, []);

  const removeFile = useCallback((fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  }, []);

  const handleVoiceRecording = () => {
    if (isRecording) {
      setIsRecording(false);
      toast.success('음성 녹음이 완료되었습니다.');
    } else {
      setIsRecording(true);
      toast.info('음성 녹음을 시작합니다...');
    }
  };

  const triggerAIAnalysis = () => {
    setAiProcessing(true);
    
    setTimeout(() => {
      setFormData(prev => ({
        ...prev,
        aiAnalysis: {
          riskScore: 23,
          fraudProbability: 8.5,
          estimatedProcessingTime: 2.3,
          recommendedAction: 'auto_approve',
          confidence: 94.2,
          insights: [
            '고객 이력이 양호합니다',
            '사고 패턴이 일반적입니다',
            '제출 서류가 완전합니다',
            '자동 승인을 권장합니다'
          ]
        }
      }));
      setAiProcessing(false);
      toast.success('AI 분석이 완료되었습니다!');
    }, 3000);
  };

  const handleSubmit = () => {
    const caseId = `CASE-${new Date().getFullYear()}-${String(Date.now()).slice(-6)}`;
    toast.success(`케이스 ${caseId}가 성공적으로 접수되었습니다!`);
    
    // 폼 초기화
    setCurrentStep(0);
    setFormData({
      caseType: '',
      urgency: '',
      customerInfo: {
        name: '',
        phone: '',
        email: '',
        address: '',
        idNumber: ''
      },
      incidentInfo: {
        date: '',
        time: '',
        location: '',
        description: '',
        estimatedAmount: '',
        witnesses: []
      },
      documents: [],
      aiAnalysis: null
    });
    setUploadedFiles([]);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">보험 유형 선택</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {insuranceTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setFormData(prev => ({ ...prev, caseType: type.id }))}
                      className={`p-4 border-2 rounded-lg transition-all ${
                        formData.caseType === type.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex flex-col items-center space-y-2">
                        <Icon className="w-8 h-8 text-primary" />
                        <span className="font-medium">{type.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">긴급도 설정</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {urgencyLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setFormData(prev => ({ ...prev, urgency: level.value }))}
                    className={`p-3 border-2 rounded-lg text-center transition-all ${
                      formData.urgency === level.value
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <Badge className={level.color}>{level.label}</Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold mb-4">고객 정보</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">고객명 *</label>
                <Input
                  value={formData.customerInfo.name}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    customerInfo: { ...prev.customerInfo, name: e.target.value }
                  }))}
                  placeholder="이름을 입력하세요"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">연락처 *</label>
                <Input
                  value={formData.customerInfo.phone}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    customerInfo: { ...prev.customerInfo, phone: e.target.value }
                  }))}
                  placeholder="010-0000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">이메일</label>
                <Input
                  type="email"
                  value={formData.customerInfo.email}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    customerInfo: { ...prev.customerInfo, email: e.target.value }
                  }))}
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">주민등록번호 *</label>
                <Input
                  value={formData.customerInfo.idNumber}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    customerInfo: { ...prev.customerInfo, idNumber: e.target.value }
                  }))}
                  placeholder="000000-0000000"
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium mb-2">주소</label>
                <Input
                  value={formData.customerInfo.address}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    customerInfo: { ...prev.customerInfo, address: e.target.value }
                  }))}
                  placeholder="주소를 입력하세요"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold mb-4">사고 정보</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">사고 날짜 *</label>
                <Input
                  type="date"
                  value={formData.incidentInfo.date}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    incidentInfo: { ...prev.incidentInfo, date: e.target.value }
                  }))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">사고 시간</label>
                <Input
                  type="time"
                  value={formData.incidentInfo.time}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    incidentInfo: { ...prev.incidentInfo, time: e.target.value }
                  }))}
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium mb-2">사고 장소 *</label>
                <Input
                  value={formData.incidentInfo.location}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    incidentInfo: { ...prev.incidentInfo, location: e.target.value }
                  }))}
                  placeholder="사고가 발생한 장소를 입력하세요"
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-sm font-medium mb-2">예상 손해액</label>
                <Input
                  value={formData.incidentInfo.estimatedAmount}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    incidentInfo: { ...prev.incidentInfo, estimatedAmount: e.target.value }
                  }))}
                  placeholder="예상 손해액을 입력하세요 (예: 1,500,000)"
                />
              </div>
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="block text-sm font-medium">사고 경위 *</label>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleVoiceRecording}
                    className={isRecording ? 'bg-red-50 border-red-200' : ''}
                  >
                    {isRecording ? <MicOff className="w-4 h-4 mr-2" /> : <Mic className="w-4 h-4 mr-2" />}
                    {isRecording ? '녹음 중지' : '음성 입력'}
                  </Button>
                </div>
                <Textarea
                  value={formData.incidentInfo.description}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    incidentInfo: { ...prev.incidentInfo, description: e.target.value }
                  }))}
                  placeholder="사고 경위를 상세히 설명해주세요..."
                  className="min-h-24"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">서류 업로드</h3>
              
              <FileUploadZone
                onFilesUpload={handleFileUpload}
                onFileRemove={removeFile}
                uploadedFiles={uploadedFiles}
                acceptedTypes={['application/pdf', 'image/jpeg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']}
                maxFileSize={10 * 1024 * 1024} // 10MB
                maxFiles={20}
              />

              {/* 필수 서류 체크리스트 */}
              <div className="mt-6">
                <h4 className="font-medium mb-3">서류 체크리스트</h4>
                <div className="space-y-2">
                  {documentTypes.map((doc) => {
                    const isUploaded = uploadedFiles.some(file => 
                      file.name.toLowerCase().includes(doc.id.replace('_', ''))
                    );
                    
                    return (
                      <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="w-4 h-4" />
                          <span className="text-sm font-medium">{doc.label}</span>
                          {doc.required && <Badge variant="destructive" className="text-xs">필수</Badge>}
                        </div>
                        <div className="flex items-center gap-2">
                          {isUploaded ? (
                            <CheckCircle className="w-4 h-4 text-success" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-border" />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* AI 분석 섹션 */}
            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">AI 자동 분석</h3>
                <Button 
                  onClick={triggerAIAnalysis}
                  disabled={aiProcessing}
                  className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700"
                >
                  {aiProcessing ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      분석 중...
                    </>
                  ) : (
                    <>
                      <Brain className="w-4 h-4 mr-2" />
                      AI 분석 시작
                    </>
                  )}
                </Button>
              </div>

              {formData.aiAnalysis && (
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-lg p-4">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{formData.aiAnalysis.riskScore}%</div>
                      <div className="text-xs text-muted-foreground">위험도</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">{formData.aiAnalysis.confidence}%</div>
                      <div className="text-xs text-muted-foreground">신뢰도</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">{formData.aiAnalysis.estimatedProcessingTime}일</div>
                      <div className="text-xs text-muted-foreground">예상 처리시간</div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <Badge className={
                      formData.aiAnalysis.recommendedAction === 'auto_approve'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }>
                      {formData.aiAnalysis.recommendedAction === 'auto_approve' ? '자동 승인 권장' : '수동 검토 필요'}
                    </Badge>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2">AI 인사이트</h5>
                    <ul className="space-y-1">
                      {formData.aiAnalysis.insights.map((insight, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="w-3 h-3 text-green-500" />
                          <span>{insight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 bg-background">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">케이스 접수</h1>
          <p className="text-muted-foreground">AI 기반 자동화 케이스 접수 시스템</p>
        </div>
        <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
          <Zap className="w-3 h-3 mr-1" />
          AI 자동 분석 지원
        </Badge>
      </div>

      {/* Progress Stepper */}
      <Card>
        <CardContent className="p-6">
          <ProgressStepper
            steps={steps}
            currentStep={currentStep}
            onStepClick={(stepIndex) => {
              // 완료된 단계만 클릭 가능
              if (stepIndex <= currentStep) {
                setCurrentStep(stepIndex);
              }
            }}
          />
        </CardContent>
      </Card>

      {/* Main Form */}
      <Card>
        <CardContent className="p-6">
          {renderStepContent()}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
          disabled={currentStep === 0}
        >
          이전
        </Button>
        
        <div className="flex gap-2">
          {currentStep < totalSteps - 1 ? (
            <Button
              onClick={() => setCurrentStep(prev => Math.min(totalSteps - 1, prev + 1))}
              disabled={
                (currentStep === 0 && (!formData.caseType || !formData.urgency)) ||
                (currentStep === 1 && (!formData.customerInfo.name || !formData.customerInfo.phone)) ||
                (currentStep === 2 && (!formData.incidentInfo.date || !formData.incidentInfo.location))
              }
            >
              다음
            </Button>
          ) : (
            <Button
              onClick={handleSubmit}
              className="bg-primary hover:bg-primary-hover text-primary-foreground"
              disabled={!formData.incidentInfo.description || uploadedFiles.length === 0}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              접수 완료
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}