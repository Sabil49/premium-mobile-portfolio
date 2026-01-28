import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-accent/5" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[150px] opacity-40" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] opacity-30" />
      </div>
      
      {/* Animated grid */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)
            `,
            backgroundSize: "40px 40px"
          }}
        />
      </div>

      {/* Floating orbs */}
      <motion.div
        animate={{ 
          y: [0, -30, 0],
          x: [0, 15, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[15%] w-3 h-3 bg-primary rounded-full blur-sm opacity-60"
      />
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          x: [0, -10, 0],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 right-[20%] w-2 h-2 bg-accent rounded-full blur-sm opacity-50"
      />
      <motion.div
        animate={{ 
          y: [0, -15, 0],
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-1/3 left-[25%] w-4 h-4 bg-primary/50 rounded-full blur-md opacity-40"
      />

      <div className="section-container relative z-10 pt-32 pb-20 lg:py-0 lg:min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center w-full">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/20 mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-primary">
                Available for new projects
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] mb-8"
            >
              We Build{" "}
              <span className="relative">
                <span className="gradient-text">Mobile Apps</span>
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-accent origin-left"
                />
              </span>
              <br />
              <span className="text-muted-foreground">That Users Love</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              From concept to App Store — sawftapp designs and develops beautiful, 
              high-performance mobile applications that drive real business results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <a href="#projects" className="btn-primary group">
                View Our Work
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#contact" className="btn-secondary group">
                <Play className="mr-2 w-4 h-4" />
                Book a Call
              </a>
            </motion.div>

            {/* Trust badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex items-center gap-8 mt-12 justify-center lg:justify-start"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 border-2 border-background flex items-center justify-center text-xs font-semibold"
                  >
                    {i}
                  </div>
                ))}
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="text-foreground font-semibold">500K+</span> users trust our apps
              </div>
            </motion.div>
          </motion.div>

          {/* Phone mockups */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
            className="relative flex justify-center items-center"
          >
            <div className="relative w-full max-w-lg">
              {/* Central glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 blur-[100px] rounded-full scale-75" />
              
              {/* Main phone */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-20"
              >
                <div className="relative mx-auto w-56 sm:w-64 lg:w-72">
                  {/* Phone frame */}
                  <div className="relative rounded-[3rem] p-1 bg-gradient-to-b from-muted/80 to-muted/40 shadow-2xl shadow-primary/20">
                    <div className="rounded-[2.8rem] bg-secondary overflow-hidden">
                      {/* Screen content */}
                      <div className="aspect-[9/19] relative">
                        {/* Status bar */}
                        <div className="absolute top-0 left-0 right-0 h-8 bg-secondary/80 backdrop-blur-sm flex items-center justify-center z-10">
                          <div className="w-20 h-5 bg-background rounded-full" />
                        </div>
                        {/* App content */}
                        <div className="w-full h-full bg-gradient-to-br from-primary/30 via-accent/20 to-primary/10 flex flex-col items-center justify-center p-6">
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4">
                            <Sparkles className="w-8 h-8 text-white" />
                          </div>
                          <div className="text-center">
                            <div className="font-bold text-lg mb-1">sawftapp</div>
                            <div className="text-xs text-muted-foreground">Premium Apps</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Left phone */}
              <motion.div
                animate={{ y: [0, -15, 0], rotate: [0, -2, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -left-4 sm:-left-8 lg:-left-12 top-16 z-10"
              >
                <div className="w-36 sm:w-44 lg:w-52 opacity-70">
                  <div className="rounded-[2.5rem] p-0.5 bg-gradient-to-b from-emerald-500/40 to-teal-500/20 shadow-xl">
                    <div className="rounded-[2.4rem] bg-secondary/90 overflow-hidden">
                      <div className="aspect-[9/19] bg-gradient-to-br from-emerald-500/20 to-teal-500/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl sm:text-4xl mb-2">🛡️</div>
                          <div className="text-xs font-medium">JustSecurity</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Right phone */}
              <motion.div
                animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -right-4 sm:-right-8 lg:-right-12 top-24 z-10"
              >
                <div className="w-36 sm:w-44 lg:w-52 opacity-70">
                  <div className="rounded-[2.5rem] p-0.5 bg-gradient-to-b from-rose-500/40 to-pink-500/20 shadow-xl">
                    <div className="rounded-[2.4rem] bg-secondary/90 overflow-hidden">
                      <div className="aspect-[9/19] bg-gradient-to-br from-rose-500/20 to-pink-500/10 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-3xl sm:text-4xl mb-2">👜</div>
                          <div className="text-xs font-medium">Myzo</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
