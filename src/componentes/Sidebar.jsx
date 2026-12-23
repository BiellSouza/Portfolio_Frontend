import { X, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const navigation = [
  { name: "Início", number: "01", href: "#inicio" },
  { name: "Sobre", number: "02", href: "#sobre" },
  { name: "Projetos", number: "03", href: "#projetos" },
  { name: "Contato", number: "04", href: "#contato" },
];

function Sidebar({ setSidebarOpen }) {
  return (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={() => setSidebarOpen(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
      />

      {/* Sidebar */}
      <motion.aside
        initial={{ x: "-100%" }}
        animate={{ x: 0 }}
        exit={{ x: "-100%" }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 30,
        }}
        className="fixed top-0 left-0 z-50 w-[85%] max-w-[360px] h-screen bg-[#1c1c1c] border-r border-white/10 shadow-2xl p-7 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-8 border-b border-white/10">
          <h2 className="text-2xl text-white font-light">
            Bi<span className="text-primary">el</span>l
          </h2>

          <button
            onClick={() => setSidebarOpen(false)}
            className="p-2 rounded-full border border-white/10 text-white hover:bg-primary hover:text-black transition-all duration-300"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navegação */}
        <nav className="flex flex-col gap-2 mt-12">
          <span className="text-white/40 text-[10px] tracking-[0.3em] mb-5">
            NAVEGAÇÃO
          </span>

          {navigation.map((item, index) => (
            <motion.a
              key={item.name}
              href={item.href}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: 0.15 + index * 0.08,
                duration: 0.4,
              }}
              onClick={() => setSidebarOpen(false)}
              className="group flex items-center justify-between py-4 border-b border-white/10 text-white/70 hover:text-primary transition-colors duration-300"
            >
              <div className="flex items-center gap-5">
                <span className="text-primary text-xs">{item.number}</span>

                <span className="text-xl font-light">{item.name}</span>
              </div>

              <ArrowUpRight
                size={18}
                className="opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300"
              />
            </motion.a>
          ))}
        </nav>

        {/* Rodapé */}
        <div className="mt-auto pt-6 border-t border-white/10">
          <p className="text-white/40 text-xs tracking-widest">
            VAMOS CRIAR ALGO INCRÍVEL?
          </p>

          <p className="text-primary text-sm mt-2">Gabriel de Souza © 2026</p>
        </div>
      </motion.aside>
    </>
  );
}

export default Sidebar;
