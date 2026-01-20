import { FolderOpen, Zap, FileSearch, FileCheck, ShieldAlert, ChevronDown, Plus, FileText, AlertTriangle, List, MessageSquare, Paperclip, Send } from "lucide-react";

export const ProductShowcase = () => {
  return (
    <section className="py-12 px-6 font-sans" id="platform">
      <div className="max-w-5xl mx-auto">
        {/* Product UI Mockup */}
        <div className="bg-background rounded-lg border border-border/30 overflow-hidden shadow-2xl">
          <div className="flex flex-col md:flex-row min-h-[75vh]">
            {/* Sidebar - darker background */}
            <div className="w-full md:w-64 bg-[hsl(0,0%,8%)] border-b md:border-b-0 md:border-r border-border/50 p-4 font-sans">
              <div className="space-y-1">
                {/* Документы */}
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground">
                  <FolderOpen size={18} />
                  <span className="text-sm font-normal tracking-normal">Документы</span>
                </div>
                
                {/* Автоматизации with nested items */}
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg text-muted-foreground">
                  <Zap size={18} />
                  <span className="text-sm font-normal tracking-normal">Автоматизации</span>
                  <ChevronDown size={16} className="ml-auto" />
                </div>
                
                {/* Nested automation items */}
                <div className="ml-4 space-y-1">
                  <div className="flex items-center gap-3 px-3 py-1.5 rounded-lg text-muted-foreground/60">
                    <FileSearch size={16} />
                    <span className="text-sm font-normal tracking-normal">Краткое резюме документа</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-1.5 rounded-lg text-muted-foreground/60">
                    <FileCheck size={16} />
                    <span className="text-sm font-normal tracking-normal">Анализ договора</span>
                  </div>
                  <div className="flex items-center gap-3 px-3 py-1.5 rounded-lg text-muted-foreground/60">
                    <ShieldAlert size={16} />
                    <span className="text-sm font-normal tracking-normal">Анализ рисков</span>
                  </div>
                </div>
                
                {/* Новое дело */}
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary mt-2">
                  <Plus size={18} />
                  <span className="text-sm font-medium tracking-normal">Новое дело</span>
                </div>
                
                {/* Недавние дела - increased spacing */}
                <div className="mt-8">
                  <p className="px-3 py-1 text-xs font-medium text-muted-foreground/70 uppercase tracking-wider">Недавние дела</p>
                  <div className="space-y-0.5 mt-2">
                    <div className="px-3 py-1.5 rounded-lg text-muted-foreground text-sm font-normal tracking-normal truncate">
                      Договор поставки ООО "Вектор"
                    </div>
                    <div className="px-3 py-1.5 rounded-lg text-muted-foreground text-sm font-normal tracking-normal truncate">
                      Претензия по контракту #2847
                    </div>
                    <div className="px-3 py-1.5 rounded-lg text-muted-foreground text-sm font-normal tracking-normal truncate">
                      Анализ рисков — аренда
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content - lighter background */}
            <div className="flex-1 bg-[hsl(0,0%,11%)] p-6 md:p-8 flex flex-col">
              {/* Greeting Section */}
              <div className="flex-1 flex flex-col items-center justify-center">
                <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-3 text-center">
                  Добрый день.
                </h2>
                <p className="text-muted-foreground text-center mb-10">
                  Чем Фемида может помочь в работе с документами?
                </p>

                {/* Action Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
                  {/* Card 1 */}
                  <div className="bg-[hsl(0,0%,14%)] border border-border/50 rounded-xl p-4 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted/30 flex items-center justify-center flex-shrink-0">
                      <FileText size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Сделать краткое резюме документа</p>
                      <p className="text-xs text-muted-foreground mt-1">Договор, иск, претензия, судебное решение</p>
                    </div>
                  </div>

                  {/* Card 2 */}
                  <div className="bg-[hsl(0,0%,14%)] border border-border/50 rounded-xl p-4 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted/30 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Найти риски и проблемные места</p>
                      <p className="text-xs text-muted-foreground mt-1">Потенциальные слабости и опасные формулировки</p>
                    </div>
                  </div>

                  {/* Card 3 */}
                  <div className="bg-[hsl(0,0%,14%)] border border-border/50 rounded-xl p-4 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted/30 flex items-center justify-center flex-shrink-0">
                      <List size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Разобрать структуру документа</p>
                      <p className="text-xs text-muted-foreground mt-1">Обязанности, сроки, ответственность, требования</p>
                    </div>
                  </div>

                  {/* Card 4 */}
                  <div className="bg-[hsl(0,0%,14%)] border border-border/50 rounded-xl p-4 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-muted/30 flex items-center justify-center flex-shrink-0">
                      <MessageSquare size={16} className="text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Задать вопрос по документу</p>
                      <p className="text-xs text-muted-foreground mt-1">Анализ по вашему конкретному запросу</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="mt-8 flex items-center gap-3 p-4 bg-[hsl(0,0%,14%)] rounded-xl border border-border/50">
                <input
                  type="text"
                  placeholder="Опишите задачу или загрузите документ..."
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
                  disabled
                />
                <Paperclip size={18} className="text-muted-foreground" />
                <Send size={18} className="text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
