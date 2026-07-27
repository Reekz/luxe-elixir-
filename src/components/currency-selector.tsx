"use client";

import { useState } from "react";
import { currencies, type CurrencyCode } from "@/lib/currencies";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";

interface CurrencySelectorProps {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
}

export function CurrencySelector({ value, onChange }: CurrencySelectorProps) {
  const [open, setOpen] = useState(false);
  const selected = currencies.find((c) => c.code === value);

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-gold hover:bg-gold/10 gap-1 font-body"
        >
          <span>{selected?.flag}</span>
          <span>{selected?.code}</span>
          <ChevronDown className="h-3 w-3 opacity-50" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-surface border-gold/20 min-w-[140px]">
        {currencies.map((currency) => (
          <DropdownMenuItem
            key={currency.code}
            onClick={() => {
              onChange(currency.code);
              setOpen(false);
            }}
            className={`text-cream-100 focus:bg-gold/10 focus:text-gold cursor-pointer ${
              currency.code === value ? "bg-gold/10 text-gold" : ""
            }`}
          >
            <span className="mr-2">{currency.flag}</span>
            <span className="font-medium">{currency.code}</span>
            <span className="ml-auto text-xs text-neutral-500">{currency.symbol}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
