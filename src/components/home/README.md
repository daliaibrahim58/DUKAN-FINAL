# Dynamic Home Sections System

This system provides a complete frontend implementation for managing dynamic home page sections with multilingual support and cloud storage integration.

## 🚀 Features

- **4 Section Types**: Slider, Image Grid, Banner, and Product Slider
- **Multilingual Support**: Arabic and English with automatic locale detection
- **RTK Query Integration**: Efficient caching and data management
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **TypeScript Support**: Full type safety throughout the system

## 📁 File Structure

```
src/components/home/
├── DynamicHomeSections.tsx          # Main component that renders all sections
├── sections/
│   ├── SliderSection.tsx            # Image carousel with autoplay
│   ├── ImageGridSection.tsx         # Configurable grid layout
│   ├── BannerSection.tsx            # Full-width or contained banners
│   └── ProductSliderSection.tsx     # Dynamic product display
└── README.md                        # This documentation
```

## 🎯 Section Types

### 1. Slider Section
- **Type**: `slider`
- **Features**: Autoplay, navigation arrows, dots, configurable height
- **Configuration**:
  ```typescript
  {
    autoplay: boolean;
    interval: number;
    showArrows: boolean;
    showDots: boolean;
    height?: string;
  }
  ```

### 2. Image Grid Section
- **Type**: `image_grid`
- **Features**: Configurable columns (2-6), hover effects, responsive design
- **Configuration**:
  ```typescript
  {
    columns: number; // 2-6
    gap: number;
    aspectRatio?: string;
  }
  ```

### 3. Banner Section
- **Type**: `banner`
- **Features**: Full-width or contained, overlay support, call-to-action
- **Configuration**:
  ```typescript
  {
    height: string;
    fullWidth: boolean;
    overlay?: boolean;
    overlayOpacity?: number;
  }
  ```

### 4. Product Slider Section
- **Type**: `product_slider`
- **Features**: Dynamic product loading, filtering, autoplay
- **Configuration**:
  ```typescript
  {
    productsPerView: number;
    autoplay: boolean;
    showArrows: boolean;
    showDots: boolean;
    categoryId?: string;
    vendorId?: string;
    featured?: boolean;
  }
  ```

## 🔧 Usage

### Basic Implementation

```tsx
import { DynamicHomeSections } from '@/components/home/DynamicHomeSections';

export default function HomePage() {
  return (
    <div>
      {/* Your existing content */}
      <DynamicHomeSections />
      {/* More content */}
    </div>
  );
}
```

### API Integration

The system automatically fetches sections using RTK Query:

```typescript
import { useGetHomeSectionsQuery } from '@/redux/features/homeSectionsApi';

function MyComponent() {
  const { data, isLoading, error } = useGetHomeSectionsQuery({ 
    locale: 'ar' 
  });
  
  // Handle data, loading, and error states
}
```

## 🌐 API Endpoints

### Public Endpoints (Frontend)
- `GET /api/v1/home-sections?locale=ar` - Get all active sections
- `GET /api/v1/home-sections/:id?locale=en` - Get specific section

### Example API Response

```json
{
  "status": true,
  "message": "Home sections fetched successfully",
  "data": {
    "sections": [
      {
        "id": "section-1",
        "type": "slider",
        "order": 1,
        "title": "Featured Products",
        "subtitle": "Discover our latest collection",
        "linkUrl": "/products",
        "linkText": "Shop Now",
        "config": {
          "autoplay": true,
          "interval": 5000,
          "showArrows": true,
          "showDots": true
        },
        "items": [
          {
            "id": "item-1",
            "order": 1,
            "imageUrl": "https://zedev.b-cdn.net/slider-1.jpg",
            "linkUrl": "/product/123",
            "title": "New Product",
            "description": "Amazing new product",
            "altText": "Product image"
          }
        ],
        "isActive": true
      }
    ],
    "total": 1
  }
}
```

## 🎨 Styling

All components use Tailwind CSS with consistent design patterns:

- **Responsive Design**: Mobile-first approach
- **Hover Effects**: Smooth transitions and interactions
- **Loading States**: Skeleton loaders for better UX
- **Error Handling**: User-friendly error messages
- **Accessibility**: Proper ARIA labels and keyboard navigation

## 🔄 State Management

The system uses RTK Query for efficient state management:

- **Automatic Caching**: Sections are cached and reused
- **Background Refetching**: Data stays fresh
- **Optimistic Updates**: Immediate UI feedback
- **Error Handling**: Graceful error states

## 🌍 Internationalization

Full support for Arabic and English:

- **Automatic Locale Detection**: Uses Next.js locale
- **RTL Support**: Proper right-to-left layout for Arabic
- **Translated Content**: All text content is localized
- **Responsive Text**: Font sizes adapt to language

## 🚀 Performance

- **Lazy Loading**: Images load only when needed
- **Code Splitting**: Components are dynamically imported
- **Caching**: RTK Query provides intelligent caching
- **Optimized Images**: Next.js Image component with optimization

## 🛠️ Customization

### Adding New Section Types

1. Create a new component in `sections/`
2. Add the type to `HomeSection` interface
3. Update `DynamicHomeSections.tsx` to handle the new type
4. Add configuration interface if needed

### Customizing Styles

All components accept `className` props for custom styling:

```tsx
<DynamicHomeSections className="my-custom-class" />
```

## 📱 Mobile Support

- **Touch Gestures**: Swipe support for sliders
- **Responsive Grid**: Adapts to screen size
- **Mobile Navigation**: Touch-friendly controls
- **Performance**: Optimized for mobile devices

## 🔍 SEO Features

- **Semantic HTML**: Proper heading structure
- **Alt Text**: All images have descriptive alt text
- **Structured Data**: Ready for schema markup
- **Performance**: Fast loading times

## 🐛 Error Handling

The system handles various error scenarios:

- **API Errors**: Network failures and server errors
- **Empty States**: No sections available
- **Loading States**: Smooth loading experience
- **Fallbacks**: Graceful degradation

## 📊 Analytics Ready

Components are prepared for analytics integration:

- **Event Tracking**: Click and interaction events
- **Performance Metrics**: Loading and render times
- **User Behavior**: Section engagement tracking

## 🔧 Development

### Running in Development

```bash
npm run dev
```

### Building for Production

```bash
npm run build
```

### Type Checking

```bash
npm run type-check
```

## 📝 Notes

- All images are served through Bunny CDN for optimal performance
- The system is fully integrated with your existing Redux store
- Components are designed to work with your current design system
- No additional dependencies required beyond what's already installed

## 🤝 Contributing

When adding new features:

1. Follow the existing TypeScript patterns
2. Add proper error handling
3. Include responsive design
4. Update this documentation
5. Test with both Arabic and English locales
