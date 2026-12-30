import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  Variants,
  useInView,
} from "framer-motion";
import { useReducedMotionSafe } from '../lib/useReducedMotionSafe';
import boxBanheiro from "../assets/box-banheiro.jpg";
import boxBanheiroWebp from "../assets/box-banheiro.webp";
import boxBanheiroWebp480 from "../assets/box-banheiro-480.webp";
import boxBanheiroWebp800 from "../assets/box-banheiro-800.webp";
import fachadaCasa from "../assets/fachada-casa.jpg";
import fachadaCasaWebp from "../assets/fachada-casa.webp";
import fachadaCasaWebp480 from "../assets/fachada-casa-480.webp";
import fachadaCasaWebp800 from "../assets/fachada-casa-800.webp";
import portaAluminio from "../assets/porta-aluminio.jpg";
import portaAluminioWebp from "../assets/porta-aluminio.webp";
import portaAluminioWebp480 from "../assets/porta-aluminio-480.webp";
import portaAluminioWebp800 from "../assets/porta-aluminio-800.webp";

type HeroSlide = {
  alt: string;
  caption: string;
  badge: string;
  src: string;
  srcSetWebp: string;
  /** Largura em que a foto aparece — o navegador escolhe o arquivo do srcset. */
  sizes: string;
  objectFit?: "cover" | "contain";
};

const heroSlides: HeroSlide[] = [
  {
    src: boxBanheiro,
    srcSetWebp: `${boxBanheiroWebp480} 480w, ${boxBanheiroWebp800} 800w, ${boxBanheiroWebp} 1204w`,
    alt: "Box de banheiro com vidro temperado e perfis em alumínio dourado.",
    caption:
      "Box de banheiro com vidro temperado e perfis em alumínio dourado.",
    badge: "Box e Espelhos",
    objectFit: "contain",
    sizes: "(max-width: 960px) 55vw, 490px",
  },
  {
    src: fachadaCasa,
    srcSetWebp: `${fachadaCasaWebp480} 480w, ${fachadaCasaWebp800} 800w, ${fachadaCasaWebp} 1204w`,
    alt: "Fachada residencial com amplos painéis de vidro.",
    caption: "Fachada residencial com esquadrias de alumínio sob medida.",
    badge: "Fachadas",
    sizes: "(max-width: 960px) 92vw, 490px",
  },
  {
    src: portaAluminio,
    srcSetWebp: `${portaAluminioWebp480} 480w, ${portaAluminioWebp800} 800w, ${portaAluminioWebp} 900w`,
    alt: "Porta de alumínio com acabamento sofisticado.",
    caption:
      "Porta de alumínio de alto padrão para uso comercial e residencial.",
    badge: "Esquadrias",
    sizes: "(max-width: 960px) 92vw, 490px",
  },
];

const SLIDE_DURATION = 7000;

// A entrada do topo (título, texto, botões, foto) é feita em CSS — ver
// "Entrada do topo" em global.css. Assim o conteúdo já aparece com o HTML,
// sem esperar o JavaScript carregar (isso atrasava o LCP no celular).

const slideVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Contagem de 0 até o número final quando os números aparecem na tela.
// O valor inicial é o número final: assim o HTML pré-renderizado (Google,
// visitante sem JavaScript) já mostra "25+", "20.000+"... e a hidratação bate.
// Ao entrar na tela, zera e conta até o alvo. Roda mesmo com "reduzir
// animações": é só o número mudando, sem movimento na tela.
const COUNT_START_DELAY = 0.5; // segundos — espera os números terminarem de surgir

function useCountUp(
  target: number,
  decimals: number,
  duration: number,
  active: boolean,
): number {
  const [count, setCount] = useState(target);
  const rafRef = useRef<number>();

  // Logo após o React assumir a página, zera: quando o visitante rolar até
  // os números, a contagem já parte do 0 (sem "piscar" o valor final antes).
  useEffect(() => {
    setCount(0);
  }, []);

  useEffect(() => {
    if (!active) return;
    const startTime = performance.now() + COUNT_START_DELAY * 1000;

    const tick = (now: number) => {
      const elapsed = Math.max(0, (now - startTime) / 1000);
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(parseFloat((target * eased).toFixed(decimals)));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
    };
  }, [active, target, decimals, duration]);

  return count;
}

function Hero(): JSX.Element {
  const prefersReducedMotion = useReducedMotionSafe();
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoPlayRef = useRef<number | undefined>(undefined);

  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-40px" });

  const count25 = useCountUp(25, 0, 2, statsInView);
  const count20000 = useCountUp(20000, 0, 2.5, statsInView);
  const count49 = useCountUp(4.9, 1, 2, statsInView);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    autoPlayRef.current = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION);

    return () => {
      if (autoPlayRef.current !== undefined)
        window.clearInterval(autoPlayRef.current);
    };
  }, [prefersReducedMotion]);

  const handleSelectSlide = (index: number) => {
    setCurrentSlide(index);
    if (prefersReducedMotion) return;
    if (autoPlayRef.current !== undefined)
      window.clearInterval(autoPlayRef.current);
    autoPlayRef.current = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, SLIDE_DURATION);
  };

  const activeSlide = heroSlides[currentSlide];

  return (
    <section className="hero" id="inicio">
      <div className="container">
        {/* ── Conteúdo esquerdo ── */}
        <div className="hero-content">
          <span className="hero-badge">
            Vidraçaria em São Miguel do Oeste/SC desde 2001
          </span>
          <h1>
            Seu box, janela ou fachada sob medida — no prazo e com garantia.
          </h1>

          <p>
            Vidro temperado e esquadrias de alumínio instalados pela nossa
            própria equipe, com medição no local e materiais certificados
            INMETRO.
          </p>

          <div className="hero-actions">
            <a className="btn primary" href="#contato">
              Solicitar orçamento grátis
            </a>
            <a className="btn secondary" href="#portfolio">
              Ver projetos realizados
            </a>
          </div>

          <ul className="hero-stats" ref={statsRef}>
            <li>
              <strong>{count25}+</strong>
              <span>Anos de experiência</span>
            </li>
            <li>
              <strong>{count20000.toLocaleString("pt-BR")}+</strong>
              <span>Projetos entregues</span>
            </li>
            <li>
              <strong>{count49.toFixed(1)}/5</strong>
              <span>Avaliação no Google</span>
            </li>
          </ul>
        </div>

        {/* ── Media direita (sobre o bloco azul) ── */}
        <div className="hero-media">
          <motion.div
            className="hero-media-slides"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -10, 0],
                    rotate: [0, 0.6, -0.6, 0],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 12,
                    ease: "easeInOut",
                    repeat: Infinity,
                  }
            }
          >
            {/* Badge flutuante */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeSlide.badge}
                className="hero-media-badge"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                {activeSlide.badge}
              </motion.span>
            </AnimatePresence>

            {/* Slide de imagem */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeSlide.src}
                className="hero-media-image"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={prefersReducedMotion ? undefined : slideVariants}
              >
                <picture>
                  <source
                    srcSet={activeSlide.srcSetWebp}
                    sizes={activeSlide.sizes}
                    type="image/webp"
                  />
                  <img
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    {...{ fetchpriority: currentSlide === 0 ? "high" : "auto" }}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: activeSlide.objectFit ?? "cover",
                    }}
                  />
                </picture>
              </motion.div>
            </AnimatePresence>

            {/* Caption */}
            <AnimatePresence mode="wait" initial={false}>
              {activeSlide.caption && (
                <motion.figcaption
                  key={activeSlide.caption}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={
                    prefersReducedMotion ? undefined : { opacity: 1, y: 0 }
                  }
                  exit={
                    prefersReducedMotion ? undefined : { opacity: 0, y: 10 }
                  }
                  transition={{ duration: 0.35 }}
                  aria-live="polite"
                >
                  {activeSlide.caption}
                </motion.figcaption>
              )}
            </AnimatePresence>

            {/* Dots */}
            <div
              className="hero-media-dots"
              role="tablist"
              aria-label="Projetos em destaque"
            >
              {heroSlides.map((slide, index) => {
                const isActive = index === currentSlide;
                return (
                  <button
                    key={slide.badge}
                    type="button"
                    className={`hero-media-dot${isActive ? " is-active" : ""}`}
                    onClick={() => handleSelectSlide(index)}
                    aria-label={`Mostrar: ${slide.badge}`}
                    aria-pressed={isActive}
                    aria-current={isActive ? "true" : undefined}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
