'use client'

import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

interface CountUpNumberProps {
  end: number
  suffix?: string
  prefix?: string
  decimals?: number
  duration?: number
  className?: string
}

export default function CountUpNumber({
  end,
  suffix = '',
  prefix = '',
  decimals = 0,
  duration = 2.5,
  className = '',
}: CountUpNumberProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <span ref={ref} className={className}>
      {inView ? (
        <CountUp
          start={0}
          end={end}
          duration={duration}
          decimals={decimals}
          prefix={prefix}
          suffix={suffix}
          separator=","
        />
      ) : (
        `${prefix}0${suffix}`
      )}
    </span>
  )
}
