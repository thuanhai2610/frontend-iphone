
'use client'

import React, { useState, useEffect } from 'react'
import { ChevronRight, Zap, Globe, Shield, Rocket, MapPin, Phone, Mail, Github, Linkedin } from 'lucide-react'
import { motion } from 'framer-motion'

interface FloatingParticle {
  id: number
  x: number
  y: number
  size: number
  speed: number
  opacity: number
}

// Animation variants for smooth transitions
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const UniqueLandingPage: React.FC = () => {
  const [particles, setParticles] = useState<FloatingParticle[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
    
    // Create particles
    const newParticles: FloatingParticle[] = []
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 1,
        speed: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.2
      })
    }
    setParticles(newParticles)

    // Animation loop for particles
    const animateParticles = () => {
      setParticles(prev => 
        prev.map(particle => ({
          ...particle,
          y: particle.y > 100 ? -5 : particle.y + particle.speed * 0.1,
          x: particle.x + Math.sin(Date.now() * 0.001 + particle.id) * 0.1
        }))
      )
    }

    const interval = setInterval(animateParticles, 50)
    return () => clearInterval(interval)
  }, [])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height
    })
  }

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden relative"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-r from-cyan-400 to-purple-400"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              opacity: particle.opacity,
              transform: `translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
              transition: 'transform 0.5s ease-out'
            }}
          />
        ))}
      </div>

      {/* Dynamic Gradient Overlay */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at ${mousePosition.x * 100}% ${mousePosition.y * 100}%, rgba(139, 92, 246, 0.3) 0%, transparent 50%)`
        }}
      />

      {/* Navigation */}
      <nav className={`relative z-10 p-6 transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            ThuanHaiTech
          </div>
     
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="text-center">
          <h1 className={`text-6xl md:text-8xl font-extrabold mb-8 transition-all duration-1500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
              Future
            </span>
            <br />
            <span className="text-white">is Now</span>
          </h1>
          
          <p className={`text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed transition-all duration-1500 delay-300 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            Khám phá thế giới công nghệ tiên tiến với những giải pháp độc đáo, 
            sáng tạo và đột phá cho tương lai số
          </p>

          <div className={`flex flex-col sm:flex-row gap-6 justify-center items-center transition-all duration-1500 delay-500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
            <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-white font-semibold text-lg transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 overflow-hidden">
              <span className="relative z-10 flex items-center">
                Bắt đầu ngay
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
            
            <button className="px-8 py-4 border-2 border-purple-400 rounded-full text-purple-400 font-semibold text-lg hover:bg-purple-400 hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-400/50">
              Tìm hiểu thêm
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32">
          {[
            { icon: Zap, title: "Tốc độ ánh sáng", desc: "Hiệu suất vượt trội với công nghệ AI tiên tiến" },
            { icon: Shield, title: "Bảo mật tuyệt đối", desc: "Mã hóa đa lớp bảo vệ dữ liệu của bạn" },
            { icon: Rocket, title: "Tương lai hóa", desc: "Giải pháp sẵn sàng cho thập kỷ tới" }
          ].map((feature, index) => (
            <div 
              key={feature.title}
              className={`group bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:border-purple-400/50 transition-all duration-500 hover:scale-105 hover:bg-white/10 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
              style={{ transitionDelay: `${800 + index * 200}ms` }}
            >
              <feature.icon className="w-12 h-12 text-purple-400 mb-6 group-hover:scale-110 group-hover:text-cyan-400 transition-all duration-300" />
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "99.9%", label: "Uptime" },
            { number: "1M+", label: "Người dùng" },
            { number: "150+", label: "Quốc gia" },
            { number: "24/7", label: "Hỗ trợ" }
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className={`text-center transition-all duration-1000 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
              style={{ transitionDelay: `${1200 + index * 100}ms` }}
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-400 text-lg">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="mt-32 py-16"
        >
          <div className="max-w-7xl mx-auto px-6">
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-bold text-white text-center mb-12"
            >
              Contact Us
            </motion.h2>
            <motion.div
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10"
            >
              {[
                {
                  icon: MapPin,
                  label: "Address",
                  value: "Quang Ngai City, Viet Nam",
                },
                {
                  icon: Phone,
                  label: "Phone",
                  value: "+84 0329 124 494",
                  href: "tel:+84 0329 124 494",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: "thuanhai2610@gmail.com",
                  href: "mailto:thuanhai2610@gmail.com",
                },
                {
                  icon: Github,
                  label: "GitHub",
                  value: "github.com/thuanhai2610",
                  href: "https://github.com/thuanhai2610",
                },
                {
                  icon: Linkedin,
                  label: "LinkedIn",
                  value: "linkedin.com/company/neotech",
                  href: "https://linkedin.com/company/neotech",
                },
              ].map((contact, index) => (
                <motion.div
                  key={contact.label}
                  variants={fadeInUp}
                  className="flex items-center gap-4 p-4 rounded-lg hover:bg-white/10 transition-all duration-300"
                  style={{ transitionDelay: `${100 * index}ms` }}
                >
                  <contact.icon className="w-8 h-8 text-cyan-400" />
                  <div>
                    <h3 className="text-lg font-semibold text-white">{contact.label}</h3>
                    {contact.href ? (
                      <a
                        href={contact.href}
                        className="text-gray-300 hover:text-purple-400 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {contact.value}
                      </a>
                    ) : (
                      <p className="text-gray-300">{contact.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>
      </main>

      {/* Floating Action Button */}
      <button className={`fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-20 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
        <Globe className="w-8 h-8 text-white mx-auto animate-spin" style={{ animationDuration: '8s' }} />
      </button>
    </div>
  )
}

export default UniqueLandingPage
