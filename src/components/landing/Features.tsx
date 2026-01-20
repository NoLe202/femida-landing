import { FileText, AlertTriangle, LayoutList, MessageCircleQuestion } from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Сделать краткое резюме документа",
    description: "Договор, иск, претензия, судебное решение",
  },
  {
    icon: AlertTriangle,
    title: "Найти риски и проблемные места",
    description: "Потенциальные слабости и опасные формулировки",
  },
  {
    icon: LayoutList,
    title: "Разобрать структуру документа",
    description: "Обязанности, сроки, ответственность, требования",
  },
  {
    icon: MessageCircleQuestion,
    title: "Задать вопрос по документу",
    description: "Анализ по вашему конкретному запросу",
  },
];

export const Features = () => {
  return (
    <section className="py-20 px-6 bg-secondary/30" id="solutions">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Всё, что нужно для
            <br />
            <span className="text-primary">умной юридической практики</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Femida AI сочетает передовой искусственный интеллект с глубокой юридической 
            экспертизой, чтобы изменить ваш подход к работе.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-medium mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
