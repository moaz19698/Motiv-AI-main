import { Button } from "@/components/ui/button";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/i18n";

const CTASection = () => {
  const { t, isRTL } = useLanguage();
  const [showSalesModal, setShowSalesModal] = useState(false);

  return (
    <section>

      {/* Sales Team Modal */}
      {showSalesModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-xl shadow-xl w-full max-w-md">
            <div className="p-6 flex justify-between items-center border-b border-border">
              <h3 className="text-xl font-semibold">{t("landing.cta.salesModal.title")}</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowSalesModal(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="p-6">
              <form className="space-y-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">{t("landing.cta.salesModal.name")}</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">{t("landing.cta.salesModal.email")}</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">{t("landing.cta.salesModal.message")}</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                  ></textarea>
                </div>
                <div className={`pt-4 flex justify-end space-x-4 ${isRTL ? "space-x-reverse" : ""}`}>
                  <Button 
                    type="button" 
                    variant="default"
                    className="flex items-center"
                    onClick={() => {
                      alert(t("landing.cta.salesModal.successAlert"));
                      setShowSalesModal(false);
                    }}
                  >
                    <MessageCircle className={`${isRTL ? "ml-2" : "mr-2"} h-4 w-4`} />
                    {t("landing.cta.salesModal.send")}
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowSalesModal(false)}
                  >
                    {t("landing.cta.salesModal.cancel")}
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