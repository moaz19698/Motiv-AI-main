import { Button } from "@/components/ui/button";
import { ArrowLeft, CheckCircle, MessageCircle, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const CTASection = () => {
  const [showSalesModal, setShowSalesModal] = useState(false);
  const benefits = [
    "تجربة مجانية كاملة لمدة ١٤ يوم",
    "إعداد سريع في أقل من دقيقتين", 
    "دعم فني ٢٤/٧ باللغة العربية",
    "ضمان استرداد المال لمدة ٣٠ يوم"
  ];

  return (
    <section>

      {/* Sales Team Modal */}
      {showSalesModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-xl w-full max-w-md">
            <div className="p-6 flex justify-between items-center border-b border-border">
              <h3 className="text-xl font-semibold">تواصل مع فريق المبيعات</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowSalesModal(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="p-6">
              <form className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">الاسم</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">البريد الإلكتروني</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">الرسالة</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  ></textarea>
                </div>
                <div className="pt-4 flex justify-end space-x-4 space-x-reverse">
                  <Button 
                    type="button" 
                    variant="default"
                    className="flex items-center"
                    onClick={() => {
                      alert('تم إرسال رسالتك بنجاح! سيتواصل معك فريق المبيعات قريباً.');
                      setShowSalesModal(false);
                    }}
                  >
                    <MessageCircle className="ml-2 h-4 w-4" />
                    إرسال
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowSalesModal(false)}
                  >
                    إلغاء
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CTASection;