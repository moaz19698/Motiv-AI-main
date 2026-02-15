/**
 * وظيفة مساعدة لمعالجة الأخطاء في وظائف Express غير المتزامنة
 * تلتقط أي أخطاء وتمررها إلى middleware التالي
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;