"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  FileText,
  Home,
  LayoutDashboard,
  LifeBuoy,
  Menu,
  Package,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useSelector } from "react-redux"
import { RootState } from "@/redux/app/store"
import { Link } from "@/i18n/routing"

interface SidebarProps {
  className?: string
}

interface RouteItem {
  title: string
  icon: React.ElementType
  href: string
  isActive: boolean
  subItems?: {
    title: string
    href: string
    isActive: boolean
  }[]
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({})
  const { vendor } = useSelector((state: RootState) => state.auth)

  const pathname = usePathname()

    useEffect(() => {
        setMobileOpen(false)
    }, [pathname])

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setMobileOpen(false)
            }
        }
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const routes: RouteItem[] = [
        {
        title: "Dashboard",
        icon: LayoutDashboard,
        href: `/vendor/${vendor?._id}/dashboard`,
        isActive: pathname === `/vendor/${vendor?._id}/dashboard`,
        },
        {
        title: "Insights",
        icon: BarChart3,
        href: "/analytics",
        isActive: pathname === "/analytics",
        },
        {
        title: "Products",
        icon: Package,
        href: `/vendor/${vendor?._id}/dashboard/products`,
        isActive: pathname.startsWith("/products"),
        subItems: [
            {
            title: "All Products",
            href: `/vendor/${vendor?._id}/dashboard/products`,
            isActive: pathname === `/vendor/${vendor?._id}/dashboard/products`,
            },
            {
            title: "Add New",
            href: `/vendor/${vendor?._id}/dashboard/products/new`,
            isActive: pathname === `/vendor/${vendor?._id}/dashboard/products/new`,
            },
        ],
        },
        {
        title: "Orders",
        icon: FileText,
        href: `/vendor/${vendor?._id}/dashboard/orders`,
        isActive: pathname.startsWith("/vendor/${vendor?._id}/dashboard/orders"),
        },
    ]

    const toggleMobileSidebar = () => {
        setMobileOpen(!mobileOpen)
    }

    const toggleCollapse = () => {
        setCollapsed(!collapsed)
    }

    const toggleDropdown = (title: string) => {
        if (collapsed) return 

        setOpenDropdowns((prev) => ({
        ...prev,
        [title]: !prev[title],
        }))
    }

    const isDropdownOpen = (title: string) => {
        return !!openDropdowns[title]
    }

  return (
    <>
      <Button 
        variant="ghost" 
        size="icon" 
        className="lg:hidden fixed top-4 right-4 z-50 h-10 w-10 bg-background border shadow-md" 
        onClick={toggleMobileSidebar}
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle sidebar</span>
      </Button>

      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden" 
          onClick={() => setMobileOpen(false)} 
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-40 h-full bg-background border-r transition-all duration-300 ease-in-out shadow-lg",
          collapsed ? "w-16" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
          className,
        )}
      >
        <div className="flex h-16 items-center justify-between px-3 sm:px-4 border-b">
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden h-8 w-8" 
              onClick={() => setMobileOpen(false)}
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close sidebar</span>
            </Button>

            <Button 
              variant="ghost" 
              size="icon" 
              className="hidden lg:flex h-8 w-8" 
              onClick={toggleCollapse}
            >
              {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              <span className="sr-only">{collapsed ? "Expand sidebar" : "Collapse sidebar"}</span>
            </Button>
          </div>

          <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
            {!collapsed && (
                <span className="min-w-0 flex-1">
                    <Image
                        src="/flocally-assets/Flocally.3.png"
                        alt="Flocally"
                        width={120}
                        height={40}
                        className="object-contain max-w-full h-auto"
                    />
                </span>
            )}
          </Link>
        </div>

        <div className="flex flex-col h-[calc(100%-4rem)] overflow-y-auto">
          <nav className="flex-1 px-2 py-4">
            <ul className="space-y-1">
              {routes.map((route) => (
                <li key={route.href} className={route.subItems ? "mb-2" : ""}>
                  {route.subItems ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(route.title)}
                        className={cn(
                          "flex items-center w-full font-medium text-blue-950 gap-3 px-3 py-2.5 rounded-md transition-colors hover:bg-muted/50",
                          route.isActive || isDropdownOpen(route.title) ? "bg-primary/10 text-primary" : "hover:bg-muted/50",
                          collapsed ? "justify-center" : "justify-start",
                        )}
                        title={collapsed ? route.title : undefined}
                      >
                        <route.icon className="h-5 w-5 flex-shrink-0" />
                        {!collapsed && (
                          <>
                            <span className="flex-1 text-left text-sm">{route.title}</span>
                            {isDropdownOpen(route.title) ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </>
                        )}
                      </button>

                      {!collapsed && isDropdownOpen(route.title) && (
                        <ul className="mt-1 ml-4 pl-2 border-l border-muted">
                          {route.subItems.map((subItem) => (
                            <li key={subItem.href}>
                              <Link
                                href={subItem.href}
                                className={cn(
                                  "flex items-center text-blue-950 gap-2 px-3 py-2 rounded-md transition-colors text-sm hover:bg-muted/50",
                                  subItem.isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted/50",
                                )}
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-current" />
                                <span>{subItem.title}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={route.href}
                      className={cn(
                        "flex items-center font-medium text-blue-950 gap-3 px-3 py-2.5 rounded-md transition-colors hover:bg-muted/50",
                        route.isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted/50",
                        collapsed ? "justify-center" : "justify-start",
                      )}
                      title={collapsed ? route.title : undefined}
                    >
                      <route.icon className="h-5 w-5 flex-shrink-0" />
                      {!collapsed && <span className="text-sm">{route.title}</span>}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto px-2 py-4 border-t">
            <ul className="space-y-1">
              <li>
                <Link
                  href="/dashboard/help"
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors hover:bg-muted/50",
                    pathname === "/dashboard/help" && "bg-muted",
                    collapsed ? "justify-center" : "justify-start",
                  )}
                  title={collapsed ? "Support" : undefined}
                >
                  {!collapsed && <span className="text-sm">Support</span>}
                  <LifeBuoy className="h-5 w-5 flex-shrink-0" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </aside>
    </>
  )
}
