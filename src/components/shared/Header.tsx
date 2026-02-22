"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Search,
  Menu,
  Heart,
  User,
  ChevronDown,
  X,
  Clock,
  ShoppingBag,
  Star,
  TrendingUp,
  Tag,
  Zap,
} from "lucide-react";
import { Button } from "@/components/shared/button";
import { Input } from "@/components/shared/input";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import {
  type Locale,
  useRouter,
  Link as LocaleLink,
  Link,
} from "@/i18n/routing";
import LangDropdown from "./LangDropdown";
import { Badge } from "@/components/shared/badge";
import CartDrawer from "../products/CartDrawer";
import UserProfileDropdown from "./UserProfileDropdown";
import Image from "next/image";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/app/store";
import { useGetAllCategoriesQuery } from "@/redux/features/categoryApi";
import { useGetAllProductsQuery } from "@/redux/features/productApi";
import { useWishlist } from "@/hooks/use-wishlist";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import CategoryNav from "../CategoryNav/CategoryNav";
import { motion } from "framer-motion";
import { Product } from "@/types/product";
import ProductSuggestionCard from "./ProductSuggestionCard";
// Import Swiper styles
// import "swiper/css";
// import "swiper/css/navigation";
// import "swiper/css/pagination";

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

export default function Header() {
  const locale = useLocale() as Locale;
  const isRTL = locale === "ar";
  const t = useTranslations();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState<any[]>([]);
  const [filteredCategories, setFilteredCategories] = useState<any[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const vendor = useSelector((state: RootState) => state.auth.vendor);
  const user = useSelector((state: RootState) => state.auth.user);
  const isAuthenticated = Boolean(user);
  const { data: categoriesData } = useGetAllCategoriesQuery();

  // Debounce search query
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const { items: wishlistItems, totalItems: wishlistCount } = useWishlist();

  // Enhanced search for suggestions with better filtering
  const { data: suggestionsData, isLoading: isSuggestionsLoading } =
    useGetAllProductsQuery(
      {
        search: debouncedSearchQuery,
        limit: 8,
        locale,
      },
      {
        skip: debouncedSearchQuery.length < 2,
      },
    );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("recentSearches");
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Update search suggestions with enhanced filtering
  useEffect(() => {
    if (suggestionsData?.data?.products) {
      const products = suggestionsData.data.products;

      // Enhanced filtering based on search query
      const filteredProducts = products.filter((product: any) => {
        const query = debouncedSearchQuery.toLowerCase();
        const productName =
          typeof product.name === "string"
            ? product.name.toLowerCase()
            : product.name?.en?.toLowerCase() ||
              product.name?.ar?.toLowerCase() ||
              "";
        const productDescription =
          typeof product.description === "string"
            ? product.description.toLowerCase()
            : product.description?.en?.toLowerCase() ||
              product.description?.ar?.toLowerCase() ||
              "";
        const productCategory = product.category?.name?.toLowerCase() || "";
        const productBrand = product.brand?.name?.toLowerCase() || "";

        return (
          productName.includes(query) ||
          productDescription.includes(query) ||
          productCategory.includes(query) ||
          productBrand.includes(query)
        );
      });

      setSearchSuggestions(filteredProducts);
    }
  }, [suggestionsData, debouncedSearchQuery]);

  // Filter categories based on search query
  useEffect(() => {
    if (categoriesData?.data?.categories && debouncedSearchQuery.length >= 2) {
      const categories = categoriesData.data.categories;
      const query = debouncedSearchQuery.toLowerCase();

      const filtered = categories.filter((category: any) => {
        const categoryName = category.name?.toLowerCase() || "";
        return categoryName.includes(query);
      });

      setFilteredCategories(filtered.slice(0, 4));
    } else {
      setFilteredCategories([]);
    }
  }, [categoriesData, debouncedSearchQuery]);

  // Close suggestions when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowSearchSuggestions(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSearch = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      if (searchQuery.trim()) {
        const updatedRecent = [
          searchQuery,
          ...recentSearches.filter((s) => s !== searchQuery),
        ].slice(0, 5);

        setRecentSearches(updatedRecent);
        localStorage.setItem("recentSearches", JSON.stringify(updatedRecent));

        setShowSearchSuggestions(false);

        router.push(`/search?q=${encodeURIComponent(searchQuery)}`);

        // ✅ امسحي input
        // setSearchQuery("");
        setIsSearching(false);

        // ✅ اقفلي mobile search overlay
        setIsMobileSearchOpen(false);
      }
    },
    [searchQuery, recentSearches, router],
  );

  // Handle suggestion click
  const handleSuggestionClick = useCallback(
    (suggestion: any) => {
      const query =
        typeof suggestion.name === "string"
          ? suggestion.name
          : suggestion.name?.en || suggestion.name?.ar || suggestion;
      setSearchQuery(query);

      // Save to recent searches
      const updatedRecent = [
        query,
        ...recentSearches.filter((s) => s !== query),
      ].slice(0, 5);
      setRecentSearches(updatedRecent);
      localStorage.setItem("recentSearches", JSON.stringify(updatedRecent));

      setShowSearchSuggestions(false);

      setIsMobileSearchOpen(false);
      router.push(`/search?q=${encodeURIComponent(query)}`);
    },

    [recentSearches, router],
  );

  // Handle recent search click
  const handleRecentSearchClick = useCallback(
    (query: string) => {
      setSearchQuery(query);
      setShowSearchSuggestions(false);

      router.push(`/search?q=${encodeURIComponent(query)}`);
      setIsMobileSearchOpen(false);
    },
    [router],
  );

  // Handle category click
  const handleCategoryClick = useCallback(
    (category: any) => {
      setSearchQuery(category.name);
      setShowSearchSuggestions(false);
      router.push(`/category/${category.slug}`);
      setIsMobileSearchOpen(false);
    },
    [router],
  );

  const clearRecentSearches = () => {
    setRecentSearches([]);
    localStorage.removeItem("recentSearches");
  };

  const categories =
    categoriesData?.data.categories.map((category) => ({
      name: category.name,
      href: `/category/${category.slug}`,
      slug: category.slug,
    })) || [];

  // Enhanced search input handler
  const handleSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setIsSearching(value.length > 0);
    setShowSearchSuggestions(value.length > 0 || recentSearches.length > 0);
  };

  // Enhanced search input focus handler
  const handleSearchInputFocus = () => {
    setShowSearchSuggestions(
      searchQuery.length > 0 || recentSearches.length > 0,
    );
  };

  return (
    <header
      className={`top-0 z-50 w-full bg-white transition-all duration-300 ${
        isScrolled
          ? "shadow-lg border-b border-gray-100"
          : "border-b border-gray-200"
      } ${locale === "ar" ? "rtl" : "ltr"}`}
    >
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-[rgb(249,130,47)] to-[rgb(249,130,50)] text-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="hidden md:flex items-center space-x-6"></div>
            <div className="flex items-center space-x-4 ms-auto">
              <span dir="ltr" className="hidden sm:inline">
                <span dir="ltr" className="font-bold">
                  +2010 68464444
                </span>
                {locale === "ar" ? ": خدمه العملاء" : ": Customer Service"}
              </span>
              <LangDropdown />
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(true)}
              className="md:hidden h-10 w-10 hover:bg-gray-100 hover:text-black"
            >
              <Menu className="h-5 w-5" />
            </Button>

            {/* Logo */}
            <div className="flex items-center">
              <Link href={`/`} className="flex items-center gap-2">
                <div className="w-32 sm:w-40 md:w-48 lg:w-56 xl:w-64 h-12 sm:h-14 md:h-16 lg:h-18 xl:h-20 flex items-center justify-center">
                  <Image
                    src="/dukan-logo.svg"
                    alt={locale === "ar" ? "دكان عبدالعزيز" : "Dokan Abdelazez"}
                    width={300}
                    height={120}
                    className="object-cover w-full h-full"
                    priority
                  />
                </div>
              </Link>
            </div>

            {/* Search Bar - Desktop */}
            <div
              className="hidden lg:flex flex-1 max-w-2xl mx-8"
              ref={searchRef}
            >
              <form onSubmit={handleSearch} className="relative flex w-full">
                <div className="relative flex-1">
                  <Input
                    ref={inputRef}
                    type="search"
                    placeholder={
                      locale === "ar"
                        ? "ابحث عن المنتجات المميزة..."
                        : "Search for premium products..."
                    }
                    className={`w-full h-12 text-base border-2 border-gray-200 rounded-l-xl focus:border-blue-500 focus:ring-0 bg-gray-50 focus:bg-white transition-all duration-200 ${
                      locale === "ar"
                        ? "pr-4 pl-12 text-right"
                        : "pl-4 pr-12 text-left"
                    }`}
                    value={searchQuery}
                    onChange={handleSearchInputChange}
                    onFocus={handleSearchInputFocus}
                  />
                  <Search
                    className={`absolute top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 ${
                      locale === "ar" ? "left-4" : "right-4"
                    }`}
                  />
                  {isSuggestionsLoading && (
                    <div
                      className={`absolute top-1/2 transform -translate-y-1/2 ${
                        locale === "ar" ? "left-8" : "right-8"
                      }`}
                    >
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                    </div>
                  )}
                </div>
                <Button
                  type="submit"
                  className="h-12 px-8 bg-[rgb(249,130,47)] hover:bg-[rgb(210,95,28)] text-white mx-6  border-0 font-medium transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  {locale === "ar" ? "بحث" : "Search"}
                </Button>

                {/* Enhanced Search Suggestions Dropdown */}
                {showSearchSuggestions && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-2xl z-50 mt-2 max-h-96 overflow-y-auto">
                    {/* Recent Searches */}
                    {recentSearches.length > 0 && searchQuery.length === 0 && (
                      <div className="p-4 border-b border-gray-100">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            {locale === "ar"
                              ? "البحث الأخير"
                              : "Recent Searches"}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="sm"
                            onClick={clearRecentSearches}
                            className="text-xs text-gray-400 hover:text-gray-600 h-auto p-1"
                          >
                            {locale === "ar" ? "مسح" : "Clear"}
                          </Button>
                        </div>
                        {recentSearches.map((search, index) => (
                          <div
                            key={index}
                            onClick={() => handleRecentSearchClick(search)}
                            className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer rounded-lg transition-colors"
                          >
                            <Clock className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-700">
                              {search}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Categories */}
                    {filteredCategories.length > 0 && (
                      <div className="container mx-auto p-4 border-b border-gray-100 ">
                        <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3 flex items-center gap-2">
                          <Tag className="h-4 w-4" />
                          {locale === "ar"
                            ? "الفئات المقترحة"
                            : "Suggested Categories"}
                        </span>
                        {filteredCategories.map((category, index) => (
                          <div
                            key={index}
                            onClick={() => handleCategoryClick(category)}
                            className="container flex items-center gap-4 p-3 hover:bg-gray-50 cursor-pointer rounded-lg transition-colors"
                          >
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                              <Tag className="h-4 w-4 text-blue-600" />
                            </div>
                            <div className="text-sm font-medium text-gray-900 truncate">
                              {category.name}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Product Suggestions */}
                    {searchQuery.length >= 2 &&
                      searchSuggestions.length > 0 && (
                        <div className="p-4">
                          <span className="text-sm font-semibold text-gray-600 uppercase tracking-wide mb-3 flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" />
                            {locale === "ar"
                              ? "المنتجات المطابقة"
                              : "Matching Products"}
                          </span>
                          {searchSuggestions.map((product, index) => {
                            return (
                              <div
                                key={index}
                                onClick={() => handleSuggestionClick(product)}
                                className="relative flex items-center gap-4 p-3 hover:bg-gray-50 cursor-pointer rounded-lg transition-colors"
                              >
                                <ProductSuggestionCard
                                  key={index}
                                  product={product}
                                  locale={locale}
                                  isRTL={isRTL}
                                  onClick={handleSuggestionClick}
                                />
                              </div>
                            );
                          })}
                        </div>
                      )}

                    {/* No Results */}
                    {searchQuery.length >= 2 &&
                      searchSuggestions.length === 0 &&
                      !isSuggestionsLoading && (
                        <div className="p-6 text-center">
                          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Search className="h-6 w-6 text-gray-400" />
                          </div>
                          <div className="text-sm text-gray-500 mb-2">
                            {locale === "ar"
                              ? "لم يتم العثور على منتجات مطابقة"
                              : "No matching products found"}
                          </div>
                          <div className="text-xs text-gray-400">
                            {locale === "ar"
                              ? "جرب كلمات بحث مختلفة"
                              : "Try different search terms"}
                          </div>
                        </div>
                      )}

                    {/* Loading State */}
                    {isSuggestionsLoading && searchQuery.length >= 2 && (
                      <div className="p-6 text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-3"></div>
                        <div className="text-sm text-gray-500">
                          {locale === "ar" ? "جاري البحث..." : "Searching..."}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </form>
            </div>

            {/* Search Button - Mobile */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileSearchOpen(true)}
              className="lg:hidden h-10 w-10 hover:bg-gray-100"
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2 md:space-x-8">
              {/* Add UserProfile dropdown here if user is authenticated */}
              {isAuthenticated ? (
                <UserProfileDropdown />
              ) : (
                <div className="hidden lg:flex items-center space-x-2">
                  <Link
                    href="/login"
                    className="flex items-center space-x-1 text-gray-600 hover:text-[rgb(249,130,47)] transition-colors"
                  >
                    <User className="h-5 w-5" />
                    <span className="font-medium">
                      {locale === "ar" ? "تسجيل الدخول" : "Sign In"}
                    </span>
                  </Link>
                </div>
              )}

              {/* Wishlist */}
              <Button
                variant="ghost"
                size="icon"
                onClick={() => router.push("/wishlist")}
                className="relative h-10 w-10 hover:bg-[rgb(249,130,47)] transition-colors"
              >
                <Heart
                  className={`h-5 w-5 ${
                    wishlistItems.length > 0 ? "" : "text-gray-600"
                  }`}
                />
                {wishlistItems.length > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                    {wishlistItems.length}
                  </Badge>
                )}
              </Button>

              {/* Cart */}
              <div className="relative">
                <CartDrawer />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Navigation – Desktop */}
      <div className="hidden md:block">
        <CategoryNav variant="desktop" />
      </div>

      {/* Mobile Search Overlay */}
      {isMobileSearchOpen && (
        <div className="fixed inset-0 bg-white z-50 lg:hidden">
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-4 p-4 border-b border-gray-200">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileSearchOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
              <form onSubmit={handleSearch} className="flex-1 flex gap-2">
                <Input
                  type="search"
                  placeholder={
                    locale === "ar"
                      ? "ابحث عن المنتجات المميزة..."
                      : "Search for premium products..."
                  }
                  className={`flex-1 h-12 text-base ${
                    locale === "ar" ? "text-right" : "text-left"
                  }`}
                  value={searchQuery}
                  onChange={handleSearchInputChange}
                  onFocus={handleSearchInputFocus}
                  autoFocus
                />
                <Button
                  type="submit"
                  className="h-12 px-6 bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  <Search className="h-4 w-4" />
                </Button>
              </form>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {/* Recent Searches */}
              {recentSearches.length > 0 && searchQuery.length === 0 && (
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-semibold text-gray-500 uppercase flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      {locale === "ar"
                        ? "عمليات البحث الحديثة"
                        : "Recent Searches"}
                    </span>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={clearRecentSearches}
                      className="text-sm text-gray-400 hover:text-gray-600 p-2 h-auto"
                    >
                      {locale === "ar" ? "مسح" : "Clear"}
                    </Button>
                  </div>
                  {recentSearches.map((search, index) => (
                    <div
                      key={index}
                      onClick={() => handleRecentSearchClick(search)}
                      className="flex items-center gap-3 p-3 hover:bg-gray-50 cursor-pointer rounded-lg"
                    >
                      <Clock className="h-5 w-5 text-gray-400" />
                      <span className="text-base text-gray-700">{search}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Categories */}
              {filteredCategories.length > 0 && (
                <div className="p-4 border-b border-gray-100">
                  <span className="text-sm font-semibold text-gray-500 uppercase mb-3 flex items-center gap-2">
                    <Tag className="h-4 w-4" />
                    {locale === "ar"
                      ? "الفئات المقترحة"
                      : "Suggested Categories"}
                  </span>
                  {filteredCategories.map((category, index) => (
                    <div
                      key={index}
                      onClick={() => handleCategoryClick(category)}
                      className="flex items-center gap-4 p-3 hover:bg-gray-50 cursor-pointer rounded-lg"
                    >
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                        <Tag className="h-4 w-4 text-blue-600" />
                      </div>
                      <div className="text-base font-medium text-gray-900">
                        {category.name}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Product Suggestions */}
              {searchQuery.length >= 2 && searchSuggestions.length > 0 && (
                <div className="p-4">
                  <span className="text-sm font-semibold text-gray-500 uppercase mb-3  flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" />
                    {locale === "ar"
                      ? "المنتجات المطابقة"
                      : "Matching Products"}
                  </span>
                  {searchSuggestions.map((product, index) => (
                    <ProductSuggestionCard
                      key={index}
                      product={product}
                      locale={locale}
                      isRTL={isRTL}
                      onClick={handleSuggestionClick}
                    />
                  ))}
                </div>
              )}

              {/* No Results */}
              {searchQuery.length >= 2 &&
                searchSuggestions.length === 0 &&
                !isSuggestionsLoading && (
                  <div className="p-8 text-center">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Search className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="text-base text-gray-500 mb-2">
                      {locale === "ar"
                        ? "لم يتم العثور على منتجات مطابقة"
                        : "No matching products found"}
                    </div>
                    <div className="text-sm text-gray-400">
                      {locale === "ar"
                        ? "جرب كلمات بحث مختلفة"
                        : "Try different search terms"}
                    </div>
                  </div>
                )}

              {/* Loading State */}
              {isSuggestionsLoading && searchQuery.length >= 2 && (
                <div className="p-8 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto mb-3"></div>
                  <div className="text-base text-gray-500">
                    {locale === "ar" ? "جاري البحث..." : "Searching..."}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black opacity-70 z-40 lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed top-0 left-0 bottom-0 w-80 max-w-[80vw] bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden">
            <div className="flex items-center justify-between  border-b border-gray-200">
              <div className="flex items-center">
                <Link
                  href={"/"}
                  className="p-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Image
                    src="/dukan-logo.svg"
                    alt={locale === "ar" ? "دكان عبدالعزيز" : "Dokan Abdelazez"}
                    width={120}
                    height={40}
                    className="object-contain"
                    priority
                  />
                </Link>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex flex-col h-full overflow-y-auto">
              <div className="p-3 space-y-4">
                {/* User Profile Section */}
                {isAuthenticated ? (
                  <UserProfileDropdown
                    onItemClick={() => setIsMobileMenuOpen(false)}
                  />
                ) : (
                  <div className="p-3 border-b border-gray-100">
                    <Link
                      href="/login"
                      className="flex items-center space-x-2 text-blue-600"
                      onClick={() => setIsMobileMenuOpen(false)} // also close on login
                    >
                      <User className="h-5 w-5" />
                      <span className="font-medium">
                        {locale === "ar" ? "تسجيل الدخول" : "Sign In"}
                      </span>
                    </Link>
                  </div>
                )}

                {/* Categories – Mobile */}
                <div className="block md:hidden">
                  <CategoryNav
                    variant="mobile"
                    onItemClick={() => setIsMobileMenuOpen(false)}
                  />
                </div>

                {/* <div>
                  <h3
                    className={`text-sm font-semibold text-gray-600 uppercase tracking-wide my-3 ${
                      isRTL ? "mr-3" : "ml-3"
                    }`}
                  >
                    {locale === "ar" ? "الفئات" : "Categories"}
                  </h3>
                  {categories.map((category, index) => (
                    <Link
                      key={index}
                      href={category.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block p-3 rounded-lg hover:bg-gray-50 transition-colors text-gray-900 font-medium"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div> */}
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
