"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import {
  ArrowUpRightIcon,
  BellIcon,
  ChevronDownIcon,
  FileTextIcon,
  HelpCircleIcon,
  LayoutDashboardIcon,
  MailIcon,
  MoonStarIcon,
  PackageIcon,
  PercentIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
  SunIcon,
  TargetIcon,
  UsersIcon,
  WalletIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type AxuloPage =
  | "dashboard"
  | "analytics"
  | "transactions"
  | "invoices"
  | "products"
  | "customers"
  | "campaigns"
  | "discounts"
  | "settings"
  | "help"

const NAV_MAIN = [
  { key: "dashboard", label: "Dashboard", href: "/dashboard", icon: LayoutDashboardIcon },
  { key: "analytics", label: "Analytics", href: "/analytics", icon: TargetIcon },
  { key: "transactions", label: "Transactions", href: "/transactions", icon: WalletIcon },
  { key: "invoices", label: "Invoices", href: "/invoices", icon: FileTextIcon },
] as const

const NAV_FEATURES = [
  { key: "products", label: "Products", href: "/products", icon: PackageIcon, badge: "24" },
  { key: "customers", label: "Customers", href: "/customers", icon: UsersIcon },
  { key: "campaigns", label: "Campaigns", href: "/campaigns", icon: MailIcon },
  { key: "discounts", label: "Discounts", href: "/discounts", icon: PercentIcon },
] as const

const NAV_SYSTEM = [
  { key: "settings", label: "Settings", href: "/settings", icon: SettingsIcon },
  { key: "help", label: "Help Desk", href: "/help", icon: HelpCircleIcon },
] as const

const HERO_BARS = [
  { month: "Jan", cashflow: 30, trend: 24 },
  { month: "Feb", cashflow: 25, trend: 22 },
  { month: "Mar", cashflow: 46, trend: 29 },
  { month: "Apr", cashflow: 27, trend: 25 },
  { month: "May", cashflow: 35, trend: 31 },
  { month: "Jun", cashflow: 20, trend: 18 },
  { month: "Jul", cashflow: 29, trend: 26 },
]

const KPI = [
  { label: "My balance", value: "$20,520.32", change: "+1.5%" },
  { label: "Savings account", value: "$15,800.45", change: "+3.2%" },
  { label: "Investment portfolio", value: "$50,120.78", change: "+4.7%" },
]

const ACTIVITY = [
  { id: "INV_00076", name: "Software License", date: "17 Apr, 2026", price: "$25,500", status: "Completed" },
  { id: "INV_00075", name: "Cloud Hosting", date: "16 Apr, 2026", price: "$10,700", status: "Processing" },
  { id: "INV_00074", name: "Warehouse Rent", date: "15 Apr, 2026", price: "$12,800", status: "Completed" },
  { id: "INV_00073", name: "Vendor Settlement", date: "14 Apr, 2026", price: "$18,100", status: "Review" },
]

const PAGE_TEXT: Record<AxuloPage, { title: string; desc: string }> = {
  dashboard: { title: "Overview", desc: "Summary of overall business performance" },
  analytics: { title: "Analytics", desc: "Track behavior and channel efficiency" },
  transactions: { title: "Transactions", desc: "Monitor and reconcile payment movement" },
  invoices: { title: "Invoices", desc: "Manage outgoing billing and states" },
  products: { title: "Products", desc: "Keep inventory and catalog healthy" },
  customers: { title: "Customers", desc: "Understand segments and customer value" },
  campaigns: { title: "Campaigns", desc: "Launch and optimize outreach performance" },
  discounts: { title: "Discounts", desc: "Control promotions with margin safety" },
  settings: { title: "Settings", desc: "Configure workspace and preferences" },
  help: { title: "Help Desk", desc: "Resources, docs, and support channels" },
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === "dark"

  return (
    <Button
      variant="outline"
      size="icon-sm"
      className="h-8 w-8 rounded-lg border-(--axulo-border) bg-background hover:bg-accent"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
    >
      {isDark ? <SunIcon className="size-4" /> : <MoonStarIcon className="size-4" />}
    </Button>
  )
}

function statusStyle(status: string) {
  if (status === "Completed") return "bg-(--axulo-primary-soft) text-(--axulo-primary)"
  if (status === "Processing") return "bg-muted text-foreground"
  return "bg-muted text-muted-foreground"
}

function HeroBarChart() {
  return (
    <div className="h-72 w-full sm:h-80">
      <ResponsiveContainer>
        <BarChart data={HERO_BARS} barGap={8} margin={{ left: -10, right: 6, top: 10, bottom: 4 }}>
          <defs>
            <linearGradient id="axuloBar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--axulo-primary)" stopOpacity={0.95} />
              <stop offset="100%" stopColor="var(--axulo-primary)" stopOpacity={0.2} />
            </linearGradient>
            <linearGradient id="axuloTrack" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--axulo-primary)" stopOpacity={0.14} />
              <stop offset="100%" stopColor="var(--axulo-primary)" stopOpacity={0.03} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="color-mix(in oklab, var(--axulo-primary) 10%, transparent)" />
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <YAxis tickLine={false} axisLine={false} tickMargin={8} tickFormatter={(v) => `${v}k`} />
          <Tooltip
            cursor={{ fill: "color-mix(in oklab, var(--axulo-primary) 16%, transparent)", radius: 10 }}
            contentStyle={{
              borderRadius: 12,
              border: "1px solid var(--axulo-border)",
              backgroundColor: "var(--popover)",
            }}
            formatter={(value: number, name: string) => [
              `$${(value * 1000).toLocaleString()}`,
              name === "cashflow" ? "Cashflow" : "Trend",
            ]}
          />
          <Bar dataKey="trend" fill="url(#axuloTrack)" radius={[10, 10, 6, 6]} barSize={28} />
          <Bar dataKey="cashflow" fill="url(#axuloBar)" radius={[10, 10, 6, 6]} barSize={28} />
          <Line
            type="monotone"
            dataKey="trend"
            stroke="var(--axulo-primary)"
            strokeOpacity={0.75}
            strokeWidth={1.5}
            dot={{ r: 2.5, fill: "var(--axulo-primary)" }}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function DashboardContent() {
  return (
    <div className="space-y-3">
      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {KPI.map((item, index) => (
          <Card
            key={item.label}
            className={cn(
              "rounded-2xl border border-(--axulo-border) py-0 shadow-none",
              index === 0 && "bg-(--axulo-primary) text-(--axulo-primary-contrast)"
            )}
          >
            <CardHeader className="gap-1 px-4 py-3">
              <CardDescription
                className={cn(index === 0 ? "text-(--axulo-primary-contrast-soft)" : "text-muted-foreground")}
              >
                {item.label}
              </CardDescription>
              <CardTitle className="text-3xl tracking-tight">{item.value}</CardTitle>
              <p
                className={cn(
                  "inline-flex w-fit rounded-full px-2 py-0.5 text-xs",
                  index === 0
                    ? "bg-(--axulo-primary-contrast-soft)/20 text-(--axulo-primary-contrast)"
                    : "bg-(--axulo-primary-soft) text-(--axulo-primary)"
                )}
              >
                {item.change}
              </p>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-3 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Card className="rounded-2xl border border-(--axulo-border) py-0 shadow-none">
          <CardHeader className="px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="text-3xl tracking-tight">$342,323.44</CardTitle>
                <CardDescription>Cash flow with yearly projection</CardDescription>
              </div>
              <div className="inline-flex rounded-full bg-muted p-1 text-xs">
                <span className="rounded-full px-2 py-1 text-muted-foreground">Monthly</span>
                <span className="rounded-full bg-(--axulo-primary) px-2 py-1 text-(--axulo-primary-contrast)">
                  Yearly
                </span>
              </div>
            </div>
          </CardHeader>
          <CardContent className="px-3 pb-3 pt-0 sm:px-4">
            <HeroBarChart />
          </CardContent>
        </Card>

        <Card className="rounded-2xl border border-(--axulo-border) py-0 shadow-none">
          <CardHeader className="px-4 py-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Wallets</CardTitle>
              <Button variant="outline" size="sm" className="h-8 rounded-lg border-(--axulo-border)">
                <PlusIcon className="size-4" />
                Add
              </Button>
            </div>
            <CardDescription>Today 1 USD = 122.20 BDT</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2 px-4 pb-3 pt-0 sm:grid-cols-2">
            {[
              ["USD", "$22,678.00", "Active"],
              ["EUR", "€18,345.00", "Active"],
              ["BDT", "৳1,22,678.00", "Active"],
              ["GBP", "£15,000.00", "Inactive"],
            ].map(([name, amount, state]) => (
              <div key={name} className="rounded-xl border border-(--axulo-border) p-2.5">
                <p className="text-xs text-muted-foreground">{name}</p>
                <p className="text-2xl font-semibold tracking-tight">{amount}</p>
                <p className={cn("text-xs", state === "Active" ? "text-(--axulo-primary)" : "text-muted-foreground")}>
                  {state}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <Card className="rounded-2xl border border-(--axulo-border) py-0 shadow-none">
        <CardHeader className="px-4 py-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-lg">Recent Activities</CardTitle>
            <div className="flex w-full flex-wrap gap-2 sm:w-auto">
              <Input
                placeholder="Search"
                className="h-8 min-w-40 rounded-lg border-(--axulo-border) bg-background"
              />
              <Button variant="outline" size="sm" className="h-8 rounded-lg border-(--axulo-border)">
                Filter
                <ChevronDownIcon className="size-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="px-0 pb-1 pt-0">
          <Table>
            <TableHeader>
              <TableRow className="border-(--axulo-border) hover:bg-transparent">
                <TableHead className="px-4">Activity</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Price</TableHead>
                <TableHead className="pr-4 text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ACTIVITY.map((item) => (
                <TableRow key={item.id} className="border-(--axulo-border)">
                  <TableCell className="px-4 font-medium">{item.name}</TableCell>
                  <TableCell>{item.id}</TableCell>
                  <TableCell>{item.date}</TableCell>
                  <TableCell>{item.price}</TableCell>
                  <TableCell className="pr-4 text-right">
                    <span className={cn("rounded-full px-2 py-1 text-xs font-medium", statusStyle(item.status))}>
                      {item.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

function GenericPageContent({ page }: { page: AxuloPage }) {
  const blocks = [
    "Acquisition",
    "Revenue",
    "Retention",
    "Forecast",
  ]

  return (
    <div className="grid gap-3 lg:grid-cols-2">
      {blocks.map((block, i) => (
        <Card key={block} className="rounded-2xl border border-(--axulo-border) py-0 shadow-none">
          <CardHeader className="px-4 py-3">
            <CardTitle className="text-base">
              {PAGE_TEXT[page].title} · {block}
            </CardTitle>
            <CardDescription>Compact responsive panel with teal-first visual hierarchy.</CardDescription>
          </CardHeader>
          <CardContent className="px-4 pb-4 pt-0">
            <div className="h-24 rounded-xl border border-(--axulo-border) bg-linear-to-br from-(--axulo-primary-soft) to-transparent" />
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Updated 2m ago</span>
              <span className="inline-flex items-center gap-1 text-(--axulo-primary)">
                +{(i + 2) * 1.1}% <ArrowUpRightIcon className="size-3.5" />
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function AxuloPageBody({ page }: { page: AxuloPage }) {
  if (page === "dashboard") return <DashboardContent />
  return <GenericPageContent page={page} />
}

export function AxuloWorkspace({ page }: { page: AxuloPage }) {
  const pathname = usePathname()
  const pageText = PAGE_TEXT[page]

  const navLinkClass =
    "data-[active=true]:bg-(--axulo-primary) data-[active=true]:text-(--axulo-primary-contrast)"

  return (
    <SidebarProvider defaultOpen>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <Sidebar collapsible="icon" className="border-r border-(--axulo-border) bg-card">
          <SidebarHeader className="gap-2 p-3">
            <div className="flex items-center gap-2 px-1">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-(--axulo-primary) text-(--axulo-primary-contrast)">
                <SparklesIcon className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Axulo</p>
                <p className="text-xs text-muted-foreground">Finance OS</p>
              </div>
            </div>
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search"
                className="h-8 rounded-lg border-(--axulo-border) bg-background pl-8"
              />
            </div>
          </SidebarHeader>

          <SidebarSeparator />

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Main</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {NAV_MAIN.map((item) => {
                    const active = pathname === item.href
                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          asChild
                          isActive={active}
                          className={navLinkClass}
                          tooltip={item.label}
                        >
                          <Link href={item.href}>
                            <item.icon />
                            <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>Features</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {NAV_FEATURES.map((item) => {
                    const active = pathname === item.href
                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          asChild
                          isActive={active}
                          className={navLinkClass}
                          tooltip={item.label}
                        >
                          <Link href={item.href}>
                            <item.icon />
                            <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                        {item.badge ? <SidebarMenuBadge>{item.badge}</SidebarMenuBadge> : null}
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>General</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {NAV_SYSTEM.map((item) => {
                    const active = pathname === item.href
                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          asChild
                          isActive={active}
                          className={navLinkClass}
                          tooltip={item.label}
                        >
                          <Link href={item.href}>
                            <item.icon />
                            <span>{item.label}</span>
                          </Link>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-3 pt-1">
            <Card className="rounded-xl border border-(--axulo-border) py-2 shadow-none">
              <CardContent className="px-3 py-0">
                <p className="text-xs text-muted-foreground">Upgrade Pro</p>
                <p className="text-sm font-medium">Higher productivity with better organization.</p>
                <Button size="sm" className="mt-2 h-7 rounded-lg bg-(--axulo-primary) text-(--axulo-primary-contrast)">
                  Upgrade
                </Button>
              </CardContent>
            </Card>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset className="bg-transparent">
          <header className="sticky top-0 z-20 border-b border-(--axulo-border) bg-background/95 backdrop-blur-sm">
            <div className="flex h-14 items-center justify-between gap-2 px-3 sm:px-4">
              <div className="flex items-center gap-2">
                <SidebarTrigger className="h-8 w-8 rounded-lg border border-(--axulo-border) bg-card" />
                <div className="hidden sm:block">
                  <p className="text-xs text-muted-foreground">Axulo</p>
                  <h1 className="text-sm font-semibold">{pageText.title}</h1>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <ThemeToggle />
                <Button variant="outline" size="icon-sm" className="h-8 w-8 rounded-lg border-(--axulo-border)">
                  <BellIcon className="size-4" />
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="h-8 rounded-lg bg-(--axulo-primary) px-3 text-(--axulo-primary-contrast) hover:opacity-90">
                      <PlusIcon className="size-4" />
                      Add New
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-2xl border border-(--axulo-border)">
                    <DialogHeader>
                      <DialogTitle>Create a new item</DialogTitle>
                      <DialogDescription>
                        Axulo modal flow powered by shadcn dialog.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-2">
                      <Input placeholder="Name" className="h-9 rounded-lg border-(--axulo-border)" />
                      <Input placeholder="Description" className="h-9 rounded-lg border-(--axulo-border)" />
                    </div>
                    <DialogFooter>
                      <Button variant="outline" className="rounded-lg border-(--axulo-border)">
                        Cancel
                      </Button>
                      <Button className="rounded-lg bg-(--axulo-primary) text-(--axulo-primary-contrast)">
                        Save
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </header>

          <main className="space-y-3 p-3 sm:p-4">
            <div className="space-y-0.5">
              <h2 className="text-2xl font-semibold tracking-tight">{pageText.title}</h2>
              <p className="text-sm text-muted-foreground">{pageText.desc}</p>
            </div>
            <Separator className="bg-(--axulo-border)" />
            <AxuloPageBody page={page} />
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

