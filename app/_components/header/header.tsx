"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import Timer from "../timer/timer"

const navigation = [
  { name: "Início", href: "/" },
  { name: "Transações", href: "/transacoes" },
  { name: "Orçamentos", href: "/orcamentos" },
  { name: "Faturas", href: "/faturas" },
]

const moreItems = [
  { name: "Contas", href: "/contas" },
  { name: "Recorrências", href: "/recorrencias" },
  { name: "Relatórios", href: "/relatorios" },
  { name: "Categorias", href: "/categorias" },
  { name: "Alertas", href: "/alertas" },
  { name: "Configurações", href: "/configuracoes" },
  { name: "Ajuda", href: "/ajuda" },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E5E7EB] bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <Timer />
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-2 text-sm font-medium text-[#374151] hover:text-[#0b1820] hover:bg-[#E5E7EB]/50 rounded-md transition-colors"
              >
                {item.name}
              </Link>
            ))}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="px-3 py-2 text-sm font-medium text-[#374151] hover:text-[#0b1820] hover:bg-[#E5E7EB]/50 h-auto"
                >
                  Mais
                  <ChevronDown className="ml-1 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 bg-white border-[#E5E7EB]">
                {moreItems.map((item) => (
                  <DropdownMenuItem key={item.name} asChild>
                    <Link
                      href={item.href}
                      className="w-full px-3 py-2 text-sm text-[#374151] hover:text-[#0b1820] hover:bg-[#E5E7EB]/50 cursor-pointer"
                    >
                      {item.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-[#374151] hover:text-[#0b1820] hover:bg-[#E5E7EB]/50"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5E7EB] bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-base font-medium text-[#374151] hover:text-[#0b1820] hover:bg-[#E5E7EB]/50 rounded-md transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}

              <div className="pt-2 border-t border-[#E5E7EB] mt-2">
                <div className="px-3 py-2 text-xs font-semibold text-[#9CA3AF] uppercase tracking-wider">
                  Mais opções
                </div>
                {moreItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block px-3 py-2 text-base font-medium text-[#374151] hover:text-[#0b1820] hover:bg-[#E5E7EB]/50 rounded-md transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

            </div>
          </div>
        )}
      </div>
    </header>
  )
}
