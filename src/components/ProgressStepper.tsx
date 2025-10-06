import { memo } from 'react';
import { Check, Circle } from 'lucide-react';
import { cn } from './ui/utils';

interface Step {
  id: string;
  title: string;
  description?: string;
  status: 'completed' | 'current' | 'pending';
}

interface ProgressStepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  className?: string;
}

export const ProgressStepper = memo(function ProgressStepper({
  steps,
  currentStep,
  onStepClick,
  className
}: ProgressStepperProps) {
  return (
    <div className={cn("w-full", className)}>
      <nav aria-label="진행 단계" className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = step.status === 'completed' || index < currentStep;
          const isCurrent = step.status === 'current' || index === currentStep;
          const isPending = step.status === 'pending' || index > currentStep;
          const isClickable = onStepClick && (isCompleted || isCurrent);

          return (
            <div key={step.id} className="flex items-center flex-1">
              {/* 단계 원형 표시 */}
              <div className="relative flex items-center">
                <button
                  type="button"
                  onClick={() => isClickable && onStepClick(index)}
                  disabled={!isClickable}
                  className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all duration-200",
                    isCompleted && "bg-success text-success-foreground border-success hover:bg-success/90",
                    isCurrent && "bg-primary text-primary-foreground border-primary",
                    isPending && "bg-background text-muted-foreground border-border",
                    isClickable && "cursor-pointer hover:scale-105",
                    !isClickable && "cursor-default"
                  )}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`${step.title}${isCompleted ? ' (완료됨)' : isCurrent ? ' (현재)' : ' (대기중)'}`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <span className="text-sm font-medium">{index + 1}</span>
                  )}
                </button>

                {/* 단계 정보 */}
                <div className="ml-3 min-w-0 hidden sm:block">
                  <p className={cn(
                    "text-sm font-medium",
                    isCompleted && "text-success",
                    isCurrent && "text-primary",
                    isPending && "text-muted-foreground"
                  )}>
                    {step.title}
                  </p>
                  {step.description && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {step.description}
                    </p>
                  )}
                </div>
              </div>

              {/* 연결선 */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-4">
                  <div className={cn(
                    "h-0.5 transition-colors duration-200",
                    isCompleted ? "bg-success" : "bg-border"
                  )} />
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* 모바일용 단계 정보 */}
      <div className="mt-4 sm:hidden">
        <div className="text-center">
          <p className="text-sm font-medium text-foreground">
            {steps[currentStep]?.title}
          </p>
          {steps[currentStep]?.description && (
            <p className="text-xs text-muted-foreground mt-1">
              {steps[currentStep].description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
});