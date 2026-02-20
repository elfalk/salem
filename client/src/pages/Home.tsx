import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button3D } from "@/components/Button3D";
import { Section } from "@/components/Section";
import { ContactModal } from "@/components/ContactModal";
import { ArrowLeft, BarChart3, Target, ShieldCheck, Zap, TrendingUp, Users, Rocket, CheckCircle2 } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

export default function Home() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const rotate = useTransform(scrollY, [0, 1000], [0, 45]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" dir="rtl">
      {/* Background Grid */}
      <div className="fixed inset-0 z-0 grid-bg pointer-events-none" />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Hero Background Image */}
        <div 
          className="absolute inset-0 z-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        
        {/* Animated Background Shapes */}
        <motion.div 
          style={{ y: y1, rotate }}
          className="absolute top-20 left-[10%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full bg-primary/10 blur-[100px] z-0" 
        />
        <motion.div 
          style={{ y: y2, rotate: rotate }}
          className="absolute bottom-20 right-[10%] w-[250px] h-[250px] md:w-[400px] md:h-[400px] rounded-full bg-accent/10 blur-[80px] z-0" 
        />

        <div className="container relative z-10 px-4 md:px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-right"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-bold uppercase tracking-wider mb-6">
              <Zap className="w-4 h-4" />
              <span>تسويق قائم على النتائج</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 text-glow">
              عملك يستحق <span className="text-primary">مبيعات أكثر.</span> نحن نحقق ذلك.
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
              إذا كان مشروعك لا ينمو، إذا كانت مبيعاتك ضعيفة، إذا كنت متعباً من المحاولة دون نتائج — <span className="text-foreground font-semibold text-glow">سالم إكس</span> تتحمل المسؤولية الكاملة لتوسيع نطاق عملك.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-start">
              <Button3D onClick={() => setIsContactOpen(true)}>
                لنطور عملك <ArrowLeft className="w-5 h-5 mr-2" />
              </Button3D>
              <Button3D variant="outline" onClick={() => document.getElementById('process')?.scrollIntoView({ behavior: 'smooth' })}>
                كيف نعمل
              </Button3D>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* 3D Abstract Visual */}
            <div className="relative w-full aspect-square">
               <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
               <img 
                 src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=1000" 
                 alt="Abstract 3D Digital Growth"
                 className="relative z-10 w-full h-full object-contain drop-shadow-[0_0_50px_rgba(6,182,212,0.3)] mask-image-gradient"
                 style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
               />
               
               {/* Floating Cards */}
               <motion.div 
                 animate={{ y: [0, -20, 0] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute top-10 left-10 p-4 glass-card rounded-xl z-20"
               >
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-green-500/20 rounded-lg">
                     <TrendingUp className="w-6 h-6 text-green-500" />
                   </div>
                   <div className="text-right">
                     <p className="text-sm text-muted-foreground">نمو الإيرادات</p>
                     <p className="text-xl font-bold text-foreground">+127%</p>
                   </div>
                 </div>
               </motion.div>

               <motion.div 
                 animate={{ y: [0, 20, 0] }}
                 transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                 className="absolute bottom-20 right-10 p-4 glass-card rounded-xl z-20"
               >
                 <div className="flex items-center gap-3">
                   <div className="p-2 bg-primary/20 rounded-lg">
                     <Users className="w-6 h-6 text-primary" />
                   </div>
                   <div className="text-right">
                     <p className="text-sm text-muted-foreground">عملاء جدد</p>
                     <p className="text-xl font-bold text-foreground">843</p>
                   </div>
                 </div>
               </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <Section className="bg-card/30 border-y border-white/5">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-right"
          >
            <h2 className="text-3xl md:text-5xl mb-6">
              نحن لا نبيع خدمات. <br />
              <span className="text-primary">نحن ننمي الأعمال.</span>
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-right"
          >
            <p className="text-lg text-muted-foreground mb-6 leading-loose">
              نحن شريك تسويق قائم على الأداء. بينما يتقاضى الآخرون أجراً مقابل "الجهد"، نحن نشارك أصحاب الأعمال لتقديم نتائج ملموسة. 
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              نحن متخصصون في توسيع نطاق:
            </p>
            <div className="flex flex-wrap gap-4 justify-start">
              {["عيادات الأسنان", "المستوردون", "الشركات القائمة على المنتجات"].map((item, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl mb-4">لماذا تختار سالم إكس؟</h2>
          <p className="text-muted-foreground text-lg">تركز معظم الوكالات على المخرجات. نحن نركز على حسابك البنكي.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Target,
              title: "قائم على الأداء",
              desc: "نحن نعمل بالعمولة. إذا لم ينمُ عملك، فنحن لا نربح."
            },
            {
              icon: BarChart3,
              title: "مبيعات حقيقية",
              desc: "لا توجد مقاييس وهمية. نحن نركز على الإيرادات والأرباح والعائد على الاستثمار."
            },
            {
              icon: ShieldCheck,
              title: "شراكة حقيقية",
              desc: "نعامل عملك كأنه عملنا الخاص. نجاحك هو نجاحنا."
            },
            {
              icon: Rocket,
              title: "خبرة مثبتة",
              desc: "خبرة عميقة مع أطباء الأسنان والمستوردين والتجارة الإلكترونية."
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-colors group text-right"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors mr-0 ml-auto">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Process Section */}
      <Section id="process" className="bg-gradient-to-b from-transparent to-primary/5">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl">عمليتنا</h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Connecting Line */}
          <div className="absolute right-[20px] md:right-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-transparent translate-x-1/2 hidden md:block" />

          {[
            { step: "01", title: "التحليل", desc: "نتعمق في نموذج عملك وأرقامك الحالية." },
            { step: "02", title: "الاستراتيجية", desc: "نبني خارطة طريق مخصصة لنمو مبيعاتك." },
            { step: "03", title: "الإطلاق", desc: "نطلق إعلانات ومسارات تحويل عالية الأداء." },
            { step: "04", title: "التوسع", desc: "نحسن الأداء ونوسع نطاق ما يحقق النتائج." }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row items-center gap-8 mb-12 md:mb-24 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1 md:text-left text-center">
                {i % 2 === 0 ? (
                  <div className="md:pl-12 text-right">
                     <h3 className="text-2xl font-bold text-primary mb-2">{item.title}</h3>
                     <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ) : (
                  <div className="hidden md:block md:pr-12"></div>
                )}
              </div>

              <div className="relative shrink-0 w-12 h-12 rounded-full bg-background border-2 border-primary flex items-center justify-center z-10 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
                <span className="font-bold text-sm">{item.step}</span>
              </div>

              <div className="flex-1 md:text-right text-center">
                {i % 2 === 1 ? (
                  <div className="md:pr-12 text-right">
                     <h3 className="text-2xl font-bold text-primary mb-2">{item.title}</h3>
                     <p className="text-muted-foreground">{item.desc}</p>
                  </div>
                ) : (
                  <div className="hidden md:block md:pl-12"></div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* CTA Section */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 blur-[120px]" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            هل أنت جاهز <span className="text-primary">للسيطرة؟</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            إذا كان عملك ليس في المكان الذي ينبغي أن يكون فيه... دع سالم إكس يأخذه إلى المستوى التالي. توقف عن التخمين، وابدأ النمو.
          </p>
          <Button3D 
            className="text-lg px-12 py-8 h-auto" 
            onClick={() => setIsContactOpen(true)}
          >
            ابدأ الآن - احصل على استراتيجيتك
          </Button3D>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/10 bg-black">
        <div className="container px-4 text-center text-muted-foreground">
          <h3 className="text-2xl font-bold text-white mb-4 tracking-widest uppercase text-glow">Salem X</h3>
          <p className="mb-8 font-display">تسويق الأداء للأعمال الحديثة.</p>
          <p className="text-sm opacity-50">&copy; {new Date().getFullYear()} Salem X. جميع الحقوق محفوظة.</p>
        </div>
      </footer>

      <ContactModal open={isContactOpen} onOpenChange={setIsContactOpen} />
    </div>
  );
}
