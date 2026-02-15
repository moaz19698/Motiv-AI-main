import { useState, useEffect } from 'react';

/**
 * هوك لتحديد ما إذا كان حجم الشاشة يطابق استعلام الوسائط المحدد
 * @param query استعلام الوسائط للتحقق منه (مثل "(max-width: 768px)")
 * @returns قيمة منطقية تشير إلى ما إذا كان استعلام الوسائط مطابقًا
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    // تحقق من دعم المتصفح لـ matchMedia
    const mediaQuery = window.matchMedia(query);
    
    // تعيين الحالة الأولية
    setMatches(mediaQuery.matches);

    // إنشاء مستمع للتغييرات
    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // إضافة مستمع الحدث
    mediaQuery.addEventListener('change', handleChange);

    // تنظيف المستمع عند إلغاء تحميل المكون
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, [query]);

  return matches;
}