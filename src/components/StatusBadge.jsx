const statusConfig = {
  working: { label: 'Рабочий', className: 'bg-green-100 text-green-800' },
  needs_attention: { label: 'Требует внимания', className: 'bg-orange-100 text-orange-800' },
  repair: { label: 'В ремонте', className: 'bg-yellow-100 text-yellow-800' },
  decommissioned: { label: 'Выведен из учёта', className: 'bg-red-100 text-red-800' }
}

function StatusBadge({ status }) {
  const config = statusConfig[status] || { label: status, className: 'bg-gray-100 text-gray-800' }
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.className}`}>
      {config.label}
    </span>
  )
}

export default StatusBadge
