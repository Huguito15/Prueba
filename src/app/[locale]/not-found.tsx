import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function LocaleNotFound() {
  return (
    <div className="flex min-h-[60vh] items-center py-24">
      <Container className="max-w-xl text-center">
        <p className="font-serif text-6xl text-stone">404</p>
        <h1 className="mt-4 text-3xl">Página no encontrada</h1>
        <p className="mt-4 text-text-muted">
          La página que buscas no existe o se ha movido. Puede que el enlace esté
          desactualizado o que el proyecto o artículo ya no esté disponible.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/">Volver al inicio</Button>
          <Button href="/proyectos" variant="secondary">
            Explorar proyectos
          </Button>
          <Button href="/contacto" variant="ghost">
            Contactar con el estudio
          </Button>
        </div>
      </Container>
    </div>
  );
}
