import { Trash2 } from 'lucide-react'

interface CustomerTableProps {
  customers: Customer[]
  onDelete: (id: string) => void
}

export default function CustomerTable({ customers, onDelete }: CustomerTableProps) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-white/5">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Full name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Phone</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Address</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Created</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-300 uppercase">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {customers.map((customer) => (
              <tr key={customer._id} className="hover:bg-white/5 transition-colors">
                <td className="px-6 py-4 font-medium text-white">{customer.fullName}</td>
                <td className="px-6 py-4 text-blue-300">{customer.email}</td>
                <td className="px-6 py-4 text-slate-300">{customer.phone || 'N/A'}</td>
                <td className="px-6 py-4 text-slate-300 max-w-xs truncate">{customer.address || 'N/A'}</td>
                <td className="px-6 py-4 text-slate-400">{new Date(customer.createdAt).toLocaleDateString('vi-VN')}</td>
                <td className="px-6 py-4">
                  <button
                    onClick={() => onDelete(customer._id)}
                    className="p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-lg transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}