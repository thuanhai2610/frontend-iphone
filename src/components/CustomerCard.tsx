import { Mail, Phone, MapPin, Calendar, Trash2 } from 'lucide-react'

interface CustomerCardProps {
  customer: Customer
  onDelete: (id: string) => void
}

export default function CustomerCard({ customer, onDelete }: CustomerCardProps) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-white">{customer.fullName}</h3>
        <button
          onClick={() => onDelete(customer._id)}
          className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-all"
          title="Delete customer"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      
      <div className="space-y-2 text-sm">
        <div className="flex items-center text-slate-300">
          <Mail className="h-4 w-4 mr-2 text-blue-400" />
          {customer.email}
        </div>
        
        {customer.phone && (
          <div className="flex items-center text-slate-300">
            <Phone className="h-4 w-4 mr-2 text-green-400" />
            {customer.phone}
          </div>
        )}
        
        {customer.address && (
          <div className="flex items-center text-slate-300">
            <MapPin className="h-4 w-4 mr-2 text-orange-400" />
            {customer.address}
          </div>
        )}
        
        <div className="flex items-center text-slate-400 text-xs">
          <Calendar className="h-4 w-4 mr-2" />
          {new Date(customer.createdAt).toLocaleDateString('vi-VN')}
        </div>
      </div>
    </div>
  )
}