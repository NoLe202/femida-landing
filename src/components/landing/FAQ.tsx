import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is Femida AI secure enough for confidential legal matters?",
    answer: "Absolutely. Femida AI is built with enterprise-grade security, including end-to-end encryption, SOC 2 Type II compliance, and data isolation. Your data is never used to train our models, and we maintain strict confidentiality standards that meet or exceed bar association requirements.",
  },
  {
    question: "How accurate is the legal research and analysis?",
    answer: "Femida AI is trained on millions of legal documents and continuously updated with the latest case law and statutes. While we achieve industry-leading accuracy, we always recommend attorney review of AI-generated content. Every response includes citations so you can verify the sources.",
  },
  {
    question: "Can I integrate Femida AI with my existing tools?",
    answer: "Yes! Femida AI integrates with popular legal practice management software, document management systems, and productivity tools. Our Professional and Enterprise plans include API access for custom integrations.",
  },
  {
    question: "What jurisdictions does Femida AI cover?",
    answer: "Femida AI covers all U.S. federal and state jurisdictions, with expanding coverage in the UK, Canada, Australia, and the EU. Contact us for specific jurisdiction requirements.",
  },
  {
    question: "How does the free trial work?",
    answer: "Our 14-day free trial gives you full access to all features of your chosen plan. No credit card required to start. If you decide Femida AI isn't right for you, simply don't subscribe—there are no obligations.",
  },
  {
    question: "Can I cancel or change my plan at any time?",
    answer: "Yes, you can upgrade, downgrade, or cancel your subscription at any time. Changes take effect at the start of your next billing cycle. We don't believe in lock-in contracts.",
  },
];

export const FAQ = () => {
  return (
    <section className="py-20 px-6 bg-secondary/30" id="resources">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>
          <p className="text-muted-foreground">
            Everything you need to know about Femida AI.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/50"
            >
              <AccordionTrigger className="text-left hover:no-underline py-4">
                <span className="font-medium">{faq.question}</span>
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
