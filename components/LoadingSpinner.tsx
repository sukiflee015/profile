'use client'

import { motion } from 'framer-motion'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  text?: string
  fullScreen?: boolean
}

const LoadingSpinner = ({ 
  size = 'md', 
  text = 'Loading...', 
  fullScreen = false 
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16'
  }

  const containerClasses = fullScreen 
    ? 'fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50'
    : 'flex items-center justify-center p-8'

  return (
    <motion.div
      className={containerClasses}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="text-center">
        {/* Main Spinner */}
        <motion.div
          className={`${sizeClasses[size]} border-4 border-indigo-500/30 border-t-indigo-500 rounded-full mx-auto mb-4`}
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        {/* Pulsing Dots */}
        <div className="flex justify-center space-x-2 mb-4">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-indigo-500 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2
              }}
            />
          ))}
        </div>

        {/* Loading Text */}
        {text && (
          <motion.p
            className="text-slate-300 text-sm"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            {text}
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}

// Skeleton Loader Component
export const SkeletonLoader = ({ className = '' }: { className?: string }) => {
  return (
    <motion.div
      className={`bg-slate-700 rounded ${className}`}
      animate={{
        opacity: [0.5, 1, 0.5]
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    />
  )
}

// Card Skeleton
export const CardSkeleton = () => {
  return (
    <div className="card">
      <SkeletonLoader className="w-full h-40 mb-4" />
      <SkeletonLoader className="w-3/4 h-6 mb-2" />
      <SkeletonLoader className="w-1/2 h-4 mb-3" />
      <SkeletonLoader className="w-full h-16" />
    </div>
  )
}

// Progressive Loading Component
export const ProgressiveLoader = ({ progress }: { progress: number }) => {
  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex justify-between text-sm text-slate-400 mb-2">
        <span>Loading...</span>
        <span>{Math.round(progress)}%</span>
      </div>
      <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  )
}

export default LoadingSpinner