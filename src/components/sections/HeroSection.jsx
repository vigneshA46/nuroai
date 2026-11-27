import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, Layers, Bot } from "lucide-react";
import Button from "../ui/Button";
import DeviceFrame from "../ui/DeviceFrame";
import ProductMockup from "../ui/ProductMockup";

export default function HeroSection() {
  return (
    <section className="pt-4 sm:pt-6 pb-10 sm:pb-14">
      <div className="container-page">
        <div className="hero-ambient-mesh relative overflow-hidden rounded-hero border border-white/10 px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 text-white shadow-device">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-brand-200">
                <Sparkles className="h-3.5 w-3.5 text-cyanAccent" />
                <span>AI Automation, Conversational Agents &amp; Software Suite</span>
              </div>

              <h1 className="display-h1 text-white">
                Intelligent{" "}
                <span className="relative inline-block text-brand-glow">
                  AI Products
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 220 14"
                    className="absolute -bottom-2 left-0 w-full h-3 text-cyanAccent"
                    fill="none"
                  >
                    <path
                      d="M3 10.5C68 3 148 2.5 217 9.5"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>{" "}
                for Modern Business Operations
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Unify sales automation, customizable AI chatbots, automated reporting, and custom web &amp; mobile engineering under one structured enterprise-ready platform.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button to="/products" variant="white" size="lg">
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button to="/contact?intent=demo" variant="darkOutline" size="lg">
                  Request a Demo
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Bot className="h-4 w-4 text-cyanAccent shrink-0" />
                  <span>AI Automation &amp; Chatbots</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-brand-glow shrink-0" />
                  <span>Web, App &amp; Software Dev</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>API-Ready Architecture</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-6"
            >
              <DeviceFrame
                url="workspace.nuroai.concept/dashboard"
                badge="Concept Dashboard UI"
                darkChrome
              >
                <ProductMockup variant="overview" />
              </DeviceFrame>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
