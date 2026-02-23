import { 
  Scale, 
  Shield, 
  Users, 
  FileText, 
  Building2, 
  Handshake, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  Award,
  Clock,
  CheckCircle2,
  Briefcase,
  Gavel,
  Home as HomeIcon,
  FileCheck,
  UserCheck
} from "lucide-react";
import { Button } from "@/react-app/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <SpecializationBanner />
      <ServicesSection />
      <WhyChooseUsSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg">
              <Scale className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-primary tracking-tight">Legit Minds</h1>
              <p className="text-[10px] md:text-xs text-muted-foreground -mt-0.5">Legal Solutions & Consultants</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Services</a>
            <a href="#expertise" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Why Us</a>
            <a href="#about" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">About</a>
            <a href="#contact" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">Contact</a>
          </div>

          <Button className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/25">
            <Phone className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Get Consultation</span>
            <span className="sm:hidden">Call</span>
          </Button>
        </div>
      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="relative pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/10" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />
      
      {/* Decorative Elements */}
      <div className="absolute top-32 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 rounded-full border border-accent/30">
              <Award className="w-4 h-4 text-amber-600" />
              <span className="text-sm font-medium text-amber-700">Mumbai's Trusted Legal Partner</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Expert Legal Solutions,{" "}
              <span className="text-primary">Delivered with Integrity</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              At Legit Minds, we specialize in providing comprehensive legal solutions and act as trusted 
              settlement consultants. Our expertise in <span className="font-semibold text-foreground">off-court settlements</span> helps 
              clients resolve disputes efficiently while saving time and resources.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/25 text-base px-8">
                Schedule Consultation
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-primary/20 hover:bg-primary/5 text-base px-8">
                Our Services
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="font-bold text-foreground">500+</p>
                  <p className="text-sm text-muted-foreground">Cases Resolved</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-foreground">98%</p>
                  <p className="text-sm text-muted-foreground">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square max-w-lg mx-auto">
              {/* Main Visual */}
              <div className="absolute inset-8 bg-gradient-to-br from-primary to-primary/80 rounded-3xl shadow-2xl shadow-primary/30 flex items-center justify-center">
                <Scale className="w-32 h-32 text-white/90" />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute top-0 right-0 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <Handshake className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Settlement Expert</p>
                  <p className="text-xs text-muted-foreground">Off-Court Resolution</p>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-0 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Trusted Advisors</p>
                  <p className="text-xs text-muted-foreground">Since Establishment</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecializationBanner() {
  return (
    <section className="py-8 bg-gradient-to-r from-primary via-primary/95 to-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyem0wLTRWMjhIMjR2Mmgxem0tNi0yMGExMCAxMCAwIDEgMSAwIDIwIDEwIDEwIDAgMCAxIDAtMjB6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12 text-center">
          <div className="flex items-center gap-3">
            <Gavel className="w-6 h-6 text-amber-400" />
            <span className="text-white font-semibold text-lg">Expertise in Off-Court Settlements</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-white/30" />
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-amber-400" />
            <span className="text-white font-semibold text-lg">Quick & Cost-Effective Resolutions</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-white/30" />
          <div className="flex items-center gap-3">
            <Shield className="w-6 h-6 text-amber-400" />
            <span className="text-white font-semibold text-lg">Confidential & Professional</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: Handshake,
      title: "Off-Court Settlements",
      description: "Expert mediation and negotiation to resolve disputes without lengthy court proceedings. Save time, money, and maintain relationships.",
      highlight: true
    },
    {
      icon: Building2,
      title: "Corporate Law",
      description: "Comprehensive legal support for businesses including company formation, contracts, compliance, and corporate governance."
    },
    {
      icon: HomeIcon,
      title: "Property & Real Estate",
      description: "Complete legal assistance for property transactions, title verification, registration, and real estate disputes."
    },
    {
      icon: FileText,
      title: "Civil Litigation",
      description: "Strategic representation in civil matters including recovery suits, injunctions, and declaratory proceedings."
    },
    {
      icon: Users,
      title: "Family Law",
      description: "Sensitive handling of matrimonial disputes, divorce proceedings, custody matters, and inheritance issues."
    },
    {
      icon: FileCheck,
      title: "Documentation & Drafting",
      description: "Expert drafting of legal documents, agreements, MOUs, power of attorney, and contract reviews."
    },
    {
      icon: Briefcase,
      title: "Labour & Employment",
      description: "Legal guidance on employment contracts, workplace disputes, and compliance with labour laws."
    },
    {
      icon: UserCheck,
      title: "Consumer Disputes",
      description: "Representation in consumer forums for product/service complaints and unfair trade practices."
    }
  ];

  return (
    <section id="services" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Briefcase className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Our Services</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Comprehensive Legal Solutions
          </h2>
          <p className="text-lg text-muted-foreground">
            From dispute resolution to corporate law, we provide end-to-end legal services tailored to your needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border ${
                service.highlight 
                  ? "border-amber-300 ring-2 ring-amber-200/50" 
                  : "border-border hover:border-primary/30"
              }`}
            >
              {service.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full">
                  <span className="text-xs font-semibold text-white">Our Specialty</span>
                </div>
              )}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                service.highlight 
                  ? "bg-gradient-to-br from-amber-500 to-amber-600 text-white" 
                  : "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white"
              }`}>
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyChooseUsSection() {
  const reasons = [
    {
      icon: Clock,
      title: "Time-Efficient Solutions",
      description: "Our off-court settlement expertise means faster resolutions, often in weeks rather than years of litigation."
    },
    {
      icon: Award,
      title: "Proven Track Record",
      description: "500+ successful cases with a 98% client satisfaction rate speaks to our commitment to excellence."
    },
    {
      icon: Shield,
      title: "Confidential & Ethical",
      description: "We maintain strict confidentiality and adhere to the highest ethical standards in all our dealings."
    },
    {
      icon: Users,
      title: "Client-Centric Approach",
      description: "Every case is unique. We provide personalized attention and strategies tailored to your specific needs."
    }
  ];

  return (
    <section id="expertise" className="py-16 md:py-24 bg-gradient-to-br from-primary to-primary/90 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj48ZyBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDMiPjxwYXRoIGQ9Ik01MCA1MG0tNDAgMGE0MCA0MCAwIDEgMCA4MCAwYTQwIDQwIDAgMSAwIC04MCAwIi8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Why Choose Legit Minds?
          </h2>
          <p className="text-lg text-white/80">
            We combine legal expertise with a practical approach to deliver results that matter.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center mx-auto mb-4 border border-white/20">
                <reason.icon className="w-8 h-8 text-amber-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{reason.title}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 border border-white/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Expertise in Off-Court Settlements
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                Court battles can be lengthy, expensive, and emotionally draining. Our team specializes in 
                alternative dispute resolution, helping parties reach mutually beneficial agreements through 
                skilled negotiation and mediation. This approach preserves relationships and delivers faster, 
                more cost-effective outcomes.
              </p>
              <ul className="space-y-3">
                {["Mediation & Negotiation", "Arbitration Support", "Settlement Agreements", "Dispute Prevention"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-white">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-2xl">
                  <Handshake className="w-24 h-24 md:w-32 md:h-32 text-white" />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-xl px-4 py-2 shadow-xl">
                  <p className="text-primary font-bold text-lg">90%+</p>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/3] bg-gradient-to-br from-muted to-muted/50 rounded-3xl overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <Building2 className="w-24 h-24 text-primary/30 mx-auto mb-4" />
                  <p className="text-muted-foreground">Mumbai, Maharashtra</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Mumbai Based</p>
                  <p className="text-sm text-muted-foreground">Serving All of Maharashtra</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Building2 className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">About Us</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Your Trusted Legal Partner in Mumbai
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Legit Minds is a full-service legal firm based in Mumbai, dedicated to providing 
              comprehensive legal solutions to individuals and businesses alike. Our team of 
              experienced legal professionals brings together expertise across multiple practice 
              areas to deliver results-oriented counsel.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              What sets us apart is our specialization in off-court settlements and alternative 
              dispute resolution. We believe that the best legal solution is often one that avoids 
              the courtroom altogether—saving our clients time, money, and stress while achieving 
              favorable outcomes.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="border-l-4 border-primary pl-4">
                <p className="text-3xl font-bold text-primary">500+</p>
                <p className="text-muted-foreground">Cases Handled</p>
              </div>
              <div className="border-l-4 border-amber-500 pl-4">
                <p className="text-3xl font-bold text-amber-600">98%</p>
                <p className="text-muted-foreground">Client Satisfaction</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6">
            <Phone className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Get in Touch</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Schedule a Consultation
          </h2>
          <p className="text-lg text-muted-foreground">
            Take the first step towards resolving your legal matters. Contact us today for a confidential consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Call Us</h3>
            <p className="text-muted-foreground mb-4">Speak directly with our legal team</p>
            <p className="text-lg font-semibold text-primary">+91 8384000143</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Email Us</h3>
            <p className="text-muted-foreground mb-4">Send us your queries anytime</p>
            <p className="text-lg font-semibold text-primary">legalenquiry@legitminds.in</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm border border-border text-center hover:shadow-lg transition-shadow">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Visit Us</h3>
            <p className="text-muted-foreground mb-4">Our office in Mumbai</p>
            <p className="text-lg font-semibold text-primary">Mumbai, Maharashtra</p>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-br from-primary to-primary/90 rounded-3xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Ready to Resolve Your Legal Matters?
          </h3>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Whether you need help with a settlement, legal documentation, or court representation, 
            our experienced team is here to guide you every step of the way.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-xl text-base px-8">
            Book Your Consultation
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <Scale className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Legit Minds</h3>
                <p className="text-xs text-white/60">Legal Solutions & Consultants</p>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-md">
              Mumbai's trusted legal firm providing comprehensive legal solutions and specializing 
              in off-court settlements. We help clients resolve disputes efficiently while maintaining 
              the highest professional standards.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#expertise" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Practice Areas</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>Off-Court Settlements</li>
              <li>Corporate Law</li>
              <li>Property & Real Estate</li>
              <li>Family Law</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} Legit Minds. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/60">
            <span>Mumbai, Maharashtra, India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
