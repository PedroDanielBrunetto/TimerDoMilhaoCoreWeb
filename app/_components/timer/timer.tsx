"use client"

import { useState, useEffect } from "react"

const FlipNumber = ({ value, color }: { value: string; color: string }) => {
  const [displayValue, setDisplayValue] = useState(value)
  const [isFlipping, setIsFlipping] = useState(false)

  useEffect(() => {
    if (value !== displayValue) {
      setIsFlipping(true)
      setTimeout(() => {
        setDisplayValue(value)
        setIsFlipping(false)
      }, 150)
    }
  }, [value, displayValue])

  return (
    <div className="relative overflow-hidden h-5 w-6 flex items-center justify-center">
      <span
        className={`absolute transition-transform duration-300 ease-in-out font-mono font-semibold ${color} ${
          isFlipping ? "transform translate-y-full opacity-0" : "transform translate-y-0 opacity-100"
        }`}
      >
        {displayValue}
      </span>
      {isFlipping && (
        <span
          className={`absolute transition-transform duration-300 ease-in-out font-mono font-semibold ${color} transform -translate-y-full animate-[slideDown_0.3s_ease-in-out_forwards]`}
        >
          {value}
        </span>
      )}
    </div>
  )
}

export default function Timer() {
  const [time, setTime] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const targetDate = new Date("2025-12-31T23:59:59")

    const updateTimer = () => {
      const now = new Date()
      const diff = targetDate.getTime() - now.getTime()

      if (diff <= 0) {
        setTime({ years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365))
      const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30))
      const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTime({ years, months, days, hours, minutes, seconds })
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatNumber = (num: number) => num.toString().padStart(2, "0")

  return (
    <div className="flex items-center space-x-1">
      <style jsx>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
      `}</style>

      <div className="flex items-center space-x-1 text-sm">
        <FlipNumber value={formatNumber(time.years)} color="text-[#C6A661]" />
        <span className="text-[#9CA3AF]">:</span>
        <FlipNumber value={formatNumber(time.months)} color="text-[#C6A661]" />
        <span className="text-[#9CA3AF]">:</span>
        <FlipNumber value={formatNumber(time.days)} color="text-[#0BA360]" />
        <span className="text-[#9CA3AF]">:</span>
        <FlipNumber value={formatNumber(time.hours)} color="text-[#0BA360]" />
        <span className="text-[#9CA3AF]">:</span>
        <FlipNumber value={formatNumber(time.minutes)} color="text-[#374151]" />
        <span className="text-[#9CA3AF]">:</span>
        <FlipNumber value={formatNumber(time.seconds)} color="text-[#0b1820]" />
      </div>
    </div>
  )
}
