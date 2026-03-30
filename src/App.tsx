import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Users, 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2, 
  BarChart3, 
  Briefcase, 
  GraduationCap, 
  Scale 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FAST_SERVICES = [
  {
    id: 'formacion',
    title: 'FORMACIÓN',
    icon: <GraduationCap className="w-8 h-8" />,
    description: 'No es teoría, es ejecución. Formamos a tu equipo en lo que realmente importa para mover la aguja del negocio.',
    items: [
      'Productividad de alto rendimiento',
      'Dominio de herramientas digitales',
      'Formación aplicada a procesos reales',
      'Programas adaptados a objetivos'
    ]
  },
  {
    id: 'asesoria',
    title: 'ASESORÍA',
    icon: <Scale className="w-8 h-8" />,
    description: 'Gestoría tradicional con mentalidad de startup. Cumplimiento impecable con enfoque estratégico.',
    items: [
      'Asesoría Fiscal inteligente',
      'Gestión Laboral proactiva',
      'Asesoría Legal corporativa',
      'Gestión administrativa moderna'
    ]
  },
  {
    id: 'soluciones',
    title: 'SOLUCIONES',
    icon: <BarChart3 className="w-8 h-8" />,
    description: 'Optimizamos lo que otros solo miran. Resultados tangibles en eficiencia y crecimiento.',
    items: [
      'Gestión de subvenciones y contratación',
      'Mentoría estratégica empresarial',
      'Optimización de procesos internos',
      'Análisis de áreas de mejora crítica'
    ]
  },
  {
    id: 'trabajo',
    title: 'TRABAJO',
    icon: <Briefcase className="w-8 h-8" />,
    description: 'Conectamos talento real con empresas que saben valorarlo. El puente entre la necesidad y la solución.',
    items: [
      'Bolsa de empleo especializada',
      'Conexión estratégica empresa-trabajador',
      'Apoyo en contratación bonificada',
      'Headhunting de perfiles clave'
    ]
  }
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/90 backdrop-blur-md py-4 border-b border-white/5' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-primary flex items-center justify-center">
            <span className="font-display font-bold text-lg">F</span>
          </div>
          <span className="font-display font-bold text-2xl tracking-tighter">FAST</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          <a href="#servicios" className="hover:text-brand-primary transition-colors">Servicios</a>
          <a href="#nosotros" className="hover:text-brand-primary transition-colors">Nosotros</a>
          <a href="#metodo" className="hover:text-brand-primary transition-colors">Método</a>
          <a href="#contacto" className="btn-primary text-xs">Contactar</a>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-surface border-b border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#servicios" onClick={() => setIsOpen(false)}>Servicios</a>
            <a href="#nosotros" onClick={() => setIsOpen(false)}>Nosotros</a>
            <a href="#metodo" onClick={() => setIsOpen(false)}>Método</a>
            <a href="#contacto" className="btn-primary text-center" onClick={() => setIsOpen(false)}>Contactar</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px]" />
    </div>

    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 border border-brand-primary/30 bg-brand-primary/5 text-brand-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
          <Zap className="w-3 h-3" /> Inteligencia Empresarial Aplicada
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] tracking-tighter mb-8">
          HACEMOS QUE LAS <span className="text-brand-primary italic">COSAS PASEN</span>.
        </h1>
        
        <p className="text-xl md:text-2xl text-white/60 max-w-2xl mb-10 leading-relaxed">
          No somos una gestoría. No somos una academia. Somos el motor estratégico que tu empresa necesita para ejecutar, optimizar y crecer sin fricción.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#servicios" className="btn-primary flex items-center justify-center gap-2 group">
            Ver Soluciones <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#metodo" className="btn-outline flex items-center justify-center">
            Nuestro Método
          </a>
        </div>
      </motion.div>
    </div>

    <div className="absolute bottom-10 left-6 flex items-center gap-4 text-[10px] font-bold tracking-widest text-white/30 uppercase">
      <span className="w-12 h-[1px] bg-white/20" />
      Resultados Reales. Sin Relleno.
    </div>
  </section>
);

const Services = () => (
  <section id="servicios" className="py-32 bg-brand-surface/30">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">ÁREAS DE <span className="text-brand-primary">IMPACTO</span></h2>
          <p className="text-lg text-white/50">Cuatro pilares diseñados para cubrir el ciclo completo de vida de una empresa moderna.</p>
        </div>
        <div className="text-right hidden md:block">
          <span className="text-8xl font-bold opacity-5 font-display">01-04</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
        {FAST_SERVICES.map((service, idx) => (
          <motion.div 
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-brand-dark p-8 group hover:bg-brand-primary transition-all duration-500 cursor-default"
          >
            <div className="text-brand-primary group-hover:text-white transition-colors mb-6">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold mb-4 tracking-tight group-hover:text-white">{service.title}</h3>
            <p className="text-sm text-white/50 group-hover:text-white/80 mb-8 leading-relaxed">
              {service.description}
            </p>
            <ul className="space-y-3">
              {service.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs font-medium text-white/40 group-hover:text-white/70">
                  <ChevronRight className="w-3 h-3 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Features = () => (
  <section id="nosotros" className="py-32 border-y border-white/5">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
      <div>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-8">
          EL FIN DE LA <span className="text-brand-primary italic">GESTIÓN PASIVA</span>.
        </h2>
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="w-12 h-12 shrink-0 border border-brand-primary/30 flex items-center justify-center text-brand-primary">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Mentalidad de Crecimiento</h4>
              <p className="text-white/50 text-sm leading-relaxed">No nos limitamos a presentar impuestos. Analizamos tus números para encontrar palancas de ahorro y reinversión.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 shrink-0 border border-brand-primary/30 flex items-center justify-center text-brand-primary">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Ejecución Inmediata</h4>
              <p className="text-white/50 text-sm leading-relaxed">Si detectamos una subvención o una ineficiencia, actuamos. Menos informes, más implementación.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 shrink-0 border border-brand-primary/30 flex items-center justify-center text-brand-primary">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-2">Talento Conectado</h4>
              <p className="text-white/50 text-sm leading-relaxed">Entendemos que una empresa es su gente. Optimizamos la contratación y formamos líderes internos.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="relative">
        <div className="aspect-square bg-brand-surface border border-white/10 p-12 flex flex-col justify-center">
          <div className="text-8xl font-bold text-brand-primary mb-4">FAST</div>
          <div className="text-2xl font-light tracking-widest text-white/30 uppercase mb-8">Propuesta de Valor</div>
          <p className="text-xl italic text-white/80 border-l-2 border-brand-primary pl-6">
            "Transformamos la burocracia en estrategia y la formación en resultados. Si no mejora tu cuenta de resultados, no es FAST."
          </p>
        </div>
        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-primary/20 blur-3xl rounded-full" />
      </div>
    </div>
  </section>
);

const Method = () => (
  <section id="metodo" className="py-32 bg-brand-dark">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">NUESTRO <span className="text-brand-primary">MÉTODO</span></h2>
        <p className="text-white/50 max-w-xl mx-auto">Un proceso circular diseñado para la mejora continua y el blindaje empresarial.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {[
          { step: '01', title: 'Diagnóstico Crítico', desc: 'Analizamos fiscalidad, procesos y equipo para detectar fugas de dinero y tiempo.' },
          { step: '02', title: 'Plan de Acción', desc: 'Diseñamos la hoja de ruta: desde la optimización fiscal hasta la formación del equipo.' },
          { step: '03', title: 'Ejecución y Control', desc: 'Implementamos las mejoras y monitorizamos resultados en tiempo real.' }
        ].map((item, idx) => (
          <div key={idx} className="relative group">
            <div className="text-6xl font-bold text-white/5 mb-4 group-hover:text-brand-primary/10 transition-colors">{item.step}</div>
            <h4 className="text-2xl font-bold mb-4">{item.title}</h4>
            <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
            {idx < 2 && <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[1px] bg-white/10" />}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Results = () => (
  <section className="py-32 bg-brand-primary text-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div>
          <div className="text-6xl font-bold mb-2">€2.4M</div>
          <div className="text-sm font-bold uppercase tracking-widest opacity-70">Subvenciones Gestionadas</div>
        </div>
        <div>
          <div className="text-6xl font-bold mb-2">+40%</div>
          <div className="text-sm font-bold uppercase tracking-widest opacity-70">Eficiencia en Procesos</div>
        </div>
        <div>
          <div className="text-6xl font-bold mb-2">500+</div>
          <div className="text-sm font-bold uppercase tracking-widest opacity-70">Profesionales Formados</div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contacto" className="py-32 bg-brand-surface">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8">¿HABLAMOS DE <span className="text-brand-primary">NEGOCIO</span>?</h2>
          <p className="text-xl text-white/60 mb-12">Si buscas una gestoría tradicional, hay miles ahí fuera. Si buscas un socio estratégico que impulse tu empresa, rellena el formulario.</p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <CheckCircle2 className="text-brand-primary w-6 h-6" />
              <span className="font-medium">Respuesta en menos de 24h</span>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 className="text-brand-primary w-6 h-6" />
              <span className="font-medium">Diagnóstico inicial sin compromiso</span>
            </div>
            <div className="flex items-center gap-4">
              <CheckCircle2 className="text-brand-primary w-6 h-6" />
              <span className="font-medium">Enfoque 100% orientado a ROI</span>
            </div>
          </div>
        </div>

        <div className="bg-brand-dark p-8 border border-white/10">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Nombre</label>
                <input type="text" className="w-full bg-brand-surface border border-white/10 px-4 py-3 focus:border-brand-primary outline-none transition-colors" placeholder="Tu nombre" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Empresa</label>
                <input type="text" className="w-full bg-brand-surface border border-white/10 px-4 py-3 focus:border-brand-primary outline-none transition-colors" placeholder="Nombre de tu empresa" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email Corporativo</label>
              <input type="email" className="w-full bg-brand-surface border border-white/10 px-4 py-3 focus:border-brand-primary outline-none transition-colors" placeholder="email@empresa.com" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">¿En qué área necesitas ayuda?</label>
              <select className="w-full bg-brand-surface border border-white/10 px-4 py-3 focus:border-brand-primary outline-none transition-colors appearance-none">
                <option>Formación</option>
                <option>Asesoría</option>
                <option>Soluciones</option>
                <option>Trabajo</option>
                <option>Pack Integral</option>
              </select>
            </div>
            <button className="btn-primary w-full py-4 text-sm tracking-widest uppercase font-bold">Enviar Solicitud</button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-20 border-t border-white/5 bg-brand-dark">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 mb-20">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 bg-brand-primary flex items-center justify-center">
              <span className="font-display font-bold text-sm">F</span>
            </div>
            <span className="font-display font-bold text-xl tracking-tighter">FAST</span>
          </div>
          <p className="text-white/30 text-xs max-w-xs">Formación, Asesoría, Soluciones y Trabajo. Inteligencia empresarial para negocios que no se detienen.</p>
        </div>
        
        <div className="flex gap-12 text-[10px] font-bold uppercase tracking-widest text-white/40">
          <div className="flex flex-col gap-4">
            <span className="text-white/20">Legal</span>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
            <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-white/20">Social</span>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>
      
      <div className="text-[10px] text-white/20 uppercase tracking-widest flex flex-col md:flex-row justify-between gap-4">
        <span>© 2026 FAST Business Intelligence. All rights reserved.</span>
        <span>Designed for High Performance.</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Features />
        <Method />
        <Results />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
