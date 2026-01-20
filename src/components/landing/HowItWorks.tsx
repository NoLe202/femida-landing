const steps = [
  {
    number: "01",
    title: "Подключите ваши данные",
    description: "Безопасно загрузите документы, подключите систему управления документами или начните с наших шаблонов.",
  },
  {
    number: "02",
    title: "Задайте любой вопрос",
    description: "Используйте естественный язык для исследования дел, составления документов, анализа договоров или получения ответов на сложные юридические вопросы.",
  },
  {
    number: "03",
    title: "Проверьте и доработайте",
    description: "Femida AI предоставляет детальные ответы со ссылками на источники. Проверяйте, дорабатывайте и экспортируйте прямо в ваш рабочий процесс.",
  },
];

export const HowItWorks = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Как это <span className="text-primary">работает</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Начните работу с Femida AI за несколько минут. Наша интуитивная платформа 
            создана для юридических профессионалов, которые ценят своё время.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-px bg-border -translate-x-1/2" />
              )}
              
              <div className="text-center">
                {/* Step Number */}
                <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-secondary border border-border mb-6">
                  <span className="text-2xl font-medium text-primary">{step.number}</span>
                </div>
                
                <h3 className="text-xl font-medium mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
