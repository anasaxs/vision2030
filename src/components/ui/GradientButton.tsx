'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ReactNode } from 'react'

type GradientButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline' | 'gold' | 'green'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const variants = {
  primary:
    'bg-gold text-white hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]',
  secondary:
    'bg-black text-white border border-white/10 hover:border-white/30 hover:shadow-[0_0_30px_rgba(10,22,40,0.5)]',
  outline:
    'bg-transparent text-white border-2 border-white/30 hover:border-white hover:bg-white/5',
  gold: 'bg-gold text-white hover:shadow-[0_0_30px_rgba(212,168,83,0.35)]',
  green:
    'bg-royal-green text-white shadow-lg shadow-royal-green/25 hover:bg-royal-green/90 hover:shadow-royal-green/35',
}

const sizes = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3.5 text-base',
  lg: 'px-9 py-4.5 text-lg',
}

export default function GradientButton({
  href,
  children,
  variant = 'primary',
  size = 'md',
  className = '',
}: GradientButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={href}
        className={`inline-flex items-center gap-2 rounded-full font-semibold transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`}
      >
        {children}
      </Link>
    </motion.div>
  )
}
