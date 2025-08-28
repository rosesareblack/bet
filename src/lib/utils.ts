import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function calculateConfidence(factors: number[]): number {
  if (factors.length === 0) return 0
  const average = factors.reduce((sum, factor) => sum + factor, 0) / factors.length
  return Math.round(average * 100) / 100
}

export function highlightText(text: string, query: string): string {
  if (!query) return text
  const regex = new RegExp(`(${query})`, 'gi')
  return text.replace(regex, '<mark class="bg-legal-gold/20">$1</mark>')
}

console.log('Utils loaded successfully')