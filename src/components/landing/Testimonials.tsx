import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Femida AI полностью изменила подход нашей фирмы к юридическим исследованиям. То, что раньше занимало часы, теперь занимает минуты, без потери точности.",
    name: "Анна Петрова",
    title: "Партнёр, Петрова и Партнёры",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "Одна только функция анализа договоров сэкономила нам бесчисленные часы. Она находит проблемы, которые могут пропустить даже опытные юристы.",
    name: "Михаил Соколов",
    title: "Главный юрисконсульт, ТехВенчурс",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
  {
    quote: "Как частный практикующий юрист, Femida AI — это как иметь команду помощников-исследователей под рукой. Это изменило правила игры для моей практики.",
    name: "Елена Волкова",
    title: "Адвокат",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
];

export const Testimonials = () => {
  return (
    <section className="py-20 px-6 bg-secondary/30" id="testimonials">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Нам доверяют <span className="text-primary">юридические профессионалы</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Узнайте, что говорят адвокаты и юридические команды о Femida AI.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 flex flex-col"
            >
              {/* Quote icon row */}
              <div className="flex justify-end mb-3">
                <Quote className="text-primary/20 flex-shrink-0" size={28} />
              </div>
              
              {/* Quote text */}
              <p className="text-foreground leading-relaxed flex-1 mb-6">
                «{testimonial.quote}»
              </p>
              
              {/* Author block - consistent alignment */}
              <div className="flex items-center gap-3 mt-auto">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex flex-col justify-center">
                  <p className="font-medium text-sm leading-tight">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground leading-tight mt-0.5">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
