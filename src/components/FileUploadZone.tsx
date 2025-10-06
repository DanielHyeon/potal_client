import { memo, useCallback, useState, useRef } from 'react';
import { Upload, File, X, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import { cn } from './ui/utils';
import { Button } from './ui/button';
import { Progress } from './ui/progress';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  progress: number;
  ocrStatus?: 'pending' | 'processing' | 'completed' | 'failed';
  ocrConfidence?: number;
  preview?: string;
}

interface FileUploadZoneProps {
  onFilesUpload: (files: File[]) => void;
  onFileRemove: (fileId: string) => void;
  acceptedTypes?: string[];
  maxFileSize?: number; // bytes
  maxFiles?: number;
  uploadedFiles?: UploadedFile[];
  className?: string;
  disabled?: boolean;
}

export const FileUploadZone = memo(function FileUploadZone({
  onFilesUpload,
  onFileRemove,
  acceptedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  maxFileSize = 10 * 1024 * 1024, // 10MB
  maxFiles = 20,
  uploadedFiles = [],
  className,
  disabled = false
}: FileUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = useCallback((bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }, []);

  const validateFile = useCallback((file: File) => {
    if (!acceptedTypes.includes(file.type)) {
      return `지원하지 않는 파일 형식입니다. (${file.type})`;
    }
    if (file.size > maxFileSize) {
      return `파일 크기가 너무 큽니다. 최대 ${formatFileSize(maxFileSize)}까지 가능합니다.`;
    }
    return null;
  }, [acceptedTypes, maxFileSize, formatFileSize]);

  const handleFiles = useCallback((files: FileList | File[]) => {
    const fileArray = Array.from(files);
    const validFiles: File[] = [];
    const errors: string[] = [];

    if (uploadedFiles.length + fileArray.length > maxFiles) {
      errors.push(`최대 ${maxFiles}개의 파일만 업로드할 수 있습니다.`);
      return;
    }

    fileArray.forEach(file => {
      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        validFiles.push(file);
      }
    });

    if (errors.length > 0) {
      // 실제 구현에서는 toast나 alert로 에러 표시
      console.error('파일 업로드 오류:', errors);
    }

    if (validFiles.length > 0) {
      onFilesUpload(validFiles);
    }
  }, [uploadedFiles.length, maxFiles, validateFile, onFilesUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) {
      setIsDragOver(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (disabled) return;

    const files = e.dataTransfer.files;
    handleFiles(files);
  }, [disabled, handleFiles]);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
      // Reset input
      e.target.value = '';
    }
  }, [handleFiles]);

  const handleClick = useCallback(() => {
    if (!disabled) {
      fileInputRef.current?.click();
    }
  }, [disabled]);

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return '📷';
    if (type === 'application/pdf') return '📄';
    if (type.includes('word')) return '📝';
    return '📎';
  };

  const getOCRStatusIcon = (status?: string) => {
    switch (status) {
      case 'processing':
        return <Loader2 className="w-4 h-4 animate-spin text-primary" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'failed':
        return <AlertCircle className="w-4 h-4 text-destructive" />;
      default:
        return null;
    }
  };

  const getOCRStatusText = (status?: string) => {
    switch (status) {
      case 'pending':
        return '분석 대기';
      case 'processing':
        return 'OCR 분석 중...';
      case 'completed':
        return 'OCR 완료';
      case 'failed':
        return '분석 실패';
      default:
        return '';
    }
  };

  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* 드래그 앤 드롭 영역 */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={cn(
          "relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200",
          isDragOver && "border-primary bg-primary/5 scale-102",
          !isDragOver && !disabled && "border-border hover:border-primary/50 hover:bg-accent/50",
          disabled && "opacity-50 cursor-not-allowed border-muted",
          "min-h-[200px] flex flex-col items-center justify-center"
        )}
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-label="파일 업로드 영역"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
          }
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedTypes.join(',')}
          onChange={handleFileInputChange}
          className="hidden"
          disabled={disabled}
        />

        <Upload className={cn(
          "w-12 h-12 mb-4 transition-colors",
          isDragOver ? "text-primary" : "text-muted-foreground"
        )} />

        <div className="space-y-2">
          <p className="text-base font-medium text-foreground">
            {isDragOver ? '파일을 여기에 놓으세요' : '여기에 파일을 끌어놓으세요'}
          </p>
          <p className="text-sm text-muted-foreground">
            또는 <span className="text-primary font-medium">클릭하여 파일 선택</span>
          </p>
          <p className="text-xs text-muted-foreground">
            지원 형식: PDF, JPG, PNG, DOC, DOCX (최대 {formatFileSize(maxFileSize)})
          </p>
        </div>
      </div>

      {/* 업로드된 파일 목록 */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-medium text-foreground">업로드된 파일</h3>
          <div className="space-y-2 max-h-60 overflow-y-auto">
            {uploadedFiles.map((file) => (
              <div
                key={file.id}
                className="flex items-center p-3 bg-card border border-border rounded-lg hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center flex-1 min-w-0">
                  <span className="text-lg mr-3">{getFileIcon(file.type)}</span>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground truncate">
                        {file.name}
                      </p>
                      <span className="text-xs text-muted-foreground ml-2">
                        {formatFileSize(file.size)}
                      </span>
                    </div>

                    {/* 업로드 진행률 */}
                    {file.status === 'uploading' && (
                      <div className="mt-2">
                        <Progress value={file.progress} className="h-1" />
                        <p className="text-xs text-muted-foreground mt-1">
                          업로드 중... {file.progress}%
                        </p>
                      </div>
                    )}

                    {/* OCR 상태 */}
                    {file.ocrStatus && (
                      <div className="flex items-center mt-2 space-x-2">
                        {getOCRStatusIcon(file.ocrStatus)}
                        <span className="text-xs text-muted-foreground">
                          {getOCRStatusText(file.ocrStatus)}
                        </span>
                        {file.ocrStatus === 'completed' && file.ocrConfidence && (
                          <span className="text-xs text-success">
                            (신뢰도: {Math.round(file.ocrConfidence * 100)}%)
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* 삭제 버튼 */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFileRemove(file.id);
                  }}
                  className="ml-2 h-8 w-8 p-0 hover:bg-destructive/10 hover:text-destructive"
                  aria-label={`${file.name} 삭제`}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 파일 업로드 한계 표시 */}
      {uploadedFiles.length > 0 && (
        <p className="text-xs text-muted-foreground text-center">
          {uploadedFiles.length} / {maxFiles} 파일 업로드됨
        </p>
      )}
    </div>
  );
});