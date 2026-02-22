
import React, { useState } from 'react';
import { 
  Instagram, 
  Smartphone, 
  LayoutGrid, 
  MessageCircle, 
  Mail, 
  Video,
  ArrowUpRight,
  TrendingUp,
  Globe,
  Tag,
  Zap,
  BarChart3,
  Users,
  ExternalLink,
  Music2,
  CheckCircle2,
  X,
  FileDown
} from 'lucide-react';

/**
 * ELEANOR MINIMALIST CONFIGURATION
 */
const CONFIG = {
  profile: {
    handle: "AM. PATARAI",
    handleAlt: "@traveler.online",
    image: "https://lh3.googleusercontent.com/d/12Ez9L_vIsDX5S9Hazy-qr1v2QChJM9_9",
    bio: "Trusted authority reviewer in travel, lifestyle, and premium hospitality. Creator for tiket.com (2024).",
    stats: {
      followers: "14.6K+",
      location: "INDONESIA",
      ageRange: "25-34"
    }
  },
  theme: {
    background: "#8B5E3C",
    cardLight: "#F1ECE5",
    textDeep: "#4A3225",
    accent: "#FFFFFF"
  },
  rates: {
    branding: "1.500.000",
    review: "1.000.000",
    basic: "850.000"
  },
  brandsImage: "https://lh3.googleusercontent.com/d/1DjJBMkHezYieM6IJrjVBNx_dEZZNEHWy",
  portfolio: {
    left: [
      {
        img: "https://lh3.googleusercontent.com/d/1Yd1sM-k8GKT0rBaIbTdWmMx6ACyqohNH",
        link: "https://www.instagram.com/reel/DRbvQrFE9Yo/?igsh=MXdpMDF0dnAxYTg4aQ=="
      },
      {
        img: "https://lh3.googleusercontent.com/d/1hpOzHlubM2CmiYQJGq4R0fr465qam5fC",
        link: "https://www.instagram.com/reel/DP3SYoCE_QQ/?igsh=ODdhYW5ydjZzdTgw"
      },
      {
        img: "https://lh3.googleusercontent.com/d/13su2Mp3slgoB1GizIT0b2HndfxSJcdx5",
        link: "https://www.instagram.com/reel/DOPo4AcE5Z7/?igsh=MWVhNDNudnV5a2xoaQ=="
      }
    ],
    right: [
      {
        img: "https://lh3.googleusercontent.com/d/1wy33Kq9q7fvQv34SYR0fyFI4Xl_Lt3R3",
        link: "https://vt.tiktok.com/ZSmRA7Q8m/"
      },
      {
        img: "https://lh3.googleusercontent.com/d/1EFOjt_jFzxXLDDHyGKfiU3XEbYFrs8SZ",
        link: "https://www.instagram.com/reel/DT-Gl-ok7-D/?igsh=MTg1ZnEzdmVpdjJldA=="
      },
      {
        img: "https://lh3.googleusercontent.com/d/1Eyi2WpaWSV1h4JRzSY3fatiE-LwMuJTY",
        link: "https://www.instagram.com/reel/DUcUHpVk6Be/?igsh=NTIxd3F1NWl5YnE5"
      }
    ]
  },
  contact: {
    whatsapp: "6287771125111",
    whatsappDisplay: "0877-7112-5111",
    email: "traveler.online@icloud.com",
    instagram: "https://www.instagram.com/traveler.online",
    tiktok: "https://www.tiktok.com/@traveler.online"
  }
};

const PortfolioColumn = ({ items, direction }: { items: any[], direction: 'up' | 'down' }) => {
  const displayItems = [...items, ...items];
  
  return (
    <div className="relative h-[500px] overflow-hidden rounded-[2rem] bg-black/10 print:h-auto print:bg-transparent">
      <div className={`flex flex-col gap-4 ${direction === 'up' ? 'animate-scroll-up' : 'animate-scroll-down'} print:animate-none print:transform-none`}>
        {displayItems.map((item, idx) => (
          <a 
            key={idx} 
            href={item.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative block aspect-[9/16] w-full rounded-2xl overflow-hidden border border-white/10 shadow-xl"
          >
            <img 
              src={item.img} 
              alt={`Work ${idx}`} 
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700 scale-105 group-hover:scale-100 print:grayscale-0 print:brightness-100" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4 print:hidden">
               <div className="flex items-center gap-2 text-[8px] font-bold text-white uppercase tracking-widest">
                 View Post <ExternalLink size={10} />
               </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const { profile, theme, rates, portfolio, contact, brandsImage } = CONFIG;
  const [isCreatorMenuOpen, setIsCreatorMenuOpen] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);

  const handleWhatsAppInquiry = (packageName: string, price: string) => {
    const formattedPrice = price.replace(/\./g, ',');
    const message = `halo kak Arai, saya berminat dengan paket : ${packageName.toLowerCase()} ${formattedPrice}`;
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const handleExportPDF = () => {
    setIsPrinting(true);
    setTimeout(() => {
      try {
        window.print();
      } catch (e) {
        alert("Gagal membuka jendela cetak.");
      }
      setIsPrinting(false);
    }, 500);
  };

  return (
    <div className="flex justify-center items-start min-h-screen bg-[#8B5E3C] selection:bg-[#F1ECE5] selection:text-[#8B5E3C] print:p-0 print:bg-[#8B5E3C]">
      
      {/* PDF Export Button - Positioned fixed bottom-8 right-8 for more distance */}
      <button 
        type="button"
        onClick={handleExportPDF}
        className={`fixed bottom-8 right-8 z-[100] bg-white/10 backdrop-blur-md text-white p-3.5 rounded-full shadow-2xl flex items-center gap-2 font-bold text-[9px] uppercase tracking-widest hover:scale-110 active:scale-95 transition-all pdf-hide border border-white/20 ${isPrinting ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}
      >
        <FileDown size={15} className={isPrinting ? 'animate-bounce' : ''} />
        <span>{isPrinting ? 'Preparing...' : 'Export PDF'}</span>
      </button>

      {/* Main Editorial Container */}
      <div 
        className="w-full max-w-[430px] min-h-screen shadow-2xl relative overflow-x-hidden print:max-w-none print:shadow-none print:overflow-visible"
        style={{ backgroundColor: theme.background }}
      >
        
        {/* TOP DECOR */}
        <div className="sticky top-0 z-50 px-8 py-4 flex justify-between items-center print:hidden" style={{ backgroundColor: theme.background + 'EE', backdropFilter: 'blur(10px)' }}>
          <span className="text-[7px] font-bold tracking-[0.4em] text-white/40 uppercase">Presentation</span>
          <div className="w-8 h-0.5 bg-white/20 rounded-full"></div>
          <span className="text-[7px] font-bold tracking-[0.4em] text-white/40 uppercase">Media Kit</span>
        </div>

        {/* PROFILE HEADER */}
        <section className="px-8 pt-6 pb-8">
          <div className="relative mb-10">
            <div className="w-full aspect-[3/4] rounded-[2.5rem] overflow-hidden relative group shadow-[0_40px_80px_-15px_rgba(0,0,0,0.5)] bg-white/5 transition-all duration-700 print:shadow-none">
              <img 
                src={profile.image} 
                alt="Profile" 
                className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70"></div>
              
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-start overflow-hidden pointer-events-none pdf-hide">
                 <div className="flex gap-2 pointer-events-auto">
                    <button 
                      type="button"
                      onClick={() => setIsCreatorMenuOpen(!isCreatorMenuOpen)}
                      className={`relative z-20 h-9 px-5 rounded-full text-[8px] font-bold tracking-[0.2em] uppercase shadow-2xl transition-all duration-500 flex items-center gap-2 border border-white/20 backdrop-blur-md ${isCreatorMenuOpen ? 'bg-white text-[#4A3225]' : 'bg-white/10 text-white'}`}
                    >
                      {isCreatorMenuOpen ? <X size={12} /> : null}
                      {isCreatorMenuOpen ? 'Close' : 'Content Creator'}
                    </button>

                    <div className={`flex gap-2 transition-all duration-500 ease-out transform ${isCreatorMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0 pointer-events-none'}`}>
                      <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center shadow-xl hover:bg-white/20 transition-all border border-white/20 active:scale-90"><Instagram size={14} /></a>
                      <a href={contact.tiktok} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 backdrop-blur-md text-white rounded-full flex items-center justify-center shadow-xl hover:bg-white/20 transition-all border border-white/20 active:scale-90"><Music2 size={14} /></a>
                    </div>
                 </div>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-2">
              <h1 className="font-montserrat font-bold text-5xl text-white leading-none tracking-tighter">
                {profile.handle.split(' ')[0]}<br/>
                <span className="opacity-40">{profile.handle.split(' ').slice(1).join(' ')}</span>
              </h1>
              <p className="text-[10px] text-white/60 tracking-[0.3em] font-medium uppercase">{profile.handleAlt}</p>
            </div>

            <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm">
               <p className="text-white/90 text-[11px] leading-relaxed font-light">
                 {profile.bio}
               </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#4A3225]/30 p-5 rounded-2xl border border-white/5">
                <p className="text-[7px] uppercase tracking-[0.3em] text-white/40 mb-2 font-bold">Followers</p>
                <div className="flex items-baseline gap-1">
                  <p className="font-montserrat font-bold text-white text-xl">{profile.stats.followers}</p>
                  <Users size={12} className="text-white/20" />
                </div>
              </div>
              <div className="bg-[#4A3225]/30 p-5 rounded-2xl border border-white/5">
                <p className="text-[7px] uppercase tracking-[0.3em] text-white/40 mb-2 font-bold">Engagement</p>
                <div className="flex items-baseline gap-1">
                  <p className="font-montserrat font-bold text-white text-xl">4.8%</p>
                  <BarChart3 size={12} className="text-white/20" />
                </div>
              </div>
              <div className="col-span-2 bg-[#4A3225]/30 p-5 rounded-2xl border border-white/5 flex justify-between items-center">
                 <div>
                    <p className="text-[7px] uppercase tracking-[0.3em] text-white/40 mb-1 font-bold">Primary Audience</p>
                    <p className="font-montserrat font-bold text-white text-sm tracking-widest">{profile.stats.location} • {profile.stats.ageRange}</p>
                 </div>
                 <Globe size={18} className="text-white/10" />
              </div>
            </div>
          </div>
        </section>

        {/* BRAND COLLABORATIONS */}
        <section className="py-6 space-y-4 overflow-hidden">
          <div className="px-8">
            <h4 className="text-[9px] text-white/30 uppercase tracking-[0.4em] font-bold">Trusted Brands</h4>
          </div>
          <div className="relative flex overflow-hidden border-y border-white/10 py-1.5 bg-white/5 backdrop-blur-sm">
            <div className="flex whitespace-nowrap animate-scroll items-center gap-0 flex-shrink-0 print:animate-none">
              <img src={brandsImage} alt="Brand Strip" className="h-36 w-auto object-cover block flex-shrink-0 scale-105" />
              <img src={brandsImage} alt="Brand Strip" className="h-36 w-auto object-cover block flex-shrink-0 scale-105 print:hidden" />
            </div>
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="px-8 py-10 space-y-6">
          <div className="flex justify-between items-end border-b border-white/10 pb-4">
            <h4 className="text-[9px] text-white/30 uppercase tracking-[0.4em] font-bold">Selected Projects</h4>
          </div>
          <div className="grid grid-cols-2 gap-4 pause-on-hover print:grid-cols-2">
             <PortfolioColumn items={portfolio.left} direction="up" />
             <PortfolioColumn items={portfolio.right} direction="down" />
          </div>
          <p className="text-center text-[8px] text-white/30 uppercase tracking-widest font-bold pdf-hide">Tap to view content</p>
        </section>

        {/* BASIC PARTNERSHIP */}
        <section className="px-8 py-4">
           <div 
             className="p-8 rounded-[2.5rem] shadow-2xl relative overflow-hidden group transition-all duration-500 hover:scale-[1.01] print:shadow-none"
             style={{ backgroundColor: theme.cardLight }}
           >
              <div className="relative z-10 space-y-6">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Zap size={14} className="text-[#8B5E3C]" />
                    <span className="text-[8px] font-black uppercase tracking-[0.4em] text-[#8B5E3C]/40">Limited Offer</span>
                  </div>
                  <Tag size={16} className="text-[#8B5E3C]/20" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-[#4A3225] font-montserrat font-bold text-3xl leading-[0.9] tracking-tighter uppercase">Basic<br/>partnership</h3>
                  <div className="space-y-2">
                    <p className="text-[9px] text-[#8B5E3C] font-bold tracking-[0.1em] uppercase">Ideal for a trial collaboration</p>
                    <div className="flex flex-col gap-2">
                      {[
                        "1 x reels/ VT",
                        "simple voice over/cinematic",
                        "Minimum 3x instagram stories"
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 size={10} className="text-[#8B5E3C]/40 mt-0.5 shrink-0" />
                          <p className="text-[10px] text-[#4A3225]/60 font-semibold leading-none lowercase italic tracking-tight">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="w-12 h-0.5 bg-[#8B5E3C]/20"></div>

                <div className="flex justify-between items-end gap-3">
                   <div>
                     <p className="text-[7px] uppercase font-bold text-[#8B5E3C]/40 mb-1">Introductory Rate</p>
                     <p className="text-2xl font-montserrat font-bold text-[#4A3225] tracking-tighter italic">IDR {rates.basic}</p>
                   </div>
                   <button 
                    type="button"
                    onClick={() => handleWhatsAppInquiry("Basic", rates.basic)}
                    className="bg-[#4A3225] text-white px-6 py-3 rounded-full text-[9px] font-bold uppercase tracking-[0.2em] shadow-lg active:scale-95 transition-transform cursor-pointer pdf-hide whitespace-nowrap"
                   >
                      Book Now
                   </button>
                </div>
              </div>
           </div>
        </section>

        {/* SERVICE MENU */}
        <section className="px-8 pt-10 pb-4 space-y-6">
          <h4 className="text-[9px] text-white/30 uppercase tracking-[0.4em] mb-4 font-bold">Service Menu</h4>
          
          <div className="group bg-white/10 backdrop-blur-md rounded-[2.5rem] p-8 text-white flex flex-col gap-6 relative border border-white/10 transition-all duration-500 hover:bg-white/15">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-white text-[#8B5E3C] rounded-2xl shadow-xl"><Video size={20} /></div>
              <ArrowUpRight size={20} className="text-white/20 group-hover:text-white transition-colors pdf-hide" />
            </div>
            <div className="space-y-4">
              <h5 className="font-montserrat font-bold text-2xl leading-none">Branding Package</h5>
              <ul className="space-y-2.5">
                {["Instagram Reels", "TikTok Video + yellow cart (mirroring post)", "Minimum 3x Instagram Stories", "Brand-focused storytelling", "Positive Google Review", "Bonus: 1 Instagram Carousel post"].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[10px] text-white/80 leading-tight">
                    <CheckCircle2 size={12} className="text-white/40 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-6 border-t border-white/10 flex justify-between items-center mt-2">
               <span className="text-[8px] uppercase tracking-widest font-bold opacity-30">Price</span>
               <button type="button" onClick={() => handleWhatsAppInquiry("Branding", rates.branding)} className="bg-white text-[#8B5E3C] px-6 py-3 rounded-2xl font-montserrat font-bold text-sm tracking-tight shadow-xl hover:scale-105 active:scale-95 transition-all pdf-hide">IDR {rates.branding}</button>
               <span className="hidden print:block font-montserrat font-bold text-lg">IDR {rates.branding}</span>
            </div>
          </div>

          <div className="group bg-white/10 backdrop-blur-md rounded-[2.5rem] p-8 text-white flex flex-col gap-6 relative border border-white/10 transition-all duration-500 hover:bg-white/15">
            <div className="flex justify-between items-start">
              <div className="p-3 bg-white text-[#8B5E3C] rounded-2xl shadow-xl"><LayoutGrid size={20} /></div>
              <ArrowUpRight size={20} className="text-white/20 group-hover:text-white transition-colors pdf-hide" />
            </div>
            <div className="space-y-4">
              <h5 className="font-montserrat font-bold text-2xl leading-none">Review Package</h5>
              <ul className="space-y-2.5">
                {["1x video with voice over", "Single platform post", "Minimum 3x Instagram Stories", "Experience-based review", "Bonus: Positive Google Review"].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[10px] text-white/80 leading-tight">
                    <CheckCircle2 size={12} className="text-white/40 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-6 border-t border-white/10 flex justify-between items-center mt-2">
               <span className="text-[8px] uppercase tracking-widest font-bold opacity-30">Price</span>
               <button type="button" onClick={() => handleWhatsAppInquiry("Review", rates.review)} className="bg-white text-[#8B5E3C] px-6 py-3 rounded-2xl font-montserrat font-bold text-sm tracking-tight shadow-xl hover:scale-105 active:scale-95 transition-all pdf-hide">IDR {rates.review}</button>
               <span className="hidden print:block font-montserrat font-bold text-lg">IDR {rates.review}</span>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <section className="px-8 pt-10 pb-44 space-y-6">
          <h4 className="text-[9px] text-white/30 uppercase tracking-[0.4em] mb-4 font-bold">Contact</h4>
          <footer className="bg-[#1A1A1A] rounded-[3.5rem] p-12 text-white shadow-2xl relative overflow-hidden print:shadow-none">
            <div className="space-y-12 relative z-10">
              <div className="space-y-4">
                <h3 className="font-montserrat font-bold text-4xl tracking-tighter leading-[0.8]">Let's<br/><span className="text-white/20">Collaborate.</span></h3>
                <p className="text-[10px] text-white/30 leading-relaxed max-w-[180px] uppercase tracking-widest">Crafting experiences into memorable brand content.</p>
              </div>
              <div className="space-y-4">
                <a href={`mailto:${contact.email}`} className="flex items-center gap-5 p-5 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                  <Mail size={18} className="text-white/40 group-hover:text-white transition-colors" />
                  <span className="text-[11px] font-medium tracking-wide">{contact.email}</span>
                </a>
                <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 p-5 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                  <MessageCircle size={18} className="text-white/40 group-hover:text-white transition-colors" />
                  <span className="text-[11px] font-medium tracking-[0.1em]">{contact.whatsappDisplay}</span>
                </a>
              </div>
              <div className="pt-10 border-t border-white/5 flex justify-between items-center">
                <div className="flex gap-4 pdf-hide">
                  <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="opacity-20 hover:opacity-100 transition-all hover:scale-110"><Instagram size={20} /></a>
                  <a href={contact.tiktok} target="_blank" rel="noopener noreferrer" className="opacity-20 hover:opacity-100 transition-all hover:scale-110"><Music2 size={20} /></a>
                </div>
                <p className="text-[7px] uppercase tracking-[0.5em] font-black opacity-10 transform translate-x-2">traveler.online 2026</p>
              </div>
            </div>
          </footer>
        </section>

      </div>
    </div>
  );
};

export default App;
