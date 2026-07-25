import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { socketConnectRequest, RootState } from 'modules'
import WebApp from '@twa-dev/sdk'

export default function LoadingOverlay({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch()
  const { userId } = useSelector((state: RootState) => state.user)
  const [progress, setProgress] = useState(0)
  const [dots, setDots] = useState('...')

  useEffect(() => {
    dispatch(socketConnectRequest())
  }, [dispatch])

  // Animated loading dots
  useEffect(() => {
    const interval = setInterval(() => {
      setDots(prev => prev.length >= 3 ? '.' : prev + '.')
    }, 500)
    return () => clearInterval(interval)
  }, [])

  // Simulated progress animation
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) return prev
        return prev + Math.random() * 15
      })
    }, 300)
    return () => clearInterval(interval)
  }, [])

  if (!userId) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, #0a0e27 0%, #1a1f3a 50%, #0f1419 100%)'
        }}>

        {/* Animated gradient orbs - Enhanced */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Purple/Blue glow - top left */}
          <div
            className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full opacity-40 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #8B5CF6 0%, #6366F1 40%, transparent 70%)',
              animation: 'float 12s ease-in-out infinite'
            }}
          />

          {/* Cyan/Teal glow - top right */}
          <div
            className="absolute -top-20 -right-40 w-[450px] h-[450px] rounded-full opacity-30 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #06B6D4 0%, #14B8A6 40%, transparent 70%)',
              animation: 'float 10s ease-in-out infinite reverse'
            }}
          />

          {/* Gold/Yellow glow - bottom right */}
          <div
            className="absolute -bottom-40 -right-40 w-[550px] h-[550px] rounded-full opacity-25 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #F59E0B 0%, #FBBF24 40%, transparent 70%)',
              animation: 'float 15s ease-in-out infinite'
            }}
          />

          {/* Pink accent glow - bottom left */}
          <div
            className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
            style={{
              background: 'radial-gradient(circle, #EC4899 0%, #F472B6 40%, transparent 70%)',
              animation: 'float 13s ease-in-out infinite reverse'
            }}
          />
        </div>

        {/* Animated grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
            animation: 'gridPulse 4s ease-in-out infinite'
          }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${8 + Math.random() * 10}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            />
          ))}
        </div>

        {/* Main content */}
        <div className="relative flex flex-col items-center gap-16 px-6 max-w-2xl w-full">

          {/* Logo with enhanced animations */}
          <div className="relative">
            {/* Outer rotating rings */}
            <div
              className="absolute inset-0 w-40 h-40 -m-8 rounded-full border-2 border-purple-500/20"
              style={{
                animation: 'spin 25s linear infinite'
              }}
            />
            <div
              className="absolute inset-0 w-36 h-36 -m-6 rounded-full border-2 border-cyan-500/15"
              style={{
                animation: 'spin 20s linear infinite reverse'
              }}
            />

            {/* Logo container with glassmorphism */}
            <div className="relative w-32 h-32 flex items-center justify-center">
              {/* Multi-layered glow */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-purple-500 via-cyan-500 to-pink-500 rounded-3xl blur-2xl opacity-60"
                style={{
                  animation: 'pulse 3s ease-in-out infinite'
                }}
              />
              <div
                className="absolute inset-0 bg-gradient-to-tr from-yellow-400 via-orange-500 to-red-500 rounded-3xl blur-xl opacity-40"
                style={{
                  animation: 'pulse 2.5s ease-in-out infinite reverse'
                }}
              />

              {/* Logo with glassmorphism effect */}
              <div
                className="relative w-full h-full rounded-3xl flex items-center justify-center shadow-2xl backdrop-blur-sm border border-white/10"
                style={{
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.9) 0%, rgba(99, 102, 241, 0.9) 50%, rgba(6, 182, 212, 0.9) 100%)'
                }}
              >
                {/* Crypto-style logo pattern */}
                <div className="relative w-20 h-20">
                  {/* Diamond shape */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-12 h-12 bg-white/90 transform rotate-45"
                      style={{
                        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                      }}
                    />
                  </div>
                  {/* Inner accent */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-6 h-6 bg-gradient-to-br from-purple-600 to-cyan-600 transform rotate-45"
                      style={{
                        clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Brand section with premium typography */}
          <div className="flex flex-col items-center gap-6">
            {/* Main title with gradient */}
            <div className="flex flex-col items-center gap-3">
              {/* MʀBᴇᴀsᴛ Cʜᴀʟʟᴇɴɢᴇ Logo Badge */}
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-br from-purple-500 via-cyan-500 to-pink-500 rounded-2xl opacity-60 blur-xl animate-pulse"></div>
                <div className="relative px-5 py-3 rounded-2xl backdrop-blur-md border border-white/20 flex items-center gap-3"
                  style={{
                    background: 'rgba(255, 255, 255, 0.08)'
                  }}>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
                    <i className="fas fa-bolt text-white text-lg"></i>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-gray-400 tracking-wider">TELEGRAM</span>
                  </div>
                </div>
              </div>

              <h1
                className="text-6xl font-black tracking-tight text-transparent bg-clip-text"
                style={{
                  background: 'linear-gradient(135deg, #A78BFA 0%, #60A5FA 50%, #34D399 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 30px rgba(167, 139, 250, 0.4))'
                }}
              >
                MʀBᴇᴀsᴛ Cʜᴀʟʟᴇɴɢᴇ
              </h1>

              {/* Subtitle with glassmorphism badge */}
              <div
                className="px-6 py-2.5 rounded-full backdrop-blur-md border border-white/20"
                style={{
                  background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.15), rgba(6, 182, 212, 0.15))'
                }}
              >
                <p className="text-sm text-white font-bold tracking-wide flex items-center gap-2">
                  <i className="fas fa-coins text-yellow-400 text-xs"></i>
                  Earn Crypto Watching Ads | MʀBᴇᴀsᴛ Cʜᴀʟʟᴇɴɢᴇ
                  <i className="fas fa-rocket text-cyan-400 text-xs"></i>
                </p>
              </div>
            </div>

            {/* Feature badges */}
            <div className="flex items-center gap-3 flex-wrap justify-center">
              {[
                { icon: 'fab fa-telegram-plane', text: 'Telegram Native', color: 'from-blue-400 to-cyan-400' },
                { icon: 'fas fa-bolt', text: 'Auto Rewards', color: 'from-yellow-400 to-orange-400' },
                { icon: 'fas fa-shield-alt', text: 'Instant Payouts', color: 'from-green-400 to-emerald-400' }
              ].map((feature, i) => (
                <div
                  key={i}
                  className="px-4 py-2 rounded-xl backdrop-blur-md border border-white/10 flex items-center gap-2 hover:scale-105 transition-transform"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    animation: `fadeInUp 0.6s ease-out ${i * 0.15}s backwards`
                  }}
                >
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.color} shadow-lg`}>
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.color} animate-ping absolute`}></div>
                  </div>
                  <i className={`${feature.icon} text-white text-xs`}></i>
                  <span className="text-xs text-gray-300 font-semibold">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Enhanced loading section */}
          <div className="flex flex-col items-center gap-6 w-full max-w-md">
            {/* Loading text */}
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
                    style={{
                      animation: `bounce 1.4s ease-in-out ${i * 0.2}s infinite`
                    }}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-400 font-medium">
                Initializing{dots}
              </p>
            </div>

            {/* Progress bar with enhanced styling */}
            <div className="w-full">
              <div
                className="w-full h-2 rounded-full overflow-hidden backdrop-blur-sm border border-white/5"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)'
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out relative"
                  style={{
                    width: `${Math.min(progress, 100)}%`,
                    background: 'linear-gradient(90deg, #8B5CF6 0%, #06B6D4 50%, #10B981 100%)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 3s linear infinite',
                    boxShadow: '0 0 20px rgba(139, 92, 246, 0.5)'
                  }}
                >
                  {/* Shimmer overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    style={{
                      animation: 'slideShimmer 2s linear infinite'
                    }}
                  />
                </div>
              </div>

              {/* Progress percentage */}
              <div className="mt-2 text-center">
                <span className="text-xs text-gray-500 font-mono">
                  {Math.min(Math.round(progress), 100)}%
                </span>
              </div>
            </div>

            {/* Status message */}
            <p className="text-xs text-gray-600 text-center max-w-xs">
              Connecting to blockchain network and securing your session
            </p>
          </div>

        </div>

        {/* CSS Animations */}
        <style>{`
          @keyframes float {
            0%, 100% { 
              transform: translate(0, 0) scale(1); 
            }
            33% { 
              transform: translate(30px, -30px) scale(1.1); 
            }
            66% { 
              transform: translate(-20px, 20px) scale(0.9); 
            }
          }
          
          @keyframes shimmer {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
          
          @keyframes slideShimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes bounce {
            0%, 80%, 100% { 
              transform: translateY(0) scale(1); 
            }
            40% { 
              transform: translateY(-10px) scale(1.1); 
            }
          }
          
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes gridPulse {
            0%, 100% { opacity: 0.03; }
            50% { opacity: 0.06; }
          }
        `}</style>
      </div>
    )
  }

  return <>{children}</>
}