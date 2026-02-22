'use client';

import Image from 'next/image';
import { Link } from '@/i18n/routing';
import { useLocale } from 'next-intl'; // ✅ مهم لتحديد اللغة
import ProductSlider from '@/components/ProductSlider/ProductSlider';
import HeroGrid from '@/components/grids/grids';
import GridSlider from '@/components/GridSlider/GridSlider';
import { TopCategories } from '@/components/home/TopCategories';
import { DynamicHomeSections } from '@/components/home/DynamicHomeSections';

// ==================== Section Header ====================
interface SectionHeaderProps {
  title: string;
  link: string;
}

const SectionHeader = ({ title, link }: SectionHeaderProps) => (
  <div className="containeres py-6">
    <div className="grid grid-cols-6">
      <div className="col-span-6 flex justify-between px-10 bg-amber-600 text-3xl text-white py-6 rounded-lg">
        <h2>{title}</h2>
        <Link
          className="underline hover:text-yellow-200 transition"
          href={link}
        >
          شوف اكتر
        </Link>
      </div>
    </div>
  </div>
);

// ==================== Image Grid ====================
interface ImageGridProps {
  images: string[];
  cols?: number;
  fullDisplay?: boolean;
  links?: string[];
}

const ImageGrid = ({
  images,
  cols = 4,
  fullDisplay = false,
  links = [],
}: ImageGridProps) => {
  const colClass =
    cols === 2
      ? 'grid-cols-2'
      : cols === 3
      ? 'grid-cols-3'
      : cols === 4
      ? 'grid-cols-4'
      : cols === 5
      ? 'grid-cols-5'
      : cols === 6
      ? 'grid-cols-6'
      : 'grid-cols-4';

  return (
    <div className="containeres py-6">
      <div className={`grid ${colClass} gap-4`}>
        {images.map((src, i) => {
          const href = links[i] || '#';
          return (
            <Link key={i} href={href}>
              <div className="relative w-full cursor-pointer group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition">
                <Image
                  src={src}
                  alt={`Image ${i + 1}`}
                  width={1000}
                  height={1000}
                  className={`w-full rounded-lg transition-transform duration-300  ${
                    fullDisplay ? 'h-auto object-contain' : 'h-64 object-cover'
                  }`}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

// ==================== Main Home Page ====================
export default function HomePage() {
  const locale = useLocale(); // ✅ تحديد اللغة الحالية

  // Category IDs mapping
  const categoryIds = {
    appliances: '68f3b0492e138c639df1b886', // اجهزه-منزليه-كبيره
    kitchen: '68f3b0492e138c639df1b887', // Add your kitchen category ID here
    tvs: '68f3b0492e138c639df1b888', // Add your TVs category ID here
  };

  const localizedLinks = {
    appliances:
      locale === 'ar'
        ? '/category/اجهزه-منزليه-كبيره'
        : '/category/large-home-devices',
    fashion: locale === 'ar' ? '/category/أزياء' : '/category/fashion',
    airConditioners:
      locale === 'ar' ? '/category/تكييفات' : '/category/air-conditioners',
    builtIn:
      locale === 'ar'
        ? '/category/أجهزة-بلت-إن'
        : '/category/built-in-appliances',
    tvs: locale === 'ar' ? '/category/التلفزيونات' : '/category/tv',
    mobiles: locale === 'ar' ? '/category/موبايلات' : '/category/mobiles',
    cutleryFlatware:
      locale === 'ar' ? '/category/اطقم-ملاعق' : '/category/cutlery-flatware',
    washersAndDryers:
      locale === 'ar'
        ? '/category/الغسالات-و-المجففات'
        : '/category/washers-and-dryers',
    airCoolers:
      locale === 'ar' ? '/category/مبردات-الهواء' : '/category/air-coolers',
    irons: locale === 'ar' ? '/category/غسالة-اطباق' : '/category/dish-washers',
    cookers: locale === 'ar' ? '/category/بوتجازات' : '/category/cookers',
    tools: locale === 'ar' ? '/category/فريزر' : '/category/freezers',
    waterDispensers:
      locale === 'ar'
        ? '/category/مبردات-المياه'
        : '/category/water-dispensers',
    refrigerators:
      locale === 'ar' ? '/category/تلاجات' : '/category/refrigerators',
    vacumCleaner:
      locale === 'ar'
        ? '/category/مكانس-الكهرباء'
        : '/category/vacuum-cleaners',
    kettles: locale === 'ar' ? '/category/غلايات' : '/category/kettles',
    fans: locale === 'ar' ? '/category/مراوح' : '/category/fans',
    kitchenMachine:
      locale === 'ar'
        ? '/category/محضر-الطعام-و-العجان'
        : '/category/kitchen-machine',
    mixersBlenders:
      locale === 'ar' ? '/category/خلاطات' : '/category/mixers-blenders',
    drinkWare:
      locale === 'ar' ? '/category/ادوات-الشرب' : '/category/drinkware',
    kitchen: locale === 'ar' ? '/category/المطبخ' : '/category/kitchen',
    microwavesOvens:
      locale === 'ar'
        ? '/category/المايكرويف-والأفران'
        : '/category/microwaves-ovens',
    cookware: locale === 'ar' ? '/category/ادوات-الطهي' : '/category/cookware',
    foodDessertServing:
      locale === 'ar'
        ? '/category/اطبقاء-تقديم'
        : '/category/food-dessert-serving-sets',
    Filter:
      locale === 'ar' ? '/category/فلاتر-و-حافظات' : '/category/filters-tanks',
    kitchenware:
      locale === 'ar'
        ? '/category/ادوات-التقطيع'
        : '/category/kitchenware-tools',
    FoodKeeper:
      locale === 'ar'
        ? '/category/حافظات-الطعام-والتوابل'
        : '/category/food-keeper-jars',
    KitchenAccessories:
      locale === 'ar'
        ? '/category/اكسسوارات-المطبخ'
        : '/category/kitchen-accessoriess',
    tvStandAndAccess:
      locale === 'ar'
        ? '/category/حامل-تلفزيون-و-أكسسوارات'
        : '/category/tv-stand-accessories',
    receivers:
      locale === 'ar' ? '/category/أجهزة-الاستقبال' : '/category/receivers',
    mediaStreamingDevices:
      locale === 'ar'
        ? '/category/اجهزة-الوسائط-المتعددة'
        : '/category/media-streaming-devices',
    audio: locale === 'ar' ? '/category/أجهزة-صوتية' : '/category/audio',
    fryers: locale === 'ar' ? '/category/قلايات' : '/category/fryers',
    coffeeMakers:
      locale === 'ar' ? '/category/صانع-القهوة' : '/category/coffee-makers',
  };

  return (
    <div className="min-h-screen flex flex-col mt-3">
      <main className="flex-1">
        {/* Hero Section */}
        <div className="containeres">
          <HeroGrid />
        </div>

        {/* Dynamic Sections */}
        {/* <div className="containeres"> */}
        <DynamicHomeSections />
        {/* </div> */}

        {/* Dual Image Section */}
        {/* <ImageGrid
          images={['/Hero/sec2i.png', '/Hero/seci2i.png']}
          links={[localizedLinks.appliances, localizedLinks.fashion]}
          cols={2}
          fullDisplay={true}
        /> */}

        {/* Four Image Section */}
        {/* <ImageGrid
          images={[
            '/Hero/sec4i.jpg',
            '/Hero/sec4ii.jpg',
            '/Hero/sec4iii.jpg',
            '/Hero/sec4iiii.jpg',
          ]}
          links={[
            localizedLinks.coffeeMakers,
            localizedLinks.vacumCleaner,
            localizedLinks.kitchenMachine,
            localizedLinks.coffeeMakers,
          ]}
          cols={4}
        /> */}

        {/* Full Width Banner */}
        {/* <div className="containeres py-6">
          <Image
            src="/Hero/payments.jpg"
            alt="Banner"
            className="w-full rounded-lg"
            width={1000}
            height={1000}
          />
        </div> */}

        {/* Section: Large Appliances */}
        {/* <SectionHeader
          title="الأجهزة الكهربائية الكبيرة"
          link={localizedLinks.appliances}
        />
        <GridSlider categoryId={categoryIds.appliances} /> */}

        {/* Two-Image Split Section */}
        {/* <ImageGrid
          images={['/Hero/sec5.webp', '/Hero/sec5ii.webp']}
          links={[localizedLinks.airConditioners, localizedLinks.builtIn]}
          cols={2}
          fullDisplay={true}
        /> */}

        {/* Multi-Image Grid */}
        {/* <ImageGrid
          images={[
            '/Hero/sec6.webp',
            '/Hero/sec6ii.webp',
            '/Hero/sec6i.webp',
            '/Hero/sec6iii.webp',
            '/Hero/frez.webp',
            '/Hero/sec6iiiii.webp',
          ]}
          links={[
            localizedLinks.washersAndDryers,
            localizedLinks.airCoolers,
            localizedLinks.irons,
            localizedLinks.cookers,
            localizedLinks.tools,
            localizedLinks.refrigerators,
          ]}
          cols={6}
          fullDisplay={true}
        /> */}

        {/* <ProductSlider /> */}
        {/* <SectionHeader
          title="أدوات ومستلزمات المطبخ"
          link={localizedLinks.kitchen}
        />
        <GridSlider categoryId={categoryIds.kitchen} /> */}

        {/* Two Image Rows */}
        {/* <ImageGrid
          images={[
            '/Hero/sec7i.webp',
            '/Hero/sec7ii.webp',
            '/Hero/sec7iii.webp',
            '/Hero/sec7iiii.webp',
          ]}
          links={[
            localizedLinks.cookware,
            localizedLinks.foodDessertServing,
            localizedLinks.Filter,
            localizedLinks.kitchenware,
          ]}
          cols={4}
          fullDisplay={true}
        /> */}

        {/* <ImageGrid
          images={[
            '/Hero/sec81.webp',
            '/Hero/sec82.webp',
            '/Hero/sec83.webp',
            '/Hero/sec84.webp',
          ]}
          links={[
            localizedLinks.cutleryFlatware,
            localizedLinks.FoodKeeper,
            localizedLinks.KitchenAccessories,
            localizedLinks.drinkWare,
          ]}
          cols={4}
          fullDisplay={true}
        /> */}

        {/* <ProductSlider /> */}

        {/* Section: TVs */}
        {/* <SectionHeader
          title="التلفزيونات والاكسسوارات"
          link={localizedLinks.tvs}
        />
        <ImageGrid
          images={[
            '/Hero/sec9Banner.webp',
            '/Hero/sec9Banner2.webp',
            '/Hero/sec9Banneriii.webp',
            '/Hero/sec9iiii.webp',
          ]}
          links={[
            localizedLinks.receivers,
            localizedLinks.tvStandAndAccess,
            localizedLinks.mediaStreamingDevices,
            localizedLinks.audio,
          ]}
          cols={4}
          fullDisplay={true}
        /> */}
        {/* <ProductSlider /> */}
        {/* <GridSlider categoryId={categoryIds.tvs} />
        <SectionHeader
          title="أجهزة المنزل والمطبخ"
          link={localizedLinks.kitchen}
        />

        <ImageGrid
          images={['/Hero/sec101.webp', '/Hero/sec102.webp']}
          links={[localizedLinks.vacumCleaner, localizedLinks.microwavesOvens]}
          cols={2}
          fullDisplay={true}
        />
        <ImageGrid
          images={[
            '/Hero/sec103.webp',
            '/Hero/sec104.webp',
            '/Hero/sec105.webp',
            '/Hero/sec106.webp',
            '/Hero/sec107.webp',
            '/Hero/sec108.webp',
          ]}
          links={[
            localizedLinks.fans,
            localizedLinks.kitchenMachine,
            localizedLinks.fryers,
            localizedLinks.mixersBlenders,
            localizedLinks.waterDispensers,
            localizedLinks.kettles,
          ]}
          cols={6}
          fullDisplay={true}
        /> */}

        {/* <ProductSlider /> */}
      </main>
    </div>
  );
}
