import React, { useState } from 'react';
import { useLocale } from '@/lib/locale-context';
import { useCategories } from '@/lib/hooks';
import { useCreateInquiry } from '@/lib/inquiry-hooks';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Loader2, Check } from 'lucide-react';

interface InquiryFormProps {
  variant: 'public' | 'compact';
  portfolioId?: string;
  className?: string;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  variant,
  portfolioId,
  className,
}) => {
  const { t } = useLocale();
  const { data: categories } = useCategories();
  const createInquiry = useCreateInquiry();

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    businessType: '',
    projectType: 'Website',
    subject: '',
    message: '',
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      await createInquiry.mutateAsync({
        customerName: formData.customerName,
        customerEmail: formData.customerEmail,
        customerPhone: formData.customerPhone,
        subject: `[${formData.projectType}] ${formData.subject}`,
        message: `Project Type: ${formData.projectType}\nBusiness: ${formData.businessType}\n\n${formData.message}`,
        portfolioId,
      } as any);
      
      setShowSuccess(true);
    } catch (error) {
      console.error('Failed to submit inquiry:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleReset = () => {
    setFormData({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      businessType: '',
      projectType: 'Website',
      subject: '',
      message: '',
    });
    setShowSuccess(false);
    createInquiry.reset();
  };

  if (showSuccess) {
    return (
      <Card className={cn('bg-mint/10 border-mint/20 p-8 text-center', className)}>
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-mint/20 rounded-full flex items-center justify-center">
            <Check className="w-8 h-8 text-mint" />
          </div>
        </div>
        <h3 className="text-2xl font-semibold mb-2">Inquiry Received!</h3>
        <p className="text-muted-foreground mb-6">
          Thank you for reaching out. Our team will contact you shortly to discuss your project.
        </p>
        <Button
          variant="outline"
          onClick={handleReset}
          className="border-mint/20 hover:bg-mint/10"
        >
          {t('form.success.another')}
        </Button>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-4', className)}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium mb-2">
            Full Name
          </label>
          <Input
            id="customerName"
            name="customerName"
            type="text"
            required
            placeholder="John Doe"
            value={formData.customerName}
            onChange={handleChange}
            disabled={createInquiry.isPending}
          />
        </div>
        <div>
          <label htmlFor="customerEmail" className="block text-sm font-medium mb-2">
            Email Address
          </label>
          <Input
            id="customerEmail"
            name="customerEmail"
            type="email"
            required
            placeholder="john@example.com"
            value={formData.customerEmail}
            onChange={handleChange}
            disabled={createInquiry.isPending}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="customerPhone" className="block text-sm font-medium mb-2">
            Phone Number
          </label>
          <Input
            id="customerPhone"
            name="customerPhone"
            type="tel"
            placeholder="+1 (555) 000-0000"
            value={formData.customerPhone}
            onChange={handleChange}
            disabled={createInquiry.isPending}
          />
        </div>
        <div>
          <label htmlFor="projectType" className="block text-sm font-medium mb-2">
            Project Interest
          </label>
          <select
            id="projectType"
            name="projectType"
            required
            value={formData.projectType}
            onChange={handleChange}
            disabled={createInquiry.isPending}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="Website">Tailored Website</option>
            <option value="Mobile App">Mobile Application</option>
            <option value="Portfolio">Professional Portfolio</option>
            <option value="AI Agent">AI Agent / Automation</option>
          </select>
        </div>
      </div>

      {variant === 'public' && (
        <div>
          <label htmlFor="businessType" className="block text-sm font-medium mb-2">
            Business Category
          </label>
          <select
            id="businessType"
            name="businessType"
            required
            value={formData.businessType}
            onChange={handleChange}
            disabled={createInquiry.isPending}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="">Select your industry</option>
            {categories?.map(category => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="subject" className="block text-sm font-medium mb-2">
          Subject
        </label>
        <Input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder="Brief summary of your request"
          value={formData.subject}
          onChange={handleChange}
          disabled={createInquiry.isPending}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium mb-2">
          How can we help you?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Tell us about your requirements..."
          value={formData.message}
          onChange={handleChange}
          disabled={createInquiry.isPending}
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      {createInquiry.isError && (
        <div className="rounded-md bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive">
          {t('form.error')}
        </div>
      )}

      <Button
        type="submit"
        disabled={createInquiry.isPending}
        className="w-full"
      >
        {createInquiry.isPending ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {t('form.sending')}
          </>
        ) : (
          t(variant === 'public' ? 'form.submit.request' : 'form.submit.inquiry')
        )}
      </Button>
    </form>
  );
};