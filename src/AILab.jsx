import {
  ArrowRight,
  Zap,
  Shield,
  Target,
  Clock,
  Code2,
  Database,
  Eye,
  Mic,
  BarChart3,
  Bot,
  CheckCircle2,
  Globe,
  Users,
  Briefcase,
  TrendingUp,
  Award,
} from 'lucide-react'

const AIV_URL = 'https://www.aiv-holdings.com'

const stats = [
  { value: '74%', label: 'не могут масштабировать AI', source: 'BCG, 2024' },
  { value: '95%', label: 'не имеют нужных команд', source: 'McKinsey, 2024' },
  { value: '52%', label: 'называют качество данных барьером', source: 'Statista, 2024' },
]

const principles = [
  {
    num: '1',
    title: 'Скорость без потери качества',
    desc: 'MVP за 4–6 недель. Первые результаты видны до окончания проекта.',
    icon: Clock,
    color: 'cyan',
  },
  {
    num: '2',
    title: 'Ваше IP — ваш актив',
    desc: 'Полный исходный код, документация и права на решение переходят к вам. Без привязки к вендору.',
    icon: Shield,
    color: 'purple',
  },
  {
    num: '3',
    title: 'Измеримый результат',
    desc: 'Каждый проект начинается с фиксации метрики успеха. Результат согласован до старта.',
    icon: Target,
    color: 'cyan',
  },
]

const phases = [
  {
    num: '01',
    title: 'Фаза 1 — Диагностика',
    duration: '1–2 недели',
    desc: 'Разбираем задачу, фиксируем KPI, согласовываем архитектуру.',
    result: 'Технический бриф + дорожная карта',
    icon: Target,
  },
  {
    num: '02',
    title: 'Фаза 2 — Разработка MVP',
    duration: '3–4 недели',
    desc: 'Строим решение (LLM/RAG/CV), тестируем на данных клиента, еженедельные демо.',
    result: 'Работающий MVP',
    icon: Code2,
  },
  {
    num: '03',
    title: 'Фаза 3 — Передача и запуск',
    duration: '1 неделя',
    desc: 'Деплой в production, обучение команды, передача исходного кода.',
    result: 'Решение работает самостоятельно',
    icon: Zap,
  },
]

const stack = [
  { num: '01', label: 'Поиск по документам', tech: 'RAG (Retrieval-Augmented Generation)', icon: Database },
  { num: '02', label: 'Автоматизация переписки и отчётов', tech: 'LLM-агенты', icon: Bot },
  { num: '03', label: 'Распознавание изображений и видео', tech: 'Computer Vision', icon: Eye },
  { num: '04', label: 'Прогноз спроса и рисков', tech: 'Predictive AI / ML', icon: BarChart3 },
  { num: '05', label: 'Голосовые интерфейсы', tech: 'Speech-to-Text + NLP', icon: Mic },
]

const audience = [
  {
    role: 'Собственник',
    color: 'cyan',
    items: [
      'Есть конкретная проблема — потери, узкое место, ручной процесс',
      'Хочу результат, а не пилот ради пилота',
    ],
  },
  {
    role: 'CEO / COO',
    color: 'purple',
    items: [
      'Понимаю, что AI нужен, но внутренней команды нет',
      'Нужна внешняя экспертиза с полной передачей IP',
    ],
  },
  {
    role: 'CDO / CTO',
    color: 'cyan',
    items: [
      'Хочу запустить MVP быстро',
      'Проверить гипотезу на реальных данных без привязки к вендору',
    ],
  },
]

const cases = [
  {
    id: 1,
    industry: 'Ритейл',
    client: 'Федеральный ритейлер',
    task: 'Долгий поиск регламентов и инструкций',
    solution: 'RAG-система по корпоративной базе знаний',
    result: 'Ответ с точной ссылкой — за секунды. До 80% обращений закрывается без руководителя.',
    metric: '80%',
    metricLabel: 'обращений без руководителя',
    color: 'cyan',
  },
  {
    id: 2,
    industry: 'Страхование',
    client: 'ПАО САК «Энергогарант»',
    task: 'Разрозненные AI-инструменты без интеграции',
    solution: 'Единая AI-платформа для клиентов и сотрудников',
    result: 'Безопасный контур, высокая доступность информации',
    color: 'purple',
  },
  {
    id: 3,
    industry: 'Агротехника',
    client: 'Крупнейший дилер РФ',
    task: 'Долгий поиск в технической документации',
    solution: 'AI-помощник (RAG) для B2B-консультантов',
    result: 'Секунды вместо минут. Менеджер консультирует клиента, не прерывая разговор.',
    metric: '×10',
    metricLabel: 'быстрее поиск',
    color: 'cyan',
  },
  {
    id: 4,
    industry: 'Производство',
    client: 'Крупный мясокомбинат',
    task: 'Ручной контроль дегустаций и медленный онбординг',
    solution: 'Computer Vision для подсчёта + AI-ассистент для торговых представителей',
    result: 'Автоматизация полевого сопровождения и контроля',
    color: 'purple',
  },
  {
    id: 5,
    industry: 'HR и ритейл',
    client: 'Сеть гипермаркетов, Дальний Восток',
    task: 'Линейный персонал говорит на нескольких языках, онбординг медленный',
    solution: 'AI-ассистент в личном кабинете сотрудника с поддержкой нескольких языков',
    result: 'Повышение эффективности онбординга в первый месяц без дополнительного HR',
    color: 'cyan',
  },
  {
    id: 6,
    industry: 'Промышленность',
    client: 'NDA, нефтегазовый завод',
    task: 'Отсутствие данных для обучения моделей обнаружения аномалий',
    solution: 'Цифровой двойник завода на реальном ПЛК, нейросетевые модели предсказания атак',
    result: 'Фундамент для промышленной аналитики аномалий. Синтетические данные для обучения.',
    color: 'purple',
  },
]

const scaleItems = [
  { label: '160 стран', sub: 'idChess, одобрено FIDE', icon: Globe },
  { label: 'Интер РАО + Citronics', sub: 'мониторинг ТЭЦ с дронами и CV', icon: Zap },
  { label: 'Сбер / МЧС', sub: 'прогнозирование паводков', icon: Shield },
  { label: 'МАИ', sub: 'система безопасности университетского кампуса', icon: Award },
]

const team = [
  {
    name: 'Тигран Мамиконян',
    role: 'Co-founder, IT Architecture & Strategy',
    color: 'cyan',
    items: [
      '22+ лет опыта',
      'KPMG, VTB Capital',
      'Harvard Business School',
    ],
  },
  {
    name: 'Эрнест Хачатурян',
    role: 'Co-founder, Business Development & Investment Relations',
    color: 'purple',
    items: [
      'FCCA (Fellow of ACCA)',
      '20+ лет в стратегии и управлении активами',
      'CEO Luding Group (60+ млрд руб.)',
      'Skolkovo Business School',
    ],
  },
  {
    name: 'Friflex',
    role: 'Технологический партнёр',
    color: 'cyan',
    items: [
      'Продукты в 160 странах, одобрены FIDE',
      '11+ Enterprise-кейсов: Интер РАО, Сбер/МЧС, МАИ',
      '5+ отраслевых наград: Workspace Digital Awards, Премия Рунета, «Технология года»',
    ],
  },
]

export default function AILab() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-200 font-sans">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href={AIV_URL} className="text-xl font-bold tracking-tight">
            <span className="text-[#00d4ff]">AI</span>
            <span className="text-white"> Lab</span>
          </a>
          <a
            href={AIV_URL}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            AI Ventures Holdings →
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-36 pb-24 md:pt-48 md:pb-36 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-950/20 via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-500/5 rounded-full blur-[140px]" />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-cyan-300 text-sm mb-8">
            <Zap size={14} />
            Часть экосистемы AI Ventures Holdings
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
            <span className="text-white">AI </span>
            <span className="text-[#00d4ff]">Lab</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-4 leading-relaxed font-medium">
            Превращаем конкретную бизнес-задачу<br className="hidden md:block" /> в работающее AI-решение за{' '}
            <span className="text-[#00d4ff] font-bold">4–6 недель.</span>
          </p>
          <p className="text-gray-500 mb-10 max-w-xl mx-auto">
            Бизнес-результат · Быстрый запуск · Измеримый эффект
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={AIV_URL}
              className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/20"
            >
              Начать диагностику
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#cases"
              className="flex items-center gap-2 px-8 py-4 text-gray-400 hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-all"
            >
              Смотреть кейсы
            </a>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-4">
            <span className="text-sm font-medium text-cyan-400 tracking-widest uppercase">Разрыв рынка</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-2">
              74% компаний не могут масштабировать AI
            </h2>
            <p className="text-gray-500 mt-2">Разрыв, который стоит компаниям денег</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {stats.map((s, i) => (
              <div key={i} className="gradient-border rounded-2xl p-8 text-center">
                <div className="text-5xl md:text-6xl font-extrabold text-[#00d4ff] mb-3">{s.value}</div>
                <div className="text-gray-300 font-medium mb-2">{s.label}</div>
                <div className="text-gray-600 text-sm">{s.source}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 gradient-border rounded-2xl p-6 md:p-8 flex gap-4 items-start">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center mt-0.5">
              <Zap size={20} className="text-purple-400" />
            </div>
            <p className="text-gray-300 leading-relaxed">
              Рынок предлагает два полюса:{' '}
              <span className="text-purple-400 font-medium">дорогие консультанты</span> (без реализации) и{' '}
              <span className="text-purple-400 font-medium">дешёвые инструменты</span> (без интеграции).{' '}
              Компании застревают между ними.
            </p>
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-cyan-400 tracking-widest uppercase">Экосистема</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Три уровня AI Ventures Holdings</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { num: '01', name: 'Board AI', sub: 'понять, что делать', active: false },
              { num: '02', name: 'AI Lab', sub: 'решить задачу', active: true },
              { num: '03', name: 'AI Twin', sub: 'масштабировать на операции', active: false },
            ].map((item, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 text-center border transition-all ${
                  item.active
                    ? 'border-[#00d4ff]/40 bg-[#00d4ff]/5 shadow-lg shadow-cyan-500/10'
                    : 'border-white/8 bg-white/[0.02]'
                }`}
              >
                <div className={`text-sm font-mono mb-3 ${item.active ? 'text-[#00d4ff]' : 'text-gray-600'}`}>
                  {item.num}
                </div>
                <div className={`text-2xl font-bold mb-2 ${item.active ? 'text-[#00d4ff]' : 'text-gray-400'}`}>
                  {item.name}
                </div>
                <div className="text-gray-500 text-sm">{item.sub}</div>
                {i < 2 && (
                  <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 text-gray-700 text-xl">›</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* For whom */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-purple-400 tracking-widest uppercase">Для кого</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              AI Lab — для тех, кто управляет бизнесом,<br className="hidden md:block" /> а не тестирует технологии
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {audience.map((a, i) => (
              <div key={i} className="gradient-border rounded-2xl p-8">
                <div
                  className={`text-lg font-bold mb-5 ${
                    a.color === 'cyan' ? 'text-[#00d4ff]' : 'text-purple-400'
                  }`}
                >
                  {a.role}
                </div>
                <ul className="space-y-3">
                  {a.items.map((item, j) => (
                    <li key={j} className="flex gap-3 items-start text-gray-400 text-sm leading-relaxed">
                      <CheckCircle2
                        size={16}
                        className={`flex-shrink-0 mt-0.5 ${
                          a.color === 'cyan' ? 'text-[#00d4ff]' : 'text-purple-400'
                        }`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 gradient-border rounded-2xl p-6 text-center">
            <p className="text-gray-300">
              Минимальный бюджет не установлен.{' '}
              <span className="text-[#00d4ff] font-semibold">
                Входная точка — одна задача с измеримым результатом.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-cyan-400 tracking-widest uppercase">Принципы</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Три принципа работы</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {principles.map((p, i) => {
              const Icon = p.icon
              return (
                <div key={i} className="gradient-border rounded-2xl p-8">
                  <div
                    className={`text-6xl font-extrabold mb-4 ${
                      p.color === 'cyan' ? 'text-[#00d4ff]' : 'text-purple-400'
                    }`}
                  >
                    {p.num}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3">{p.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Phases */}
      <section className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-cyan-400 tracking-widest uppercase">Процесс</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              От диагностики до запуска за{' '}
              <span className="text-[#00d4ff]">4–6 недель</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {phases.map((phase, i) => {
              const Icon = phase.icon
              return (
                <div key={i} className="gradient-border rounded-2xl p-8 relative">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-3xl font-extrabold text-[#00d4ff] font-mono">{phase.num}</span>
                    <span className="text-xs text-gray-500 border border-white/10 rounded-full px-3 py-1">
                      {phase.duration}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-2">{phase.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{phase.desc}</p>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 size={14} className="text-[#00d4ff]" />
                    <span className="text-[#00d4ff] font-medium">Результат:</span>
                    <span className="text-gray-400">{phase.result}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stack */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-cyan-400 tracking-widest uppercase">Технологии</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Технологический стек под каждую задачу</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {stack.map((s, i) => {
              const Icon = s.icon
              return (
                <div key={i} className="gradient-border rounded-xl p-6 flex items-center gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                    <Icon size={22} className="text-[#00d4ff]" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm">{s.label}</div>
                    <div className="text-white font-semibold">{s.tech}</div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="gradient-border rounded-xl p-6 flex items-center gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center">
              <Shield size={22} className="text-purple-400" />
            </div>
            <div>
              <span className="text-purple-400 font-bold">БЕЗОПАСНОСТЬ: </span>
              <span className="text-gray-300">
                Всё в контуре клиента — данные не покидают вашу инфраструктуру{' '}
                <span className="text-purple-400">(on-premise / частные облака)</span>.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Cases */}
      <section id="cases" className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-purple-400 tracking-widest uppercase">Кейсы</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">Что мы уже сделали</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {cases.map((c) => (
              <div key={c.id} className="gradient-border rounded-2xl p-8">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div
                      className={`text-xs font-semibold tracking-widest uppercase mb-1 ${
                        c.color === 'cyan' ? 'text-[#00d4ff]' : 'text-purple-400'
                      }`}
                    >
                      {c.industry}
                    </div>
                    <div className="text-gray-500 text-sm">{c.client}</div>
                  </div>
                  {c.metric && (
                    <div className="text-right">
                      <div
                        className={`text-3xl font-extrabold ${
                          c.color === 'cyan' ? 'text-[#00d4ff]' : 'text-purple-400'
                        }`}
                      >
                        {c.metric}
                      </div>
                      <div className="text-gray-600 text-xs">{c.metricLabel}</div>
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="text-gray-600 text-sm w-20 flex-shrink-0 pt-0.5">Задача</span>
                    <span className="text-gray-400 text-sm leading-relaxed">{c.task}</span>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-gray-600 text-sm w-20 flex-shrink-0 pt-0.5">Решение</span>
                    <span className="text-gray-300 text-sm leading-relaxed">{c.solution}</span>
                  </div>
                  <div className="flex gap-3">
                    <span
                      className={`text-sm w-20 flex-shrink-0 pt-0.5 font-medium ${
                        c.color === 'cyan' ? 'text-[#00d4ff]' : 'text-purple-400'
                      }`}
                    >
                      Результат
                    </span>
                    <span className="text-gray-300 text-sm leading-relaxed font-medium">{c.result}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Scale */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-cyan-400 tracking-widest uppercase">Масштаб</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Масштаб команды:{' '}
              <span className="text-[#00d4ff]">160 стран</span>,{' '}
              <span className="text-purple-400">11+ Enterprise-кейсов</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            {scaleItems.map((s, i) => {
              const Icon = s.icon
              return (
                <div key={i} className="gradient-border rounded-xl p-6 flex items-center gap-5">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                    <Icon size={22} className="text-[#00d4ff]" />
                  </div>
                  <div>
                    <div className="text-white font-bold">{s.label}</div>
                    <div className="text-gray-500 text-sm">{s.sub}</div>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="gradient-border rounded-2xl p-8 text-center">
            <span className="text-5xl font-extrabold text-[#00d4ff]">11+</span>
            <span className="text-gray-300 text-xl ml-4">успешных кейсов в Enterprise и GovTech</span>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-sm font-medium text-purple-400 tracking-widest uppercase">Команда</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4">
              Финансовая глубина + инженерная экспертиза
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <div key={i} className="gradient-border rounded-2xl p-8">
                <div
                  className={`text-xl font-bold mb-1 ${
                    member.color === 'cyan' ? 'text-white' : 'text-white'
                  }`}
                >
                  {member.name}
                </div>
                <div
                  className={`text-sm mb-6 ${
                    member.color === 'cyan' ? 'text-[#00d4ff]' : 'text-purple-400'
                  }`}
                >
                  {member.role}
                </div>
                <ul className="space-y-2">
                  {member.items.map((item, j) => (
                    <li key={j} className="flex gap-2 items-start text-gray-400 text-sm leading-relaxed">
                      <span
                        className={`flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full ${
                          member.color === 'cyan' ? 'bg-[#00d4ff]' : 'bg-purple-400'
                        }`}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why AI Lab */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold">
              Почему AI Lab,<br className="hidden md:block" /> а не консультанты или инструменты
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="gradient-border rounded-2xl p-8">
              <div className="text-[#00d4ff] font-bold text-sm tracking-widest uppercase mb-5">Бизнес-понимание</div>
              <ul className="space-y-2 text-gray-400">
                {['Финансы', 'Бизнес-процессы', 'Стратегия', 'Управление изменениями'].map((item, i) => (
                  <li key={i} className="flex gap-2 items-center">
                    <CheckCircle2 size={14} className="text-[#00d4ff]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="gradient-border rounded-2xl p-8">
              <div className="text-purple-400 font-bold text-sm tracking-widest uppercase mb-5">Инженерная реализация</div>
              <ul className="space-y-2 text-gray-400">
                {['ML / AI разработка', 'Data Engineering', 'DevOps / MLOps', 'Интеграции и масштабирование'].map((item, i) => (
                  <li key={i} className="flex gap-2 items-center">
                    <CheckCircle2 size={14} className="text-purple-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { num: '01', title: 'Закрываем оба пробела', desc: 'Финансовая глубина и операционный опыт + доказанная инженерная экспертиза' },
              { num: '02', title: 'Без привязки к вендору', desc: 'Полный исходный код и IP остаются у вас' },
              { num: '03', title: 'Скорость и результат', desc: 'Работающее MVP за 4–6 недель, а не долгие стратегии' },
            ].map((item, i) => (
              <div key={i} className="gradient-border rounded-xl p-6">
                <div className="text-[#00d4ff] font-mono text-sm mb-3">{item.num}</div>
                <div className="text-white font-semibold mb-2">{item.title}</div>
                <div className="text-gray-400 text-sm leading-relaxed">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="gradient-border rounded-3xl p-12 md:p-16" style={{ boxShadow: '0 0 80px rgba(0,212,255,0.05)' }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Следующий шаг — диагностика вашей задачи
            </h2>
            <p className="text-gray-400 mb-10 max-w-lg mx-auto leading-relaxed">
              Превратим вашу бизнес-проблему в работающее AI-решение за{' '}
              <span className="text-[#00d4ff] font-semibold">4–6 недель</span>.
            </p>
            <a
              href={AIV_URL}
              className="group inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl transition-all duration-300 shadow-lg shadow-cyan-500/20 text-lg"
            >
              Начать диагностику
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="text-gray-600 text-sm mt-6">aiv-holdings.com</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="text-xl font-bold mb-3">
            <span className="text-[#00d4ff]">AI</span>
            <span className="text-white"> Lab</span>
          </div>
          <p className="text-gray-600 text-sm">Часть экосистемы AI Ventures Holdings · aiv-holdings.com</p>
        </div>
      </footer>
    </div>
  )
}
