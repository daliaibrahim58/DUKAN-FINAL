// ProductTabs.tsx
'use client'

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/shared/tabs"
import { motion } from "framer-motion"
import { useLocale } from "next-intl"
import { FileText, Star, MessageSquare } from 'lucide-react'

export function ProductTabs({ description }: { description: string }) {
  const isRTL = useLocale() === 'ar'

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.4, delay: 0.3 }}
      className="mt-12"
    >
      <Tabs defaultValue="desc" className="w-full">
        <TabsList className="bg-gray-100 gap-2 p-2 rounded-xl">
          <TabsTrigger 
            value="desc"
            className="data-[state=active]:bg-blue-900 data-[state=active]:text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <FileText size={16} />
            {isRTL ? "الوصف" : "Description"}
          </TabsTrigger>
          <TabsTrigger 
            value="reviews"
            className="data-[state=active]:bg-blue-900 data-[state=active]:text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Star size={16} />
            {isRTL ? "التقييمات" : "Reviews"}
          </TabsTrigger>
          <TabsTrigger 
            value="qna"
            className="data-[state=active]:bg-blue-900 data-[state=active]:text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <MessageSquare size={16} />
            {isRTL ? "الأسئلة" : "Q&A"}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="desc" className="mt-6">
          <p className="text-gray-700 leading-relaxed">
            {description}
          </p>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-medium text-blue-900 mb-2">{isRTL ? 'المميزات' : 'Features'}</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-blue-900">•</span>
                  {isRTL ? 'شاشة تعمل باللمس عالية الدقة' : 'High-resolution touch display'}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-900">•</span>
                  {isRTL ? 'مقاومة للماء حتى 50 متر' : 'Water resistant up to 50m'}
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-900">•</span>
                  {isRTL ? 'بطارية تدوم حتى 7 أيام' : 'Up to 7 days battery life'}
                </li>
              </ul>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-medium text-blue-900 mb-2">{isRTL ? 'المواصفات' : 'Specifications'}</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex justify-between">
                  <span>{isRTL ? 'المادة' : 'Material'}</span>
                  <span className="text-blue-900">{isRTL ? 'ألومنيوم' : 'Aluminum'}</span>
                </li>
                <li className="flex justify-between">
                  <span>{isRTL ? 'الحجم' : 'Size'}</span>
                  <span className="text-blue-900">42mm</span>
                </li>
                <li className="flex justify-between">
                  <span>{isRTL ? 'الوزن' : 'Weight'}</span>
                  <span className="text-blue-900">32g</span>
                </li>
              </ul>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="reviews" className="mt-6">
          <div className="bg-gray-50 p-6 rounded-lg text-center">
            <Star size={24} className="mx-auto text-gray-300 mb-2" />
            <p className="text-gray-500">
              {isRTL ? "لا توجد مراجعات بعد. كن أول من يقيم هذا المنتج!" : "No reviews yet. Be the first to review this product!"}
            </p>
            <button className="mt-4 text-blue-900 font-medium hover:underline">
              {isRTL ? "كتابة مراجعة" : "Write a review"}
            </button>
          </div>
        </TabsContent>
        
        <TabsContent value="qna" className="mt-6">
          <div className="bg-gray-50 p-6 rounded-lg text-center">
            <MessageSquare size={24} className="mx-auto text-gray-300 mb-2" />
            <p className="text-gray-500">
              {isRTL ? "لا توجد أسئلة بعد. اطرح سؤالك الأول!" : "No questions yet. Ask your first question!"}
            </p>
            <button className="mt-4 text-blue-900 font-medium hover:underline">
              {isRTL ? "طرح سؤال" : "Ask a question"}
            </button>
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}