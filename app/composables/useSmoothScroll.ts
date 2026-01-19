/**
 * Composable para scroll suave a secciones
 */
export function useSmoothScroll() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return {
    scrollToSection,
  };
}
