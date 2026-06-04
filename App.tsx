/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle, 
  ChevronDown, 
  Menu, 
  X, 
  Star, 
  Lock, 
  Layers,
  Sparkles,
  ArrowRight,
  Heart,
  DollarSign,
  FileText,
  Mail,
  Instagram,
  HelpCircle,
  Clock,
  Unlock,
  ShieldCheck
} from 'lucide-react';

// Import our custom uploaded wedding marketing assets
import logoImage from './assets/images/logo.jpg';
import mulherImage from './assets/images/mulher_1.jpg';
import capaImage from './assets/images/capa.jpg';
import planilhaImage from './assets/images/planilha.jpg';
import contratosImage from './assets/images/contratos.jpg';
import checkImage from './assets/images/check.jpg';
import casalImage from './assets/images/casal.jpg';

// Dynamic layout mapping
const imagemLogo = logoImage;              // 1 slide: dentro do mockup do celular
const imagemMulher1 = mulherImage;         // 2 slide: imagem mulher 1
const imagemCapa = capaImage;             // 1 item do pack: imagem capa
const imagemPlanilha = planilhaImage;     // 2 imagem do pack: imagem planilha
const imagemContratos = contratosImage;   // 3 item do pack: imagem contratos
const imagemCheck = checkImage;           // imagem no mockup redondo

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  
  // FAQ items unrolling automatically or on toggle
  const faqs: FAQItem[] = [
    {
      id: 1,
      question: "É indicado para casamentos grandes e pequenos?",
      answer: "Sim! O guia se adapta a qualquer porte de casamento. Você poderá ajustar prazos e fornecedores conforme sua realidade."
    },
    {
      id: 2,
      question: "Preciso ter conhecimento prévio sobre organização ou planilhas?",
      answer: "Não! Tudo foi criado com linguagem simples, prática e fácil de aplicar. Mesmo quem nunca organizou um evento vai se sentir confiante."
    },
    {
      id: 3,
      question: "Como e quando receberei o acesso ao conteúdo?",
      answer: "Após a confirmação do pagamento, você receberá automaticamente em seu e-mail todos os materiais do Pack Inspire. Pagamentos via Pix e Cartão possuem liberação automática e normalmente são disponibilizados em poucos minutos. Você poderá acessar todo o conteúdo pelo computador, tablet ou celular, quando e onde quiser de forma simples e com acesso vitalício."
    }
  ];

  const handleFAQToggle = (id: number) => {
    setActiveFAQ(activeFAQ === id ? null : id);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Custom premium logotipo containing the user's uploaded logo without circle and enlarged
  const Logotipo = ({ className = "h-16 w-16" }: { className?: string }) => (
    <div className={`flex items-center justify-center ${className}`}>
      <img 
        src={logoImage} 
        alt="Logo Inspire" 
        className="max-h-full max-w-full object-contain animate-fadeIn" 
        referrerPolicy="no-referrer"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F3EDE4] font-sans text-base text-[#2F2F2F] selection:bg-[#8EA08F]/30 selection:text-[#2F2F2F] antialiased">
      
      {/* Decorative top bar */}
      <div className="h-1 bg-gradient-to-r from-[#8EA08F] via-[#D9895B] to-[#8EA08F] w-full"></div>

      {/* FLOATING HEADER - Elegant, exact logo green background `#86A391` */}
      <header id="header-bar" className="sticky top-0 z-50 bg-[#86A391] border-b border-[#718f7c]/40 transition-all duration-300 shadow-md text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
          
          <button 
            id="logo-button"
            onClick={() => scrollToSection('inicio')} 
            className="flex items-center gap-2 cursor-pointer focus:outline-none h-20 w-20 sm:h-22 sm:w-22"
            aria-label="Inspire Início"
          >
            <Logotipo className="h-full w-full" />
          </button>

          {/* Navigation Links */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-8 font-medium text-base font-sans text-white">
            <button onClick={() => scrollToSection('inicio')} className="hover:text-[#F3EDE4] cursor-pointer transition-colors py-2 focus:outline-none">Início</button>
            <button onClick={() => scrollToSection('beneficios')} className="hover:text-[#F3EDE4] cursor-pointer transition-colors py-2 focus:outline-none">Benefícios</button>
            <button onClick={() => scrollToSection('conteudo')} className="hover:text-[#F3EDE4] cursor-pointer transition-colors py-2 focus:outline-none">Conteúdo</button>
            <button onClick={() => scrollToSection('depoimentos')} className="hover:text-[#F3EDE4] cursor-pointer transition-colors py-2 focus:outline-none">Depoimentos</button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-[#F3EDE4] cursor-pointer transition-colors py-2 focus:outline-none">FAQ</button>
          </nav>

          <div className="hidden lg:flex items-center">
            <button 
              id="header-cta-desktop"
              onClick={() => scrollToSection('oferta')}
              className="bg-[#F3EDE4] text-[#2F2F2F] hover:bg-white active:scale-98 transition-all px-6 py-2.5 rounded-full text-sm tracking-wider font-semibold uppercase shadow-sm cursor-pointer flex items-center gap-2"
            >
              QUERO O PACK INSPIRE
              <ArrowRight className="w-4 h-4 text-[#86A391]" />
            </button>
          </div>

          <button 
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden p-2 rounded-lg text-white hover:bg-white/10 cursor-pointer transition-colors focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div id="mobile-nav-pane" className="lg:hidden bg-[#86A391] border-b border-[#718f7c]/40 px-4 pt-2 pb-6 flex flex-col gap-4 animate-fadeIn text-base text-white">
            <button onClick={() => scrollToSection('inicio')} className="text-left py-2.5 font-medium border-b border-white/10 text-white hover:text-[#F3EDE4] min-h-[44px] focus:outline-none">Início</button>
            <button onClick={() => scrollToSection('beneficios')} className="text-left py-2.5 font-medium border-b border-white/10 text-white hover:text-[#F3EDE4] min-h-[44px] focus:outline-none">Benefícios</button>
            <button onClick={() => scrollToSection('conteudo')} className="text-left py-2.5 font-medium border-b border-white/10 text-white hover:text-[#F3EDE4] min-h-[44px] focus:outline-none">Conteúdo</button>
            <button onClick={() => scrollToSection('depoimentos')} className="text-left py-2.5 font-medium border-b border-white/10 text-white hover:text-[#F3EDE4] min-h-[44px] focus:outline-none">Depoimentos</button>
            <button onClick={() => scrollToSection('faq')} className="text-left py-2.5 font-medium border-b border-white/10 text-white hover:text-[#F3EDE4] min-h-[44px] focus:outline-none">FAQ</button>
            
            <button 
              id="header-cta-mobile"
              onClick={() => scrollToSection('oferta')}
              className="bg-[#F3EDE4] text-[#2F2F2F] hover:bg-white active:scale-95 transition-all text-center py-3.5 rounded-xl font-bold uppercase text-base tracking-wider w-full focus:outline-none flex items-center justify-center gap-2 mt-2"
            >
              QUERO O PACK INSPIRE
              <ArrowRight className="w-4 h-4 text-[#86A391]" />
            </button>
          </div>
        )}
      </header>


      {/* 1. HERO SECTION / FIRST FOLD - Animate elements elegantly */}
      <section id="inicio" className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-[#F3EDE4]">
        
        {/* Glowing background circles replicating original screenshot blobs */}
        <div className="absolute top-[20%] left-[15%] w-96 h-96 bg-[#D9895B]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-[25%] right-[15%] w-96 h-96 bg-[#86A391]/15 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          
          {/* Centered Heading with Terracotta Color */}
          <motion.h1 
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-sans font-bold text-[#D9895B] text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl leading-[1.2] max-w-4xl mx-auto"
          >
            Você é capaz de organizar o<br />casamento dos seus sonhos!
          </motion.h1>

          {/* Centered Phone Mockup containing the weddingGuideCover (half size) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex justify-center relative"
          >
            <div className="absolute inset-0 flex items-center justify-center -z-10">
              <div className="w-[190px] h-[190px] bg-gradient-to-tr from-[#86A391]/20 to-[#D9895B]/20 rounded-full blur-xl animate-pulse"></div>
            </div>
            
            <div className="relative max-w-[140px] sm:max-w-[162px] w-full bg-white rounded-[20px] p-1.5 shadow-xl border-2 border-slate-800 transition-transform duration-300 hover:scale-[1.02]">
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-2 w-14 bg-slate-800 rounded-b-md z-20"></div>
              {/* Image Frame */}
              <div className="relative overflow-hidden rounded-[16px] aspect-[9/16] bg-[#86A391]/10">
                <img 
                  src={imagemCapa} 
                  alt="Mockup do Guia Definitivo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>

          {/* Copy description and secondary headings below image */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 space-y-6 max-w-3xl mx-auto px-4"
          >
            
            <h2 className="font-sans font-bold text-xl sm:text-2xl md:text-3xl text-[#86A391] leading-snug">
              O Pack Inspire Casamento na Prática vai te mostrar como
            </h2>

            <div className="w-12 h-0.5 bg-[#D9895B] mx-auto my-3"></div>

            <p className="font-sans text-base sm:text-lg text-[#2F2F2F]/80 leading-relaxed font-light space-y-2">
              <span>Planejamento estratégico, controle financeiro e orientações profissionais em cada passo.</span>
              <br className="hidden sm:inline" />
              <span>Mais do que ferramentas, o Pack Inspire entrega clareza, autonomia e a tranquilidade.</span>
              <br className="hidden sm:inline" />
              <span className="font-medium text-[#748775]">Criado por quem vive os bastidores de centenas de eventos de sucesso.</span>
            </p>

            {/* Sage Green Button */}
            <div className="pt-6">
              <motion.button 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                id="hero-cta"
                onClick={() => scrollToSection('oferta')}
                className="bg-[#86A391] hover:bg-[#718f7c] text-white font-sans font-bold text-base uppercase tracking-wider px-10 py-5 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer min-h-[50px]"
              >
                QUERO PLANEJAR COM LEVEZA E SEGURANÇA
              </motion.button>
            </div>

          </motion.div>

        </div>
      </section>


      {/* 2. PROBLEMA SECTION - Sage green `#86A391` background strip matching logo */}
      <section id="beneficios" className="py-16 md:py-24 bg-[#86A391] text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center font-sans">
            
            {/* Left Column: Image of Stressed Woman with Scroll Reveal */}
            <motion.div 
              initial={{ opacity: 0, x: -50, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="relative max-w-xs sm:max-w-sm w-full">
                {/* Elegant White Border Offset Frame */}
                <div className="absolute inset-0 border border-white rounded-3xl translate-x-3 translate-y-3 pointer-events-none"></div>
                <div className="relative aspect-square overflow-hidden rounded-3xl shadow-2xl bg-[#EFE5D8]/30">
                  <img 
                    src={imagemMulher1} 
                    alt="Noiva estressada e preocupada com o planejamento do casamento" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Column: Dynamic Stressed to Success Story Card */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6 text-left"
            >
              
              <h2 className="font-sans font-bold text-2xl sm:text-3xl md:text-4.5xl text-white leading-tight">
                Casar é um sonho, mas sem organização o planejamento vira estresse, culpa e frustração.
              </h2>

              <p className="font-sans text-base sm:text-lg text-white/90 font-light leading-relaxed">
                Sem direção, o tempo passa, os erros custam caro… e a ansiedade toma conta.
              </p>

              {/* White background card block styled elegantly inside the green folder section */}
              <div className="bg-white text-[#2F2F2F] p-8 rounded-2xl shadow-xl space-y-4 border border-[#EFE5D8]">
                <p className="font-sans text-base leading-relaxed text-[#2F2F2F]/90 font-light">
                  O Pack Inspire foi criado para noivos que querem economizar sem abrir mão de uma organização profissional.
                </p>
                <p className="font-sans text-base leading-relaxed text-[#2F2F2F] font-semibold">
                  Aqui, você terá o que realmente importa para tomar decisões conscientes, controlar o orçamento e garantir que tudo esteja sob controle até o grande dia.
                </p>
                
                <div className="flex items-center gap-2 text-[#D9895B] font-sans font-semibold text-sm pt-2">
                  <span className="text-lg">📌</span>
                  <span>Criado por uma produtora com mais de 10 anos de experiência em casamentos de alto padrão</span>
                </div>
              </div>

            </motion.div>

          </div>
        </div>
      </section>


      {/* 3. CONTEÚDO / O QUE ESTÁ INCLUSO - Centered layout with staggered entrance */}
      <section id="conteudo" className="py-16 md:py-24 bg-[#F3EDE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Main title */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-16 space-y-2"
          >
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#D9895B] leading-tight">
              O que está incluso no Pack
            </h2>
            <div className="w-12 h-0.5 bg-[#86A391] mx-auto mt-3"></div>
          </motion.div>

          <div className="space-y-16">
            
            {/* Item 1 (Wide row, centered) - Guia Definitivo do Casamento Inspire */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl mx-auto bg-white border border-[#EFE5D8] rounded-3xl p-8 sm:p-12 shadow-md flex flex-col items-center text-center space-y-8"
            >
              
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-widest text-[#86A391] font-bold">Item 1</span>
                <h3 className="font-sans font-bold text-2xl sm:text-3.5xl text-[#D9895B]">
                  Guia Definitivo do Casamento Inspire
                </h3>
              </div>

              {/* Centered mockup book cover with hover scale */}
              <div className="max-w-[260px] sm:max-w-[280px] w-full relative group">
                <div className="absolute inset-0 bg-[#86A391]/10 rounded-2xl translate-x-3 translate-y-3 pointer-events-none transition-transform group-hover:translate-x-1 duration-300"></div>
                <div className="relative border border-[#EFE5D8] rounded-2xl overflow-hidden shadow-lg aspect-[3/4] bg-[#F3EDE4] transition-all duration-300 group-hover:scale-[1.03]">
                  <img 
                    src={imagemCapa} 
                    alt="Capa do Guia Definitivo do Casamento Inspire" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Description */}
              <div className="max-w-2xl space-y-4">
                <p className="font-sans text-base text-[#2F2F2F]/85 leading-relaxed font-light">
                  Um passo a passo completo do noivado ao pós-casamento, com tarefas por fase, checklists, dicas práticas e profissionais.
                </p>
                <p className="font-sans text-base text-[#2F2F2F] font-medium italic flex items-center justify-center gap-2">
                  <span>💡</span>
                  <span>Você nunca mais vai se perguntar: “Será que estou esquecendo algo? Qual o próximo passo?”</span>
                </p>
              </div>

            </motion.div>


            {/* Item 2 & Item 3 - Side-by-side columns below */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto w-full">
              
              {/* Item 2: Planilha Financeira do Casamento Inspire */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-[#EFE5D8] rounded-3xl p-8 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-between text-center space-y-8 group"
              >
                
                <div className="space-y-2 w-full">
                  <span className="text-xs uppercase tracking-widest text-[#D9895B] font-bold">Item 2</span>
                  <h3 className="font-sans font-bold text-xl sm:text-2.5xl text-[#D9895B] min-h-[64px] flex items-center justify-center">
                    Planilha Financeira do Casamento Inspire
                  </h3>
                </div>

                <div className="max-w-[200px] w-full relative">
                  <div className="absolute inset-0 bg-[#D9895B]/10 rounded-2xl translate-x-2.5 translate-y-2.5 pointer-events-none"></div>
                  <div className="relative border border-[#EFE5D8] rounded-2xl overflow-hidden shadow-md aspect-square bg-[#F3EDE4] transition-all duration-300 group-hover:scale-[1.03]">
                    <img 
                      src={imagemPlanilha} 
                      alt="Planilha Financeira do Casamento Inspire" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="space-y-4 w-full">
                  <p className="font-sans text-base text-[#2F2F2F]/85 leading-relaxed font-light">
                    Organize todos os gastos do casamento com clareza e praticidade. Categorias prontas, margem para imprevistos e cálculo automático.
                  </p>
                  <p className="font-sans text-base text-[#2F2F2F] font-medium italic flex items-center justify-center gap-2">
                    <span>💡</span>
                    <span>Domine seu orçamento com segurança e leveza.</span>
                  </p>
                </div>

              </motion.div>

              {/* Item 3: Manual de Contratos Inspire */}
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white border border-[#EFE5D8] rounded-3xl p-8 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-between text-center space-y-8 group"
              >
                
                <div className="space-y-2 w-full">
                  <span className="text-xs uppercase tracking-widest text-[#86A391] font-bold">Item 3</span>
                  <h3 className="font-sans font-bold text-xl sm:text-2.5xl text-[#D9895B] min-h-[64px] flex items-center justify-center">
                    Manual de Contratos Inspire
                  </h3>
                </div>

                <div className="max-w-[200px] w-full relative">
                  <div className="absolute inset-0 bg-[#86A391]/10 rounded-2xl translate-x-2.5 translate-y-2.5 pointer-events-none"></div>
                  <div className="relative border border-[#EFE5D8] rounded-2xl overflow-hidden shadow-md aspect-square bg-[#F3EDE4] transition-all duration-300 group-hover:scale-[1.03]">
                    <img 
                      src={imagemContratos} 
                      alt="Manual de Contratos Inspire de Casamento" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                <div className="space-y-4 w-full">
                  <p className="font-sans text-base text-[#2F2F2F]/85 leading-relaxed font-light">
                    Checklist essencial para analisar contratos com fornecedores de forma simples, mesmo sem experiência jurídica.
                  </p>
                  <p className="font-sans text-base text-[#2F2F2F] font-medium italic flex items-center justify-center gap-2">
                    <span>💡</span>
                    <span>Evite riscos, entenda cláusulas e proteja seu investimento.</span>
                  </p>
                </div>

              </motion.div>

            </div>

          </div>

        </div>
      </section>


      {/* 4. SEÇÃO PRA QUEM É O PACK - Terracotta/orange solid row with motion */}
      <section className="py-16 md:py-24 bg-[#CB9E8C] text-white overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8"
        >
          
          <h2 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-white">
            Pra quem é o Pack Inspire
          </h2>

          <div className="w-12 h-0.5 bg-white/60 mx-auto"></div>

          <p className="font-sans text-lg text-white/95 leading-relaxed font-light max-w-2xl mx-auto">
            O Pack foi feito para você que:
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 sm:p-12 text-center max-w-2xl mx-auto border border-white/20 shadow-xl space-y-5">
            {[
              "Está noiva(o) e quer organizar seu casamento com autonomia",
              "Quer economizar sem perder qualidade",
              "Gosta de planejar e precisa de um guia para não se perder",
              "Tem pouco tempo e quer um material pronto, confiável e funcional",
              "Está cansada de informações soltas na internet e quer clareza"
            ].map((text, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                key={idx} 
                className="flex flex-col sm:flex-row items-center justify-center gap-2 text-base sm:text-lg"
              >
                <span className="text-xl leading-none flex-shrink-0">✅</span>
                <span className="font-sans font-light leading-relaxed text-white">{text}</span>
              </motion.div>
            ))}
          </div>

          <div className="pt-6">
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollToSection('oferta')}
              className="bg-white text-[#CB9E8C] hover:bg-[#F3EDE4] font-sans font-bold text-base uppercase tracking-wider px-10 py-5 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer inline-block"
            >
              QUERO O PACK INSPIRE COMPLETO
            </motion.button>
          </div>

        </motion.div>
      </section>


      {/* 5. DEPOIMENTOS - Animated review cards and matched page decoration */}
      <section id="depoimentos" className="py-16 md:py-24 bg-[#F3EDE4] overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-120px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto mb-16 space-y-2"
          >
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-[#D9895B]">
              Depoimentos
            </h2>
            <div className="w-12 h-0.5 bg-[#86A391] mx-auto mt-3"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Review 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="bg-[#EFE5D8]/40 border border-[#EFE5D8] rounded-2xl p-8 flex flex-col justify-between items-center gap-8 shadow-sm relative text-center"
            >
              <span className="absolute top-2 right-4 text-8xl font-serif text-[#D9895B]/10 leading-none select-none">“</span>
              
              <div className="space-y-4 flex flex-col items-center w-full">
                <div className="flex gap-1 justify-center">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-[#D9895B] text-[#D9895B]" />
                  ))}
                </div>
                <p className="font-sans text-base text-[#2F2F2F]/90 italic leading-relaxed font-light">
                  “Eu tinha medo de esquecer algo importante, mas o Guia Inspire me deu segurança e organização do início ao fim.”
                </p>
              </div>

              <div className="border-t border-[#EFE5D8] w-full pt-4 text-center">
                <h4 className="font-sans font-bold text-[#D9895B] text-base tracking-wide uppercase">JULIANA MOURA, NOIVA INSPIRE</h4>
              </div>
            </motion.div>

            {/* Review 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="bg-[#EFE5D8]/40 border border-[#EFE5D8] rounded-2xl p-8 flex flex-col justify-between items-center gap-8 shadow-sm relative text-center"
            >
              <span className="absolute top-2 right-4 text-8xl font-serif text-[#D9895B]/10 leading-none select-none">“</span>
              
              <div className="space-y-4 flex flex-col items-center w-full">
                <div className="flex gap-1 justify-center">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-[#D9895B] text-[#D9895B]" />
                  ))}
                </div>
                
                <p className="font-sans text-base text-[#2F2F2F]/90 italic leading-relaxed font-light">
                  “A planilha de orçamento salvou meu casamento! Eu consegui visualizar tudo e ainda reduzi custos com base no que aprendi no guia.”
                </p>
              </div>

              <div className="border-t border-[#EFE5D8] w-full pt-4 text-center">
                <h4 className="font-sans font-bold text-[#D9895B] text-base tracking-wide uppercase">CLÁUDIO E VANESSA, CASAL INSPIRE</h4>
              </div>
            </motion.div>

            {/* Review 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="bg-[#EFE5D8]/40 border border-[#EFE5D8] rounded-2xl p-8 flex flex-col justify-between items-center gap-8 shadow-sm relative text-center"
            >
              <span className="absolute top-2 right-4 text-8xl font-serif text-[#D9895B]/10 leading-none select-none">“</span>
              
              <div className="space-y-4 flex flex-col items-center w-full">
                <div className="flex gap-1 justify-center">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className="w-4 h-4 fill-[#D9895B] text-[#D9895B]" />
                  ))}
                </div>
                <p className="font-sans text-base text-[#2F2F2F]/90 italic leading-relaxed font-light">
                  “Me senti acompanhada o tempo todo, mesmo organizando sozinha. É como se a Inspire estivesse ali comigo.”
                </p>
              </div>

              <div className="border-t border-[#EFE5D8] w-full pt-4 text-center">
                <h4 className="font-sans font-bold text-[#D9895B] text-base tracking-wide uppercase">RENATA RODRIGUES, NOIVA INSPIRE</h4>
              </div>
            </motion.div>

          </div>

        </div>
      </section>


      {/* 6. SECTION METÁFORA VALOR - Warm sand/terracotta background split page block animate entrance */}
      <section className="py-16 md:py-24 bg-[#CB9E8C] text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Centered subheadline */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <h2 className="font-sans font-bold text-2xl sm:text-3xl md:text-4.5xl leading-tight">
              Planejar um casamento com estrutura profissional costuma sair caro
            </h2>
            <div className="w-12 h-0.5 bg-white/60 mx-auto mt-4"></div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Column: Image & cost comparison */}
            <motion.div 
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-8 text-center flex flex-col items-center"
            >
              <div className="relative max-w-xs sm:max-w-sm w-full">
                <div className="absolute inset-0 border border-white/60 rounded-full translate-x-3 translate-y-3 pointer-events-none"></div>
                <div className="relative aspect-square overflow-hidden rounded-full shadow-2xl bg-white/15">
                  <img 
                    src={imagemCheck} 
                    alt="Salão de casamento profissional decorado" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              <div className="space-y-4 max-w-md">
                <p className="font-sans text-base sm:text-lg text-white font-semibold tracking-wide">
                  Assessoria completa, planilha personalizada, revisão de contratos... tudo isso separado tem preços a partir de R$ 2.000.
                </p>
                <div className="pt-2">
                  <motion.button 
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => scrollToSection('oferta')}
                    className="bg-[#86A391] hover:bg-[#718f7c] text-white font-sans font-bold text-base uppercase tracking-wider px-8 py-4.5 rounded-full shadow-lg transition-all cursor-pointer border border-[#86A391]/20"
                  >
                    QUERO TUDO ISSO NO MEU PLANEJAMENTO
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Empathic answer */}
            <div className="space-y-6 text-center bg-white/10 p-8 sm:p-12 rounded-3xl border border-white/20 backdrop-blur-sm self-stretch flex flex-col justify-center items-center">
              
              <p className="font-sans text-lg sm:text-xl text-white font-semibold leading-relaxed">
                Mas e se você pudesse ter acesso a tudo isso em um só lugar, com linguagem simples, formato prático e por um valor acessível?
              </p>

              <div className="space-y-4 font-sans text-base leading-relaxed text-white/90 font-light text-center">
                <p>
                  O Pack Inspire foi criado justamente para isso: entregar organização, segurança e tranquilidade para noivos que desejam assumir o controle do próprio casamento, com a orientação de quem trabalha há mais de 10 anos na organização de centenas de eventos reais.
                </p>
                <p className="font-bold text-white text-lg">
                  Você economiza tempo, evita erros e vive essa fase com mais tranquilidade!
                </p>
              </div>

            </div>

          </div>
        </div>
      </section>


      {/* 7. OFERTA ESPECIAL DE LANÇAMENTO - Warm Sand Peach Card with scroll animation */}
      <section id="oferta" className="py-20 md:py-28 bg-[#F3EDE4] border-t border-[#EFE5D8] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#E5C3A6] rounded-3xl overflow-hidden shadow-2xl border border-[#EFE5D8] max-w-4xl mx-auto flex flex-col md:flex-row items-center p-8 sm:p-12 md:p-16 gap-10 md:gap-14"
          >
            
            {/* Left side: Client couple photo as a perfect proportional square */}
            <div className="w-full max-w-[280px] sm:max-w-[320px] md:w-[320px] lg:w-[350px] flex-shrink-0 flex justify-center">
              <div className="aspect-square w-full rounded-2xl overflow-hidden shadow-xl border-4 border-white/30 bg-white/10 relative group">
                <img 
                  src={casalImage} 
                  alt="Noivos felizes celebrando o casamento" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Right side: Detailed Offer card */}
            <div className="flex-grow w-full text-center text-white flex flex-col justify-between items-center space-y-6">
              
              <div className="space-y-6 w-full flex flex-col items-center">
                <span className="bg-white/15 text-white text-xs font-bold tracking-widest uppercase px-3 py-1.5 rounded-full inline-block border border-white/20">
                  OFERTA ESPECIAL DE LANÇAMENTO
                </span>
                
                <h3 className="font-sans font-bold text-3xl sm:text-4xl text-white leading-tight">
                  Oferta especial de lançamento
                </h3>

                <p className="font-sans text-base sm:text-lg text-white/95 leading-relaxed font-light max-w-2xl mx-auto">
                  Separadamente, os itens do Pack Inspire custariam mais de R$300. Mas nesta oferta de lançamento, você leva tudo por apenas R$67,00.
                </p>

                {/* Centered Meta horizontal bullets */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-y-3 gap-x-8 pt-2 font-sans text-base">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">📩</span>
                    <span className="font-medium text-white">Entrega imediata</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl">♾️</span>
                    <span className="font-medium text-white">Acesso vitalício</span>
                  </div>
                </div>

                {/* Centered Check features list matching upload exactly */}
                <div className="space-y-3.5 pt-6 border-t border-white/15 w-full flex flex-col items-center">
                  <div className="flex items-center justify-center gap-2 text-white font-medium text-base text-center">
                    <span className="text-lg">✔️</span>
                    <span>Guia Definitivo Inspire para Casamento</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-white font-medium text-base text-center">
                    <span className="text-lg">✔️</span>
                    <span>Planilha de Orçamento Inspire</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-white font-medium text-base text-center">
                    <span className="text-lg">✔️</span>
                    <span>Guia Inspire de Segurança em Contratos</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 border-t border-white/20 pt-4 w-full max-w-md font-semibold text-white justify-center text-center">
                    <span className="text-xl">♾️</span>
                    <span>Acesso vitalício + updates grátis</span>
                  </div>
                </div>
              </div>

              {/* Purchase button and secure seals with brand green `#86A391` */}
              <div className="space-y-4 pt-6 border-t border-white/15 w-full max-w-md mx-auto">
                <motion.a 
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href="https://pay.hotmart.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  id="main-purchase-link"
                  className="w-full bg-[#86A391] hover:bg-[#718f7c] text-white font-sans font-bold text-base sm:text-lg uppercase tracking-wider py-4.5 rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer no-underline flex items-center justify-center gap-2 min-h-[52px]"
                >
                  GARANTIR POR R$67,00
                  <ArrowRight className="w-5 h-5" />
                </motion.a>

                {/* Secure checkout badges */}
                <div className="flex items-center justify-center gap-2 font-sans text-sm text-white/90">
                  <Lock className="w-4 h-4" />
                  <span>Checkout Seguro e Criptografado</span>
                </div>
              </div>

            </div>

          </motion.div>

        </div>
      </section>


      {/* 8. FAQ (perguntas frequentes) - Sage green `#86A391` backdrop block with accordion scroll animation */}
      <section id="faq" className="py-16 md:py-24 bg-[#86A391] text-white relative border-t border-[#718f7c]/40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-2xl mx-auto mb-16 space-y-2"
          >
            <h2 className="font-sans font-bold text-3xl sm:text-4xl text-white">
              FAQ (perguntas frequentes)
            </h2>
            <div className="w-12 h-0.5 bg-white/60 mx-auto mt-3"></div>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                key={faq.id} 
                className="border border-white/25 rounded-2xl bg-white text-[#2F2F2F] overflow-hidden shadow-md transition-all duration-300"
              >
                <button
                  id={`faq-btn-${faq.id}`}
                  onClick={() => handleFAQToggle(faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer min-h-[44px]"
                >
                  <span className="font-sans font-semibold text-base sm:text-lg text-[#2F2F2F]">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-[#86A391] transition-transform duration-300 flex-shrink-0 ${
                      activeFAQ === faq.id ? 'transform rotate-180' : ''
                    }`} 
                  />
                </button>
                
                {/* Expandable answer */}
                <div 
                  className={`transition-all duration-300 overflow-hidden ${
                    activeFAQ === faq.id ? 'max-h-[500px] border-t border-[#EFE5D8] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="px-6 py-5 font-sans text-base text-[#2F2F2F]/85 leading-relaxed font-light bg-white text-justify">
                    {faq.answer}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>


      {/* PREMIUM FOOTER */}
      <footer className="bg-[#EFE5D8] text-[#2F2F2F] border-t border-[#D9D0C4] py-16 text-base">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[#D9D0C4]/60">
            
            <Logotipo />

            {/* Menu Links using brand green #86A391 */}
            <div className="flex flex-wrap justify-center gap-6 text-base font-semibold font-sans">
              <button onClick={() => scrollToSection('inicio')} className="hover:text-[#86A391] cursor-pointer focus:outline-none transition-colors">Início</button>
              <button onClick={() => scrollToSection('beneficios')} className="hover:text-[#86A391] cursor-pointer focus:outline-none transition-colors">Benefícios</button>
              <button onClick={() => scrollToSection('conteudo')} className="hover:text-[#86A391] cursor-pointer focus:outline-none transition-colors">Conteúdo</button>
              <button onClick={() => scrollToSection('depoimentos')} className="hover:text-[#86A391] cursor-pointer focus:outline-none transition-colors">Depoimentos</button>
              <button onClick={() => scrollToSection('faq')} className="hover:text-[#86A391] cursor-pointer focus:outline-none transition-colors">FAQ</button>
            </div>

            {/* Social handles using brand green #86A391 */}
            <div className="flex items-center gap-4">
              <a href="#" className="p-3 bg-white/60 hover:bg-[#86A391]/20 rounded-full text-[#718f7c] transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 bg-white/60 hover:bg-[#86A391]/20 rounded-full text-[#718f7c] transition-colors" aria-label="Email">
                <Mail className="w-5 h-5" />
              </a>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-sm text-[#2F2F2F]/65 text-center font-light">
            <p>© {new Date().getFullYear()} Inspire. Todos os direitos reservados.</p>
            <p className="flex items-center gap-1 justify-center">
              Feito com <Heart className="w-4 h-4 fill-[#D9895B] text-[#D9895B]" /> para eternizar momentos.
            </p>
          </div>

        </div>
      </footer>

    </div>
  );
}
