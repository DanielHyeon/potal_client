import { memo, useState, useRef, useCallback } from 'react';
import { Camera, Upload, X, User } from 'lucide-react';
import { cn } from './ui/utils';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { toast } from 'sonner';

interface AvatarUploadProps {
  currentAvatar?: string;
  userName?: string;
  onAvatarChange: (file: File | null) => void;
  onAvatarRemove?: () => void;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  editable?: boolean;
  className?: string;
  maxFileSize?: number; // bytes
  acceptedTypes?: string[];
}

const sizeMap = {
  sm: { wrapper: 'w-12 h-12', avatar: 'w-12 h-12', icon: 'w-3 h-3', button: 'w-6 h-6' },
  md: { wrapper: 'w-16 h-16', avatar: 'w-16 h-16', icon: 'w-4 h-4', button: 'w-8 h-8' },
  lg: { wrapper: 'w-20 h-20', avatar: 'w-20 h-20', icon: 'w-5 h-5', button: 'w-10 h-10' },
  xl: { wrapper: 'w-24 h-24', avatar: 'w-24 h-24', icon: 'w-6 h-6', button: 'w-12 h-12' }
};

export const AvatarUpload = memo(function AvatarUpload({
  currentAvatar,
  userName = 'User',
  onAvatarChange,
  onAvatarRemove,
  size = 'lg',
  editable = true,
  className,
  maxFileSize = 5 * 1024 * 1024, // 5MB
  acceptedTypes = ['image/jpeg', 'image/png', 'image/gif']
}: AvatarUploadProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sizes = sizeMap[size];

  const getInitials = useCallback((name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }, []);

  const validateFile = useCallback((file: File) => {
    if (!acceptedTypes.includes(file.type)) {
      toast.error(`지원하지 않는 파일 형식입니다. (${file.type})`);
      return false;
    }
    
    if (file.size > maxFileSize) {
      const maxSizeMB = Math.round(maxFileSize / (1024 * 1024));
      toast.error(`파일 크기가 너무 큽니다. 최대 ${maxSizeMB}MB까지 가능합니다.`);
      return false;
    }

    return true;
  }, [acceptedTypes, maxFileSize]);

  const handleFileSelect = useCallback((file: File) => {
    if (!validateFile(file)) return;

    // 이미지 미리보기 생성
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreviewUrl(result);
    };
    reader.readAsDataURL(file);

    onAvatarChange(file);
    setIsDialogOpen(false);
    
    toast.success('프로필 이미지가 업데이트되었습니다.');
  }, [validateFile, onAvatarChange]);

  const handleFileInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
    // Reset input
    e.target.value = '';
  }, [handleFileSelect]);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  }, [handleFileSelect]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const handleRemoveAvatar = useCallback(() => {
    setPreviewUrl(null);
    onAvatarRemove?.();
    onAvatarChange(null);
    setIsDialogOpen(false);
    toast.success('프로필 이미지가 제거되었습니다.');
  }, [onAvatarChange, onAvatarRemove]);

  const triggerFileInput = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const displayAvatar = previewUrl || currentAvatar;

  return (
    <div className={cn("relative inline-block", className)}>
      <div
        className={cn(
          "relative group",
          sizes.wrapper,
          editable && "cursor-pointer"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Avatar className={cn(sizes.avatar, "border-2 border-border")}>
          <AvatarImage 
            src={displayAvatar} 
            alt={`${userName}의 프로필 이미지`}
            className="object-cover"
          />
          <AvatarFallback className="text-lg font-semibold bg-primary/10 text-primary">
            {getInitials(userName)}
          </AvatarFallback>
        </Avatar>

        {editable && (
          <>
            {/* 호버 오버레이 */}
            {isHovered && (
              <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center transition-opacity">
                <Camera className="w-6 h-6 text-white" />
              </div>
            )}

            {/* 편집 버튼 */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  variant="outline"
                  className={cn(
                    "absolute -bottom-1 -right-1 rounded-full p-0",
                    sizes.button
                  )}
                  aria-label="프로필 이미지 편집"
                >
                  <Camera className={sizes.icon} />
                </Button>
              </DialogTrigger>
              
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>프로필 이미지 변경</DialogTitle>
                </DialogHeader>
                
                <div className="space-y-4">
                  {/* 현재 이미지 미리보기 */}
                  <div className="flex justify-center">
                    <Avatar className="w-24 h-24 border-2 border-border">
                      <AvatarImage 
                        src={displayAvatar} 
                        alt="미리보기"
                        className="object-cover"
                      />
                      <AvatarFallback className="text-2xl font-semibold bg-primary/10 text-primary">
                        {getInitials(userName)}
                      </AvatarFallback>
                    </Avatar>
                  </div>

                  {/* 파일 업로드 영역 */}
                  <div
                    className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer"
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onClick={triggerFileInput}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept={acceptedTypes.join(',')}
                      onChange={handleFileInputChange}
                      className="hidden"
                    />
                    
                    <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-foreground">
                      이미지를 드래그하거나 클릭하여 선택
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, PNG, GIF (최대 {Math.round(maxFileSize / (1024 * 1024))}MB)
                    </p>
                  </div>

                  {/* 액션 버튼 */}
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={triggerFileInput}
                      className="flex-1"
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      파일 선택
                    </Button>
                    
                    {displayAvatar && (
                      <Button
                        variant="outline"
                        onClick={handleRemoveAvatar}
                        className="flex-1 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <X className="w-4 h-4 mr-2" />
                        제거
                      </Button>
                    )}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </>
        )}
      </div>
    </div>
  );
});