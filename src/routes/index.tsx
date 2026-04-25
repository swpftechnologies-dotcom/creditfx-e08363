import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import {
  CheckCircle,
  Star,
  ChevronRight,
  Shield,
  TrendingUp,
  FileSearch,
  MessageSquare,
  Phone,
} from 'lucide-react'

export const Route = createFileRoute('/')({
  component: CreditRepairHome,
})

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
  {
    icon: FileSearch,
    title: 'Credit Report Analysis',
    description:
      'A thorough audit of all three major credit bureaus — Equifax, Experian, and TransUnion — to identify every inaccuracy, error, and disputable item dragging down your score.',
  },
  {
    icon: Shield,
    title: 'Dispute Filing & Follow-Up',
    description:
      'Professional dispute letters crafted and submitted on your behalf. Every response is tracked and escalated until resolved — no item is left behind.',
  },
  {
    icon: TrendingUp,
    title: 'Score Optimization Strategy',
    description:
      'Personalized recommendations to improve payment history, reduce utilization, and build positive credit lines so your score climbs faster.',
  },
  {
    icon: MessageSquare,
    title: 'Creditor Negotiation',
    description:
      'Direct negotiation with creditors and collection agencies to remove negative marks, settle debts favorably, and update reporting.',
  },
]

const steps = [
  {
    number: '01',
    title: 'Free Consultation',
    description:
      'Schedule a no-obligation call to review your current credit situation and define your goals.',
  },
  {
    number: '02',
    title: 'Credit Analysis',
    description:
      'Receive a detailed breakdown of every negative item on your reports and a clear action plan.',
  },
  {
    number: '03',
    title: 'Dispute & Negotiate',
    description:
      'The team files disputes and negotiates with bureaus and creditors on your behalf each month.',
  },
  {
    number: '04',
    title: 'Monitor Progress',
    description:
      'Track score improvements through a personal dashboard and monthly progress reports.',
  },
]

const plans = [
  {
    name: 'Starter',
    price: '$79',
    period: '/mo',
    description: 'For individuals with a few negative items needing basic repair.',
    features: [
      'Credit report analysis (1 bureau)',
      'Up to 5 disputes per month',
      'Monthly progress report',
      'Email support',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/mo',
    description: 'Most popular — comprehensive repair across all three bureaus.',
    features: [
      'Credit report analysis (3 bureaus)',
      'Unlimited disputes per month',
      'Creditor negotiation',
      'Score optimization roadmap',
      'Priority phone & email support',
      'Monthly progress report',
    ],
    highlighted: true,
  },
  {
    name: 'Premium',
    price: '$249',
    period: '/mo',
    description: 'Full-service repair plus identity protection and legal support.',
    features: [
      'Everything in Professional',
      'Identity theft protection',
      'Attorney-backed dispute letters',
      'Dedicated account manager',
      'Cease & desist letter drafting',
      'Bi-weekly progress calls',
    ],
    highlighted: false,
  },
]

const testimonials = [
  {
    name: 'Marcus T.',
    location: 'Atlanta, GA',
    rating: 5,
    quote:
      'My score jumped 87 points in just four months. I was finally able to qualify for a mortgage. CreditRevive changed my life.',
  },
  {
    name: 'Sandra R.',
    location: 'Dallas, TX',
    rating: 5,
    quote:
      'After a medical debt nightmare, I thought my credit was hopeless. The team removed 11 negative items and got me back on track within six months.',
  },
  {
    name: 'James L.',
    location: 'Chicago, IL',
    rating: 5,
    quote:
      'Professional, transparent, and results-driven. I could see every dispute in real time. Worth every penny of the monthly fee.',
  },
]

// ─── Helpers ─────────────────────────────────────────────────────────────────

function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

// ─── Sections ────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 text-white py-24 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <span className="inline-block bg-blue-500/30 text-blue-200 text-sm font-semibold px-4 py-1 rounded-full mb-6 tracking-wide uppercase">
          Trusted Credit Repair
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Rebuild Your Credit.{' '}
          <span className="text-yellow-400">Reclaim Your Future.</span>
        </h1>
        <p className="text-lg md:text-xl text-blue-100 mb-10 leading-relaxed">
          CreditRevive helps you remove errors, dispute negative items, and
          build a stronger credit profile — so you can qualify for the rates and
          opportunities you deserve.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#consultation"
            className="bg-yellow-400 text-blue-900 font-bold px-8 py-4 rounded-xl hover:bg-yellow-300 transition-colors text-lg"
          >
            Get a Free Consultation
          </a>
          <a
            href="#how-it-works"
            className="border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/10 transition-colors text-lg flex items-center justify-center gap-2"
          >
            See How It Works <ChevronRight size={20} />
          </a>
        </div>
        <p className="mt-8 text-blue-200 text-sm">
          No upfront fees · Results-based approach · Cancel anytime
        </p>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            What We Do For You
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            End-to-end credit repair services handled by certified specialists
            with a proven track record.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((s) => (
            <div
              key={s.title}
              className="flex gap-5 p-7 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="shrink-0 bg-blue-50 text-blue-700 rounded-xl p-3 h-fit">
                <s.icon size={28} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            How the Process Works
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            A straightforward, four-step system designed to deliver measurable
            results within the first 90 days.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center">
              <div className="text-5xl font-extrabold text-blue-100 mb-3 leading-none">
                {step.number}
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Choose the plan that fits your situation. No hidden fees, no
            long-term contracts.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 flex flex-col border ${
                plan.highlighted
                  ? 'bg-blue-800 text-white border-blue-800 shadow-xl scale-105'
                  : 'bg-white text-gray-900 border-gray-200 shadow-sm'
              }`}
            >
              {plan.highlighted && (
                <span className="self-start bg-yellow-400 text-blue-900 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
                  Most Popular
                </span>
              )}
              <h3
                className={`text-2xl font-extrabold mb-1 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}
              >
                {plan.name}
              </h3>
              <div className="flex items-end gap-1 mb-3">
                <span
                  className={`text-4xl font-extrabold ${plan.highlighted ? 'text-yellow-400' : 'text-blue-700'}`}
                >
                  {plan.price}
                </span>
                <span
                  className={`mb-1 text-sm ${plan.highlighted ? 'text-blue-200' : 'text-gray-400'}`}
                >
                  {plan.period}
                </span>
              </div>
              <p
                className={`text-sm mb-6 ${plan.highlighted ? 'text-blue-200' : 'text-gray-500'}`}
              >
                {plan.description}
              </p>
              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <CheckCircle
                      size={16}
                      className={`shrink-0 mt-0.5 ${plan.highlighted ? 'text-yellow-400' : 'text-blue-600'}`}
                    />
                    <span
                      className={plan.highlighted ? 'text-blue-100' : 'text-gray-600'}
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#consultation"
                className={`block text-center font-bold py-3 rounded-xl transition-colors ${
                  plan.highlighted
                    ? 'bg-yellow-400 text-blue-900 hover:bg-yellow-300'
                    : 'bg-blue-700 text-white hover:bg-blue-800'
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Real People. Real Results.
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Thousands of clients have rebuilt their credit and their confidence
            with CreditRevive.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{t.quote}"
              </p>
              <div>
                <p className="font-bold text-gray-900">{t.name}</p>
                <p className="text-gray-400 text-sm">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ConsultationForm() {
  const [fields, setFields] = useState({
    name: '',
    email: '',
    phone: '',
    creditScore: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    try {
      await fetch('/consultation-form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'consultation', ...fields }),
      })
      setSubmitted(true)
    } catch {
      setError('Something went wrong. Please try again or call us directly.')
    }
  }

  const inputClass =
    'w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition'

  if (submitted) {
    return (
      <section id="consultation" className="py-20 px-6 bg-blue-900 text-white">
        <div className="max-w-xl mx-auto text-center">
          <CheckCircle size={56} className="text-yellow-400 mx-auto mb-6" />
          <h2 className="text-3xl font-extrabold mb-4">
            You're on Your Way!
          </h2>
          <p className="text-blue-200 text-lg">
            A credit specialist will reach out within one business day to
            schedule your free consultation.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section id="consultation" className="py-20 px-6 bg-blue-900 text-white">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Request a Free Consultation
          </h2>
          <p className="text-blue-200 text-lg">
            Fill out the form and a specialist will contact you within one
            business day — no strings attached.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-white text-gray-900 rounded-2xl p-8 shadow-xl space-y-5"
        >
          <input type="hidden" name="form-name" value="consultation" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold mb-1">
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                className={inputClass}
                name="name"
                required
                placeholder="Jane Smith"
                value={fields.name}
                onChange={(e) => setFields({ ...fields, name: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                className={inputClass}
                name="email"
                type="email"
                required
                placeholder="jane@example.com"
                value={fields.email}
                onChange={(e) =>
                  setFields({ ...fields, email: e.target.value })
                }
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold mb-1">
                Phone Number
              </label>
              <input
                className={inputClass}
                name="phone"
                type="tel"
                placeholder="(555) 000-0000"
                value={fields.phone}
                onChange={(e) =>
                  setFields({ ...fields, phone: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">
                Estimated Credit Score
              </label>
              <select
                className={inputClass}
                name="creditScore"
                value={fields.creditScore}
                onChange={(e) =>
                  setFields({ ...fields, creditScore: e.target.value })
                }
              >
                <option value="">Select range</option>
                <option value="below-580">Below 580 (Poor)</option>
                <option value="580-669">580–669 (Fair)</option>
                <option value="670-739">670–739 (Good)</option>
                <option value="740+">740+ (Very Good / Excellent)</option>
                <option value="unknown">I don't know</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">
              Tell Us About Your Situation
            </label>
            <textarea
              className={`${inputClass} resize-none`}
              name="message"
              rows={4}
              placeholder="E.g., I have collections, late payments, or I was a victim of identity theft..."
              value={fields.message}
              onChange={(e) =>
                setFields({ ...fields, message: e.target.value })
              }
            />
          </div>
          {error && (
            <p className="text-red-600 text-sm font-medium">{error}</p>
          )}
          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 rounded-xl transition-colors text-lg"
          >
            Request My Free Consultation
          </button>
          <p className="text-gray-400 text-xs text-center">
            Your information is 100% confidential and never sold or shared.
          </p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <p className="text-white font-bold text-xl mb-2">CreditRevive</p>
        <p className="text-sm mb-6">
          Professional credit repair services for individuals and families.
        </p>
        <div className="flex justify-center gap-6 text-sm mb-6">
          <a href="#services" className="hover:text-white transition-colors">
            Services
          </a>
          <a href="#how-it-works" className="hover:text-white transition-colors">
            How It Works
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
          <a href="#testimonials" className="hover:text-white transition-colors">
            Testimonials
          </a>
          <a href="#consultation" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>
        <div className="flex justify-center items-center gap-2 text-sm mb-4">
          <Phone size={14} />
          <span>(800) 555-0199</span>
        </div>
        <p className="text-xs text-gray-600">
          © {new Date().getFullYear()} CreditRevive. Results may vary. Credit
          repair services are not guaranteed to improve your credit score.
        </p>
      </div>
    </footer>
  )
}

function Nav() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="/" className="text-blue-800 font-extrabold text-xl tracking-tight">
          CreditRevive
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          <a href="#services" className="hover:text-blue-700 transition-colors">
            Services
          </a>
          <a href="#how-it-works" className="hover:text-blue-700 transition-colors">
            How It Works
          </a>
          <a href="#pricing" className="hover:text-blue-700 transition-colors">
            Pricing
          </a>
          <a href="#testimonials" className="hover:text-blue-700 transition-colors">
            Testimonials
          </a>
        </div>
        <a
          href="#consultation"
          className="bg-blue-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-blue-800 transition-colors"
        >
          Free Consultation
        </a>
      </div>
    </nav>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────

function CreditRepairHome() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <ConsultationForm />
      </main>
      <Footer />
    </>
  )
}
