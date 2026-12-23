import { useState } from 'react'
import StatusBadge from './StatusBadge'
import { WORK_TYPES, PERFORMERS, CONDITION_AFTER_WORK, RELATED_PROBLEMS } from '../data/computers'

function ComputerCard({ computer, onBack, onAddMaintenance, onShowNotification }) {
  const [showMaintenanceForm, setShowMaintenanceForm] = useState(false)

  // Форма
  const [formData, setFormData] = useState({
    date: '',
    workType: '',
    performedBy: '',
    conditionAfter: '',
    relatedProblem: '',
    description: ''
  })
  const [errors, setErrors] = useState({})
  const [showValidationMessage, setShowValidationMessage] = useState(false)

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Убираем ошибку при вводе
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: false }))
      setShowValidationMessage(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Проверка 3: списанное оборудование
    if (computer.status === 'decommissioned') {
      onShowNotification('Недопустимое действие для списанного оборудования', 'error')
      return
    }

    // Проверка 1: валидация обязательных полей
    const newErrors = {}
    if (!formData.date) newErrors.date = true
    if (!formData.workType) newErrors.workType = true
    if (!formData.description.trim()) newErrors.description = true

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setShowValidationMessage(true)
      return
    }

    // Попытка сохранения (с обработкой ошибок)
    try {
      const record = {
        date: formData.date,
        workType: formData.workType,
        performedBy: formData.performedBy,
        conditionAfter: formData.conditionAfter,
        relatedProblem: formData.relatedProblem,
        description: formData.description
      }

      onAddMaintenance(computer.id, record)

      // Успех — сброс формы и закрытие
      setFormData({
        date: '',
        workType: '',
        performedBy: '',
        conditionAfter: '',
        relatedProblem: '',
        description: ''
      })
      setErrors({})
      setShowValidationMessage(false)
      setShowMaintenanceForm(false)
      onShowNotification('Запись успешно добавлена', 'success')
    } catch (err) {
      // Ошибка — не закрываем окно, сохраняем данные
      onShowNotification('Не удалось сохранить запись. Попробуйте позже', 'error')
    }
  }

  const handleCloseForm = () => {
    setShowMaintenanceForm(false)
    setErrors({})
    setShowValidationMessage(false)
  }

  const inputClass = (field) =>
    `w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors ${
      errors[field] ? 'border-red-400 bg-red-50 focus:ring-red-400 focus:border-red-400' : 'border-gray-300'
    }`

  return (
    <div>
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Назад к списку
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{computer.name}</h2>
                <p className="text-gray-500 mt-1">Инв. номер: {computer.inventoryNumber}</p>
              </div>
              <StatusBadge status={computer.status} />
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{computer.location}</span>
            </div>
          </div>

          {/* Specs */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Характеристики</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Процессор</p>
                  <p className="text-sm font-medium text-gray-900">{computer.specs.cpu}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-purple-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Оперативная память</p>
                  <p className="text-sm font-medium text-gray-900">{computer.specs.ram}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Накопитель</p>
                  <p className="text-sm font-medium text-gray-900">{computer.specs.storage}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Видеокарта</p>
                  <p className="text-sm font-medium text-gray-900">{computer.specs.gpu}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Операционная система</p>
                  <p className="text-sm font-medium text-gray-900">{computer.specs.os}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Дата добавления</p>
                  <p className="text-sm font-medium text-gray-900">{computer.addedDate}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Maintenance History */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">История обслуживания</h3>
              <button
                onClick={() => setShowMaintenanceForm(!showMaintenanceForm)}
                className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Добавить запись
              </button>
            </div>

            {/* Add Maintenance Form */}
            {showMaintenanceForm && (
              <form onSubmit={handleSubmit} className="mb-6 p-5 bg-gray-50 rounded-lg border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-4">Новая запись об обслуживании</h4>

                {/* Сообщение об ошибке валидации */}
                {showValidationMessage && (
                  <div className="mb-4 flex items-center gap-2 px-3 py-2 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Заполните обязательные поля
                  </div>
                )}

                <div className="space-y-4">
                  {/* Дата обслуживания */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Дата обслуживания <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => handleChange('date', e.target.value)}
                        className={`${inputClass('date')} pl-10`}
                      />
                    </div>
                  </div>

                  {/* Тип работ */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Тип работ <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.workType}
                      onChange={(e) => handleChange('workType', e.target.value)}
                      className={`${inputClass('workType')} bg-white`}
                    >
                      <option value="">— Выберите тип работ —</option>
                      {WORK_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  {/* Исполнитель */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Исполнитель</label>
                    <select
                      value={formData.performedBy}
                      onChange={(e) => handleChange('performedBy', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white transition-colors"
                    >
                      <option value="">— Выберите исполнителя —</option>
                      {PERFORMERS.map(name => (
                        <option key={name} value={name}>{name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Состояние после работ */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Состояние после работ</label>
                    <select
                      value={formData.conditionAfter}
                      onChange={(e) => handleChange('conditionAfter', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white transition-colors"
                    >
                      <option value="">— Выберите состояние —</option>
                      {CONDITION_AFTER_WORK.map(cond => (
                        <option key={cond.value} value={cond.value}>{cond.label}</option>
                      ))}
                    </select>
                  </div>

                  {/* Связанная проблема */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Связанная проблема</label>
                    <select
                      value={formData.relatedProblem}
                      onChange={(e) => handleChange('relatedProblem', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white transition-colors"
                    >
                      <option value="">— Выберите проблему —</option>
                      {RELATED_PROBLEMS.map(problem => (
                        <option key={problem} value={problem}>{problem}</option>
                      ))}
                    </select>
                  </div>

                  {/* Что сделано */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Что сделано <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                      rows={4}
                      placeholder="Опишите выполненные работы..."
                      className={`${inputClass('description')} resize-none`}
                    />
                  </div>

                  {/* Кнопки */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors"
                    >
                      Сохранить запись
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseForm}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-5 py-2 rounded-lg font-medium transition-colors"
                    >
                      Отмена
                    </button>
                  </div>
                </div>
              </form>
            )}

            {/* History Timeline */}
            {computer.maintenanceHistory.length === 0 ? (
              <div className="text-center py-8">
                <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <p className="text-gray-500">Записей об обслуживании пока нет</p>
              </div>
            ) : (
              <div className="space-y-4">
                {[...computer.maintenanceHistory].reverse().map((record) => (
                  <div key={record.id} className="relative pl-8 pb-4 border-l-2 border-gray-200 last:border-l-0">
                    <div className="absolute left-[-9px] top-0 w-4 h-4 bg-blue-500 rounded-full border-2 border-white"></div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {record.workType || record.type}
                          </span>
                          {record.conditionAfter && (
                            <StatusBadge status={record.conditionAfter} />
                          )}
                        </div>
                        <span className="text-xs text-gray-500 flex-shrink-0 ml-2">{record.date}</span>
                      </div>
                      <p className="text-sm text-gray-700 mb-2">{record.description}</p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                          </svg>
                          {record.performedBy}
                        </span>
                        {record.relatedProblem && record.relatedProblem !== 'Нет' && (
                          <span className="flex items-center gap-1">
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                            {record.relatedProblem}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Сводка</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Статус</span>
                <StatusBadge status={computer.status} />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Расположение</span>
                <span className="text-sm font-medium text-gray-900">{computer.location}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Обслуживаний</span>
                <span className="text-sm font-medium text-gray-900">{computer.maintenanceHistory.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">В эксплуатации с</span>
                <span className="text-sm font-medium text-gray-900">{computer.addedDate}</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Быстрые действия</h3>
            <div className="space-y-2">
              <button
                onClick={() => setShowMaintenanceForm(true)}
                className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-2 transition-colors"
              >
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Добавить обслуживание
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-2 transition-colors">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Редактировать
              </button>
              <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-gray-50 text-sm text-gray-700 flex items-center gap-2 transition-colors">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Печать карточки
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ComputerCard
