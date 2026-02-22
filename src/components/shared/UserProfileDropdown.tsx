"use client";
import { useDispatch, useSelector } from "react-redux";
import {
  User,
  ChevronDown,
  Settings,
  LogOut,
  ShoppingBag,
  Package,
  Store,
  Heart,
  UserCheck,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLocale } from "next-intl";
import { Link, useRouter } from "@/i18n/routing";
import { logoutUser } from "@/redux/features/auth/authSlice";
import { RootState } from "@/redux/app/store";

interface UserProfileDropdownProps {
  onItemClick?: () => void;
}

export default function UserProfileDropdown({
  onItemClick,
}: UserProfileDropdownProps) {
  const locale = useLocale();
  const isRTL = locale === "ar";
  const router = useRouter();
  const dispatch = useDispatch();

  const { user, vendor, token } = useSelector((state: RootState) => state.auth);
  const isAuthenticated = !!token;
  const isVendor = !!vendor;
  const isCustomer = !!user;

  const handleLogout = () => {
    dispatch(logoutUser());
    router.push(`/`);
    onItemClick?.(); // Close menu
  };

  const getUserName = () => {
    if (isVendor && vendor) {
      return `${vendor.firstName} ${vendor.lastName}`;
    }
    if (isCustomer && user) {
      // Assuming user is a string that contains user data
      try {
        const userData = typeof user === "string" ? JSON.parse(user) : user;
        return userData.firstName
          ? `${userData.firstName} ${userData.lastName}`
          : userData.email;
      } catch {
        return user;
      }
    }
    return "User";
  };

  const getUserInitials = () => {
    const name = getUserName();
    return name
      .split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const getVendorMenuItems = () => [
    {
      icon: Store,
      label: isRTL ? "لوحة التحكم" : "Dashboard",
      href: `/vendor/${vendor?._id}/dashboard`,
      description: isRTL ? "إدارة متجرك" : "Manage your store",
    },
    {
      icon: Package,
      label: isRTL ? "المنتجات" : "Products",
      href: `/vendor/${vendor?._id}/dashboard/products`,
      description: isRTL ? "إدارة منتجاتك" : "Manage your products",
    },
    {
      icon: ShoppingBag,
      label: isRTL ? "الطلبات" : "Orders",
      href: `/vendor/${vendor?._id}/dashboard/orders`,
      description: isRTL ? "عرض الطلبات" : "View orders",
    },
  ];

  const getCustomerMenuItems = () => [
    {
      icon: ShoppingBag,
      label: isRTL ? "طلباتي" : "My Orders",
      href: `/orders`,
      description: isRTL ? "عرض طلباتك" : "View your orders",
    },
    {
      icon: Heart,
      label: isRTL ? "المفضلة" : "Wishlist",
      href: `/wishlist`,
      description: isRTL ? "المنتجات المفضلة" : "Your favorite products",
    },
    {
      icon: UserCheck,
      label: isRTL ? "الملف الشخصي" : "Profile",
      href: `/profile`,
      description: isRTL ? "إدارة ملفك الشخصي" : "Manage your profile",
    },
  ];

  if (!isAuthenticated) {
    return (
      <div className="flex items-center gap-2">
        <Link href={`/login`}>
          <Button
            size="sm"
            className="hidden md:flex bg-blue-950 hover:bg-blue-800"
          >
            <User className="h-4 w-4 mr-2" />
            {isRTL ? "تسجيل الدخول" : "Sign In"}
          </Button>
        </Link>
      </div>
    );
  }

  const menuItems = isVendor ? getVendorMenuItems() : getCustomerMenuItems();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-10 w-14 hover:bg-transparent hover:text-primary"
        >
          <ChevronDown className="h-3 w-3 ml-1 " />
          <Avatar className="h-8 w-8 hover:text-primary">
            <AvatarImage src="" alt={getUserName()} />
            <AvatarFallback className="bg-black text-primary font-bold">
              {getUserInitials()}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-64"
        align={isRTL ? "start" : "end"}
        side={isRTL ? "left" : "right"}
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-2">
            <p className="text-sm font-medium leading-none">{getUserName()}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {isVendor
                ? isRTL
                  ? "بائع"
                  : "Vendor"
                : isRTL
                ? "عميل"
                : "Customer"}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />

        {menuItems.map((item, index) => (
          <DropdownMenuItem key={index} asChild>
            <Link
              href={item.href}
              className="flex items-center gap-3 p-3 cursor-pointer"
              onClick={() => onItemClick?.()} // ✅ Close menu
            >
              <item.icon className="h-4 w-4" />
              <div className="flex flex-col">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-xs text-muted-foreground">
                  {item.description}
                </span>
              </div>
            </Link>
          </DropdownMenuItem>
        ))}

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={handleLogout} className="cursor-pointer">
          <LogOut className="h-4 w-4 mr-2" />
          <span>{isRTL ? "تسجيل الخروج" : "Sign Out"}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
