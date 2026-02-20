import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactInquirySchema } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button3D } from "./Button3D";
import { useSubmitContact } from "@/hooks/use-contact";
import { Loader2 } from "lucide-react";
import { z } from "zod";

interface ContactModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Extend the schema to handle form string values properly
const formSchema = insertContactInquirySchema.extend({
  phone: z.string().min(1, "رقم الهاتف مطلوب"),
  businessType: z.string().min(1, "يرجى اختيار نوع العمل"),
});

export function ContactModal({ open, onOpenChange }: ContactModalProps) {
  const submitContact = useSubmitContact();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      businessType: "",
      message: "",
    },
  });

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    submitContact.mutate(data, {
      onSuccess: () => {
        form.reset();
        onOpenChange(false);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-card/95 backdrop-blur-xl border-white/10 text-foreground" dir="rtl">
        <DialogHeader className="text-right">
          <DialogTitle className="text-2xl font-bold text-primary font-display uppercase tracking-wider text-glow">
            ابدأ نموك الآن
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            أخبرنا عن عملك. سنقوم ببناء استراتيجية تتوسع معك.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 mt-4 text-right">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الاسم الكامل</FormLabel>
                  <FormControl>
                    <Input placeholder="أدخل اسمك الكامل" className="bg-background/50 border-white/10 focus:border-primary/50 text-right" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>البريد الإلكتروني</FormLabel>
                    <FormControl>
                      <Input placeholder="email@company.com" className="bg-background/50 border-white/10 focus:border-primary/50 text-right" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>رقم الهاتف</FormLabel>
                    <FormControl>
                      <Input placeholder="05XXXXXXXX" className="bg-background/50 border-white/10 focus:border-primary/50 text-right" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="businessType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نوع العمل</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="bg-background/50 border-white/10 focus:border-primary/50 text-right">
                        <SelectValue placeholder="اختر مجال عملك" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-card border-white/10" dir="rtl">
                      <SelectItem value="Dentist">عيادة أسنان</SelectItem>
                      <SelectItem value="Importer">مستورد / مصدر</SelectItem>
                      <SelectItem value="Store Owner">تجارة إلكترونية / تجزئة</SelectItem>
                      <SelectItem value="Other">أخرى</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>كيف يمكننا مساعدتك؟</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="أخبرنا عن التحديات التي تواجهك..." 
                      className="resize-none bg-background/50 border-white/10 focus:border-primary/50 h-32 text-right" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button3D type="submit" className="w-full" disabled={submitContact.isPending}>
              {submitContact.isPending ? (
                <>
                  <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                  جاري الإرسال...
                </>
              ) : (
                "إرسال الطلب"
              )}
            </Button3D>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
