'use client';

import type React from 'react';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  Instagram,
  Facebook,
  Youtube,
  Linkedin,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Link, type Locale } from '@/i18n/routing';
import { CustomBreadcrumb } from '@/components/breadCrump';

export default function ContactUs() {
  const locale = useLocale() as Locale;
  const t = useTranslations('contact');
  const tNav = useTranslations('nav');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  const breadcrumbItems = [
    {
      label: tNav('home'),
      href: '/',
    },
    {
      label: tNav('contact'),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-secondary">
        <div className="container mx-auto px-4 py-4">
          <CustomBreadcrumb items={breadcrumbItems} className="mb-2" />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-white py-12 border-b border-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              {t('title')}
            </h1>
            <p className="text-lg text-muted-foreground">
              {t('subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-sm border border-secondary">
                <CardContent className="p-6 md:p-8">
                  <h2 className="text-2xl font-semibold mb-6 text-foreground">
                    {t('letsTalk')}
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="firstName"
                          className="text-foreground font-medium"
                        >
                          {t('form.firstName')} *
                        </Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          type="text"
                          required
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="h-12"
                          placeholder={t('form.firstNamePlaceholder')}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="lastName"
                          className="text-foreground font-medium"
                        >
                          {t('form.lastName')} *
                        </Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          type="text"
                          required
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="h-12"
                          placeholder={t('form.lastNamePlaceholder')}
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label
                          htmlFor="email"
                          className="text-foreground font-medium"
                        >
                          {t('form.email')} *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleInputChange}
                          className="h-12"
                          placeholder={t('form.emailPlaceholder')}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label
                          htmlFor="phone"
                          className="text-foreground font-medium"
                        >
                          {t('form.phone')} *
                        </Label>
                        <div className="flex">
                          <div className="flex items-center px-3 border border-r-0 border-input bg-secondary rounded-l-md rtl:rounded-l-none rtl:rounded-r-md rtl:border-l-0 rtl:border-r">
                            <span className="text-sm text-muted-foreground">
                              +20
                            </span>
                          </div>
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="h-12 rounded-l-none border-l-0 rtl:rounded-r-none rtl:border-r-0 rtl:border-l rtl:rounded-l-md"
                            placeholder="1068464444"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label
                        htmlFor="message"
                        className="text-foreground font-medium"
                      >
                        {t('form.message')} *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={handleInputChange}
                        className="resize-none"
                        placeholder={t('form.messagePlaceholder')}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-primary text-primary-foreground font-semibold py-3 h-12 text-lg hover:bg-primary/90 transition-colors"
                    >
                      <Send className="h-5 w-5 ml-2 rtl:ml-0 rtl:mr-2" />
                      {t('form.submit')}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information Sidebar */}
            <div className="space-y-6">
              {/* Quick Contact */}
              <Card className="shadow-sm border border-secondary">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {t('info.quickContact')}
                    </h3>
                  </div>
                  <a
                    href="mailto:info@dukanabdelaziz.com"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>info@dukanabdelaziz.com</span>
                  </a>
                </CardContent>
              </Card>

              {/* Phone Contact */}
              <Card className="shadow-sm border border-secondary">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {t('info.chatNow')}
                    </h3>
                  </div>
                  <a
                    href="tel:201068464444"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>201068464444</span>
                  </a>
                </CardContent>
              </Card>

              {/* Our Location */}
              <Card className="shadow-sm border border-secondary">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {t('info.ourLocation')}
                    </h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {t('info.address')}
                  </p>
                </CardContent>
              </Card>

              {/* Business Hours */}
              <Card className="shadow-sm border border-secondary">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">
                      {t('info.hours.title')}
                    </h3>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>{t('info.hours.weekdays')}</p>
                  </div>
                </CardContent>
              </Card>

              {/* Follow Us */}
              <Card className="shadow-sm border border-secondary">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    {t('info.followUs')}
                  </h3>
                  <div className="flex justify-center gap-3">
                    <Link
                      href="https://www.instagram.com/dukan.abdelaziz"
                      target="_blank"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Instagram className="h-5 w-5" />
                    </Link>
                    <Link
                      href="https://www.facebook.com/DukanAbdelAzizStore"
                      target="_blank"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Facebook className="h-5 w-5" />
                    </Link>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Youtube className="h-5 w-5" />
                    </Link>
                    <Link
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <Linkedin className="h-5 w-5" />
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
