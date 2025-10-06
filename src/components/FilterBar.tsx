import { memo, useState, useCallback } from 'react';
import { Search, Filter, Download, Calendar, MapPin, Package, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Badge } from './ui/badge';
import { Calendar as CalendarComponent } from './ui/calendar';
import { cn } from './ui/utils';

interface DateRange {
  start: Date | null;
  end: Date | null;
  preset?: string;
}

interface FilterOption {
  id: string;
  label: string;
  value: string;
  count?: number;
}

interface FilterBarProps {
  onSearch?: (query: string) => void;
  onDateRangeChange?: (dateRange: DateRange) => void;
  onRegionChange?: (regions: string[]) => void;
  onProductChange?: (products: string[]) => void;
  onFilterChange?: (filters: Record<string, any>) => void;
  onExport?: () => void;
  searchPlaceholder?: string;
  showExport?: boolean;
  regions?: FilterOption[];
  products?: FilterOption[];
  className?: string;
  disabled?: boolean;
}

const datePresets = [
  { id: 'today', label: '오늘', value: 'today' },
  { id: '7days', label: '최근 7일', value: '7days' },
  { id: '30days', label: '최근 30일', value: '30days' },
  { id: '3months', label: '최근 3개월', value: '3months' },
  { id: '1year', label: '최근 1년', value: '1year' },
  { id: 'custom', label: '사용자 지정', value: 'custom' }
];

export const FilterBar = memo(function FilterBar({
  onSearch,
  onDateRangeChange,
  onRegionChange,
  onProductChange,
  onFilterChange,
  onExport,
  searchPlaceholder = "검색어를 입력하세요",
  showExport = true,
  regions = [],
  products = [],
  className,
  disabled = false
}: FilterBarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [dateRange, setDateRange] = useState<DateRange>({ start: null, end: null });
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [showCustomDateRange, setShowCustomDateRange] = useState(false);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
    onSearch?.(value);
  }, [onSearch]);

  const handleDatePresetChange = useCallback((preset: string) => {
    let newDateRange: DateRange = { start: null, end: null, preset };

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    switch (preset) {
      case 'today':
        newDateRange = { start: today, end: today, preset };
        break;
      case '7days':
        newDateRange = { 
          start: new Date(today.getTime() - 6 * 24 * 60 * 60 * 1000), 
          end: today, 
          preset 
        };
        break;
      case '30days':
        newDateRange = { 
          start: new Date(today.getTime() - 29 * 24 * 60 * 60 * 1000), 
          end: today, 
          preset 
        };
        break;
      case '3months':
        newDateRange = { 
          start: new Date(today.getFullYear(), today.getMonth() - 3, today.getDate()), 
          end: today, 
          preset 
        };
        break;
      case '1year':
        newDateRange = { 
          start: new Date(today.getFullYear() - 1, today.getMonth(), today.getDate()), 
          end: today, 
          preset 
        };
        break;
      case 'custom':
        setShowCustomDateRange(true);
        return;
    }

    setDateRange(newDateRange);
    onDateRangeChange?.(newDateRange);
    setIsDatePickerOpen(false);
  }, [onDateRangeChange]);

  const handleCustomDateSelect = useCallback((date: Date | undefined) => {
    if (!date) return;

    if (!dateRange.start || (dateRange.start && dateRange.end)) {
      // 시작 날짜 설정
      const newDateRange = { start: date, end: null, preset: 'custom' };
      setDateRange(newDateRange);
    } else {
      // 종료 날짜 설정
      const start = dateRange.start;
      const end = date;
      const newDateRange = { 
        start: start < end ? start : end, 
        end: start < end ? end : start, 
        preset: 'custom' 
      };
      setDateRange(newDateRange);
      onDateRangeChange?.(newDateRange);
      setIsDatePickerOpen(false);
      setShowCustomDateRange(false);
    }
  }, [dateRange, onDateRangeChange]);

  const handleRegionToggle = useCallback((regionId: string) => {
    const newSelectedRegions = selectedRegions.includes(regionId)
      ? selectedRegions.filter(id => id !== regionId)
      : [...selectedRegions, regionId];
    
    setSelectedRegions(newSelectedRegions);
    onRegionChange?.(newSelectedRegions);
  }, [selectedRegions, onRegionChange]);

  const handleProductToggle = useCallback((productId: string) => {
    const newSelectedProducts = selectedProducts.includes(productId)
      ? selectedProducts.filter(id => id !== productId)
      : [...selectedProducts, productId];
    
    setSelectedProducts(newSelectedProducts);
    onProductChange?.(newSelectedProducts);
  }, [selectedProducts, onProductChange]);

  const clearAllFilters = useCallback(() => {
    setSearchQuery('');
    setDateRange({ start: null, end: null });
    setSelectedRegions([]);
    setSelectedProducts([]);
    
    onSearch?.('');
    onDateRangeChange?.({ start: null, end: null });
    onRegionChange?.([]);
    onProductChange?.([]);
  }, [onSearch, onDateRangeChange, onRegionChange, onProductChange]);

  const formatDateRange = (range: DateRange) => {
    if (range.preset && range.preset !== 'custom') {
      return datePresets.find(p => p.value === range.preset)?.label || '';
    }
    if (range.start && range.end) {
      return `${range.start.toLocaleDateString()} - ${range.end.toLocaleDateString()}`;
    }
    if (range.start) {
      return `${range.start.toLocaleDateString()} -`;
    }
    return '기간 선택';
  };

  const activeFiltersCount = selectedRegions.length + selectedProducts.length + 
    (dateRange.start || dateRange.end ? 1 : 0) + 
    (searchQuery ? 1 : 0);

  return (
    <div className={cn("w-full space-y-4", className)}>
      {/* 메인 필터 바 */}
      <div className="flex flex-col sm:flex-row gap-3 p-4 bg-card border border-border rounded-lg">
        {/* 검색 필드 */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="pl-10"
            disabled={disabled}
          />
        </div>

        {/* 기간 선택 */}
        <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className="w-full sm:w-auto justify-start"
              disabled={disabled}
            >
              <Calendar className="w-4 h-4 mr-2" />
              {formatDateRange(dateRange)}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <div className="p-3 space-y-2">
              {!showCustomDateRange ? (
                <>
                  <div className="text-sm font-medium text-foreground mb-2">기간 선택</div>
                  {datePresets.map(preset => (
                    <Button
                      key={preset.id}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => handleDatePresetChange(preset.value)}
                    >
                      {preset.label}
                    </Button>
                  ))}
                </>
              ) : (
                <div className="space-y-2">
                  <div className="text-sm font-medium text-foreground">
                    {!dateRange.start ? '시작 날짜를 선택하세요' : 
                     !dateRange.end ? '종료 날짜를 선택하세요' : '날짜 범위'}
                  </div>
                  <CalendarComponent
                    mode="single"
                    onSelect={handleCustomDateSelect}
                    disabled={(date) => date > new Date()}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCustomDateRange(false)}
                    className="w-full"
                  >
                    뒤로가기
                  </Button>
                </div>
              )}
            </div>
          </PopoverContent>
        </Popover>

        {/* 지역 필터 */}
        {regions.length > 0 && (
          <Select>
            <SelectTrigger className="w-full sm:w-40" disabled={disabled}>
              <MapPin className="w-4 h-4 mr-2" />
              <SelectValue placeholder="지역 선택" />
            </SelectTrigger>
            <SelectContent>
              {regions.map(region => (
                <div
                  key={region.id}
                  className="flex items-center space-x-2 px-2 py-1 hover:bg-accent cursor-pointer"
                  onClick={() => handleRegionToggle(region.id)}
                >
                  <input
                    type="checkbox"
                    checked={selectedRegions.includes(region.id)}
                    onChange={() => {}}
                    className="w-4 h-4"
                  />
                  <span className="flex-1">{region.label}</span>
                  {region.count && (
                    <span className="text-xs text-muted-foreground">({region.count})</span>
                  )}
                </div>
              ))}
            </SelectContent>
          </Select>
        )}

        {/* 상품 필터 */}
        {products.length > 0 && (
          <Select>
            <SelectTrigger className="w-full sm:w-40" disabled={disabled}>
              <Package className="w-4 h-4 mr-2" />
              <SelectValue placeholder="상품 선택" />
            </SelectTrigger>
            <SelectContent>
              {products.map(product => (
                <div
                  key={product.id}
                  className="flex items-center space-x-2 px-2 py-1 hover:bg-accent cursor-pointer"
                  onClick={() => handleProductToggle(product.id)}
                >
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.id)}
                    onChange={() => {}}
                    className="w-4 h-4"
                  />
                  <span className="flex-1">{product.label}</span>
                  {product.count && (
                    <span className="text-xs text-muted-foreground">({product.count})</span>
                  )}
                </div>
              ))}
            </SelectContent>
          </Select>
        )}

        {/* 필터 및 내보내기 버튼 */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={clearAllFilters}
            disabled={disabled || activeFiltersCount === 0}
            className="relative"
          >
            <Filter className="w-4 h-4 mr-2" />
            필터
            {activeFiltersCount > 0 && (
              <Badge variant="destructive" className="ml-2 h-5 w-5 p-0 text-xs">
                {activeFiltersCount}
              </Badge>
            )}
          </Button>

          {showExport && (
            <Button
              variant="outline"
              size="sm"
              onClick={onExport}
              disabled={disabled}
            >
              <Download className="w-4 h-4 mr-2" />
              내보내기
            </Button>
          )}
        </div>
      </div>

      {/* 활성 필터 표시 */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {searchQuery && (
            <Badge variant="secondary" className="flex items-center gap-1">
              검색: {searchQuery}
              <X 
                className="w-3 h-3 cursor-pointer hover:bg-destructive/20 rounded" 
                onClick={() => handleSearchChange('')}
              />
            </Badge>
          )}
          
          {(dateRange.start || dateRange.end) && (
            <Badge variant="secondary" className="flex items-center gap-1">
              기간: {formatDateRange(dateRange)}
              <X 
                className="w-3 h-3 cursor-pointer hover:bg-destructive/20 rounded" 
                onClick={() => {
                  setDateRange({ start: null, end: null });
                  onDateRangeChange?.({ start: null, end: null });
                }}
              />
            </Badge>
          )}

          {selectedRegions.map(regionId => {
            const region = regions.find(r => r.id === regionId);
            return region ? (
              <Badge key={regionId} variant="secondary" className="flex items-center gap-1">
                지역: {region.label}
                <X 
                  className="w-3 h-3 cursor-pointer hover:bg-destructive/20 rounded" 
                  onClick={() => handleRegionToggle(regionId)}
                />
              </Badge>
            ) : null;
          })}

          {selectedProducts.map(productId => {
            const product = products.find(p => p.id === productId);
            return product ? (
              <Badge key={productId} variant="secondary" className="flex items-center gap-1">
                상품: {product.label}
                <X 
                  className="w-3 h-3 cursor-pointer hover:bg-destructive/20 rounded" 
                  onClick={() => handleProductToggle(productId)}
                />
              </Badge>
            ) : null;
          })}
        </div>
      )}
    </div>
  );
});