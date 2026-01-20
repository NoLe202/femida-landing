import femidaLogo from "@/assets/femida-logo.png";

const footerLinks = {
  Продукт: ["Платформа", "Решения", "Цены", "Безопасность", "Интеграции"],
  Компания: ["О нас", "Карьера", "Блог", "Пресса", "Контакты"],
  Правовая: ["Политика конфиденциальности", "Условия использования", "Cookie", "GDPR"],
};

export const Footer = () => {
  return (
    <footer className="py-16 px-6 border-t border-border" id="about">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <img src={femidaLogo} alt="Femida AI" className="h-8 w-8" />
              <span className="text-xl font-semibold">Femida AI</span>
            </a>
            <p className="text-sm text-muted-foreground mb-4">
              Продвинутый юридический ассистент на основе ИИ для современной юридической практики.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-medium mb-4 text-sm">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex items-center justify-center">
          <p className="text-sm text-muted-foreground">
            © 2026 Femida AI. Все права защищены.
          </p>
        </div>
      </div>
    </footer>
  );
};
