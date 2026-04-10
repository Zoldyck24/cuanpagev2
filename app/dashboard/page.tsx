"use client"

import * as React from "react"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  Clock,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  Download,
  Eye,
  MapPin,
} from "lucide-react"
import { useAuth } from "@/contexts/auth-context"
import { DashboardNavbar } from "@/components/dashboard-navbar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

// Mock data for orders
const orders = [
  {
    id: "ORD-001",
    service: "Landing Page",
    date: "2024-01-15",
    deadline: "2024-02-01",
    status: "Dikerjakan",
    progress: 65,
  },
  {
    id: "ORD-002",
    service: "Company Profile",
    date: "2024-01-10",
    deadline: "2024-01-25",
    status: "Review",
    progress: 90,
  },
  {
    id: "ORD-003",
    service: "E-Commerce",
    date: "2024-01-05",
    deadline: "2024-02-15",
    status: "Pending",
    progress: 10,
  },
  {
    id: "ORD-004",
    service: "Portfolio Website",
    date: "2023-12-20",
    deadline: "2024-01-10",
    status: "Selesai",
    progress: 100,
  },
]

// Mock data for invoices
const invoices = [
  {
    id: "INV-001",
    amount: 2500000,
    status: "Lunas",
    dueDate: "2024-01-20",
  },
  {
    id: "INV-002",
    amount: 5000000,
    status: "Belum Bayar",
    dueDate: "2024-02-01",
  },
  {
    id: "INV-003",
    amount: 3500000,
    status: "Lunas",
    dueDate: "2024-01-15",
  },
]

const statusColors: Record<string, string> = {
  Pending: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Dikerjakan: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
  Review: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Selesai: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
}

const invoiceStatusColors: Record<string, string> = {
  Lunas: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  "Belum Bayar": "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
}

export default function DashboardPage() {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login")
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const activeOrders = orders.filter((o) => o.status !== "Selesai").length
  const completedOrders = orders.filter((o) => o.status === "Selesai").length
  const unpaidInvoices = invoices.filter((i) => i.status === "Belum Bayar").length

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardNavbar />

      <main className="container mx-auto px-4 py-8">
        {/* Greeting */}
        <h1 className="text-2xl font-bold text-foreground mb-8">
          Halo, {user.name}!
        </h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pesanan Aktif</p>
                <p className="text-3xl font-bold text-foreground mt-1">{activeOrders}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pesanan Selesai</p>
                <p className="text-3xl font-bold text-foreground mt-1">{completedOrders}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Invoice Belum Bayar</p>
                <p className="text-3xl font-bold text-foreground mt-1">{unpaidInvoices}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
            </div>
          </div>
        </div>

        {/* Pesanan Saya */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">Pesanan Saya</h2>
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>No. Pesanan</TableHead>
                  <TableHead>Layanan</TableHead>
                  <TableHead className="hidden md:table-cell">Tanggal</TableHead>
                  <TableHead className="hidden md:table-cell">Deadline</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden sm:table-cell">Progress</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium">{order.id}</TableCell>
                    <TableCell>{order.service}</TableCell>
                    <TableCell className="hidden md:table-cell">{order.date}</TableCell>
                    <TableCell className="hidden md:table-cell">{order.deadline}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          statusColors[order.status]
                        }`}
                      >
                        {order.status}
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-foreground rounded-full transition-all"
                            style={{ width: `${order.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {order.progress}%
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <Eye className="h-4 w-4" />
                          <span className="hidden sm:inline ml-1">Detail</span>
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 px-2"
                          asChild
                        >
                          <Link href={`/track/${order.id}`}>
                            <MapPin className="h-4 w-4" />
                            <span className="hidden sm:inline ml-1">Lacak</span>
                          </Link>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        {/* Invoice Saya */}
        <section className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4">Invoice Saya</h2>
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>No. Invoice</TableHead>
                  <TableHead>Jumlah</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="hidden sm:table-cell">Jatuh Tempo</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.id}</TableCell>
                    <TableCell>{formatCurrency(invoice.amount)}</TableCell>
                    <TableCell>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          invoiceStatusColors[invoice.status]
                        }`}
                      >
                        {invoice.status}
                      </span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">{invoice.dueDate}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="sm" className="h-8 px-2">
                          <Download className="h-4 w-4" />
                          <span className="hidden sm:inline ml-1">Download</span>
                        </Button>
                        {invoice.status === "Belum Bayar" && (
                          <Button size="sm" className="h-8 bg-foreground text-background hover:bg-foreground/90">
                            Bayar
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </section>

        {/* CTA Card */}
        <section>
          <div className="bg-foreground text-background rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold">Butuh website baru?</h3>
              <p className="text-background/70 mt-1">
                Wujudkan website impianmu bersama CuanPage
              </p>
            </div>
            <Button
              variant="secondary"
              className="bg-background text-foreground hover:bg-background/90 rounded-xl gap-2"
            >
              Mulai Project
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>
    </div>
  )
}
