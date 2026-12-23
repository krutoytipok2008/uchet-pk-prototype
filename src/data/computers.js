// Справочники для формы обслуживания
export const WORK_TYPES = [
  'Диагностика',
  'Плановая чистка',
  'Обновление ПО',
  'Ремонт'
]

export const PERFORMERS = [
  'Иванов А.С.',
  'Петров В.И.',
  'Сидоров К.М.',
  'Козлова Е.Н.',
  'Морозов Д.А.'
]

export const CONDITION_AFTER_WORK = [
  { value: 'working', label: 'Исправен' },
  { value: 'needs_attention', label: 'Требует внимания' },
  { value: 'repair', label: 'В ремонте' }
]

export const RELATED_PROBLEMS = [
  'Не загружается ОС',
  'Синий экран (BSOD)',
  'Перегрев',
  'Шум вентиляторов',
  'Медленная работа',
  'Не определяется накопитель',
  'Проблемы с сетью',
  'Неисправность блока питания',
  'Зависание системы',
  'Вирусное заражение',
  'Нет'
]

export const initialComputers = [
  {
    id: 1,
    name: 'ПК-001',
    inventoryNumber: 'INV-2023-001',
    location: 'Кабинет 101',
    status: 'working',
    specs: {
      cpu: 'Intel Core i5-12400',
      ram: '16 ГБ DDR4',
      storage: '512 ГБ SSD',
      gpu: 'Intel UHD Graphics 730',
      os: 'Windows 11 Pro'
    },
    addedDate: '2023-09-01',
    maintenanceHistory: [
      {
        id: 1,
        date: '2024-01-15',
        workType: 'Плановая чистка',
        description: 'Чистка от пыли, замена термопасты',
        performedBy: 'Иванов А.С.',
        conditionAfter: 'working',
        relatedProblem: 'Перегрев'
      },
      {
        id: 2,
        date: '2024-06-20',
        workType: 'Обновление ПО',
        description: 'Обновление ОС до Windows 11 23H2, установка драйверов',
        performedBy: 'Петров В.И.',
        conditionAfter: 'working',
        relatedProblem: 'Нет'
      }
    ]
  },
  {
    id: 2,
    name: 'ПК-002',
    inventoryNumber: 'INV-2023-002',
    location: 'Кабинет 101',
    status: 'needs_attention',
    specs: {
      cpu: 'AMD Ryzen 5 5600',
      ram: '16 ГБ DDR4',
      storage: '256 ГБ SSD + 1 ТБ HDD',
      gpu: 'NVIDIA GTX 1650',
      os: 'Windows 10 Pro'
    },
    addedDate: '2023-09-01',
    maintenanceHistory: [
      {
        id: 3,
        date: '2024-03-10',
        workType: 'Ремонт',
        description: 'Замена блока питания 550W',
        performedBy: 'Сидоров К.М.',
        conditionAfter: 'needs_attention',
        relatedProblem: 'Неисправность блока питания'
      }
    ]
  },
  {
    id: 3,
    name: 'ПК-003',
    inventoryNumber: 'INV-2023-003',
    location: 'Кабинет 102',
    status: 'repair',
    specs: {
      cpu: 'Intel Core i3-10100',
      ram: '8 ГБ DDR4',
      storage: '256 ГБ SSD',
      gpu: 'Intel UHD Graphics 630',
      os: 'Windows 10 Pro'
    },
    addedDate: '2023-09-15',
    maintenanceHistory: [
      {
        id: 4,
        date: '2024-07-01',
        workType: 'Диагностика',
        description: 'Не загружается ОС. Предварительно — неисправность HDD. Требуется замена накопителя.',
        performedBy: 'Иванов А.С.',
        conditionAfter: 'repair',
        relatedProblem: 'Не определяется накопитель'
      }
    ]
  },
  {
    id: 4,
    name: 'ПК-004',
    inventoryNumber: 'INV-2023-004',
    location: 'Кабинет 102',
    status: 'working',
    specs: {
      cpu: 'Intel Core i5-11400',
      ram: '16 ГБ DDR4',
      storage: '512 ГБ NVMe SSD',
      gpu: 'NVIDIA GTX 1660 Super',
      os: 'Windows 11 Pro'
    },
    addedDate: '2023-10-01',
    maintenanceHistory: []
  },
  {
    id: 5,
    name: 'ПК-005',
    inventoryNumber: 'INV-2024-001',
    location: 'Кабинет 205',
    status: 'decommissioned',
    specs: {
      cpu: 'Intel Core 2 Duo E8400',
      ram: '4 ГБ DDR2',
      storage: '160 ГБ HDD',
      gpu: 'Встроенная',
      os: 'Windows 7'
    },
    addedDate: '2020-01-15',
    maintenanceHistory: [
      {
        id: 5,
        date: '2024-02-28',
        workType: 'Диагностика',
        description: 'Морально устарел, не соответствует требованиям. Снят с учёта.',
        performedBy: 'Петров В.И.',
        conditionAfter: 'repair',
        relatedProblem: 'Медленная работа'
      }
    ]
  },
  {
    id: 6,
    name: 'ПК-006',
    inventoryNumber: 'INV-2024-002',
    location: 'Кабинет 205',
    status: 'working',
    specs: {
      cpu: 'AMD Ryzen 7 5800X',
      ram: '32 ГБ DDR4',
      storage: '1 ТБ NVMe SSD',
      gpu: 'NVIDIA RTX 3060',
      os: 'Windows 11 Pro'
    },
    addedDate: '2024-01-10',
    maintenanceHistory: []
  }
]
