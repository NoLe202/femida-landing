import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-6 leading-[1.1]">
          Создан для вашей
          <br />
          <span className="text-primary">юридической экспертизы</span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          Продвинутый юридический ассистент на основе ИИ для современной юридической практики.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="text-base px-8 py-6 gap-2">
            Запросить демо
            <ArrowRight size={18} />
          </Button>
          <Button variant="outline" size="lg" className="text-base px-8 py-6">
            Узнать больше
          </Button>
        </div>
      </div>
    </section>
  );
};
