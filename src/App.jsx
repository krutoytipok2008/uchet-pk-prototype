import { useState, useEffect, useCallback } from 'react'
import ComputerList from './components/ComputerList'
import ComputerCard from './components/ComputerCard'
import AddComputerModal from './components/AddComputerModal'
import Notification from './components/Notification'
import { initialComputers } from './data/computers'

const STORAGE_KEY = 'uchet-pk-computers'

function loadComputers() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      return JSON.parse(stored)
    }
  } catch (e) {
    console.error('Ошибка загрузки данных из localStorage:', e)
  }
  return initialComputers
}

function saveComputers(computers) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(computers))
  } catch (e) {
    console.error('Ошибка сохранения данных в localStorage:', e)
    throw e
  }
}

function App() {
  const [computers, setComputers] = useState(loadComputers)
  const [selectedComputer, setSelectedComputer] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [notification, setNotification] = useState({ message: '', type: '' })

  // Сохранение в localStorage при каждом изменении computers
  useEffect(() => {
    saveComputers(computers)
  }, [computers])

  // Обновляем selectedComputer при изменении computers (чтобы бейдж обновлялся)
  useEffect(() => {
    if (selectedComputer) {
      const updated = computers.find(c => c.id === selectedComputer.id)
      if (updated) {
        setSelectedComputer(updated)
      }
    }
  }, [computers])

  const showNotification = useCallback((message, type) => {
    setNotification({ message, type })
  }, [])

  const closeNotification = useCallback(() => {
    setNotification({ message: '', type: '' })
  }, [])

  const filteredComputers = computers.filter(computer => {
    const matchesSearch = computer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      computer.inventoryNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      computer.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || computer.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleAddComputer = (newComputer) => {
    const updated = [...computers, { ...newComputer, id: Date.now(), maintenanceHistory: [] }]
    setComputers(updated)
    setShowAddModal(false)
  }

  const handleAddMaintenance = (computerId, record) => {
    setComputers(prevComputers => {
      const updated = prevComputers.map(c => {
        if (c.id === computerId) {
          const newRecord = {
            ...record,
            id: Date.now(),
          }
          const newHistory = [...c.maintenanceHistory, newRecord]

          // Обновляем статус компьютера согласно «Состоянию после работ»
          let newStatus = c.status
          if (record.conditionAfter && c.status !== 'decommissioned') {
            newStatus = record.conditionAfter
          }

          return {
            ...c,
            status: newStatus,
            maintenanceHistory: newHistory
          }
        }
        return c
      })
      return updated
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Notification */}
      <Notification
        message={notification.message}
        type={notification.type}
        onClose={closeNotification}
      />

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">УчетПК</h1>
                <p className="text-sm text-gray-500">Система учёта компьютерного оборудования</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Добавить ПК
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {selectedComputer ? (
          <ComputerCard
            computer={selectedComputer}
            onBack={() => setSelectedComputer(null)}
            onAddMaintenance={handleAddMaintenance}
            onShowNotification={showNotification}
          />
        ) : (
          <ComputerList
            computers={filteredComputers}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            onSelectComputer={setSelectedComputer}
          />
        )}
      </main>

      {/* Add Computer Modal */}
      {showAddModal && (
        <AddComputerModal
          onAdd={handleAddComputer}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  )
}

export default App
