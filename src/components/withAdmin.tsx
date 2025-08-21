'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { jwtDecode } from 'jwt-decode'

interface JWTToken {
  role: string
  exp?: number
  [key: string]: any
}

interface WithAdminProps {
  children: React.ReactNode
}

export function WithAdmin({ children }: WithAdminProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const checkRole = () => {
      try {
        const token = localStorage.getItem('token')
        if (!token) throw new Error('No token found')

        const decoded: JWTToken = jwtDecode<JWTToken>(token)
        if (decoded.role !== 'admin') {
          alert('⚠️ Warning! Bạn không có quyền truy cập trang này!')
          router.replace('/')
          return
        }
      } catch (err) {
        console.warn('⚠️ Warning! Invalid token or no permission:', err)
        alert('⚠️ Warning! Bạn không có quyền truy cập trang này!')
        router.replace('/')
        return
      } finally {
        setLoading(false)
      }
    }

    checkRole()
  }, [router])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-10 w-10 border-b-4 border-red-500"></div>
      </div>
    )
  }

  return <>{children}</>
}
