import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$99",
    period: "/month",
    description: "Perfect for solo practitioners and small practices.",
    features: [
      "500 AI queries per month",
      "Basic legal research",
      "Document drafting",
      "Email support",
      "1 user",
    ],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$299",
    period: "/month",
    description: "For growing firms that need more power and features.",
    features: [
      "Unlimited AI queries",
      "Advanced legal research",
      "Contract review & analysis",
      "Priority support",
      "Up to 10 users",
      "Custom workflows",
      "API access",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large firms with specific requirements.",
    features: [
      "Everything in Professional",
      "Unlimited users",
      "Dedicated account manager",
      "Custom integrations",
      "On-premise deployment",
      "SLA guarantee",
      "Training & onboarding",
    ],
    highlighted: false,
  },
];

export const Pricing = () => {
  return (
    <section className="py-20 px-6" id="pricing">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-medium mb-4">
            Simple, Transparent <span className="text-primary">Pricing</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose the plan that fits your practice. All plans include a 14-day free trial.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-xl p-6 border ${
                plan.highlighted
                  ? "bg-primary/5 border-primary"
                  : "bg-card border-border"
              }`}
            >
              {plan.highlighted && (
                <div className="inline-block px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full mb-4">
                  Most Popular
                </div>
              )}
              
              <h3 className="text-xl font-medium mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-medium">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>
              
              <Button
                className="w-full mb-6"
                variant={plan.highlighted ? "default" : "outline"}
              >
                Start Free Trial
              </Button>
              
              <ul className="space-y-3">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3 text-sm">
                    <Check className="text-primary shrink-0" size={16} />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
