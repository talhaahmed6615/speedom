import { CalendarX, Scissors, Filter, Turtle } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

const ProblemsSection = () => {
  const problems = [
    {
      icon: CalendarX,
      title: "Inconsistent Posting",
      description: "Sporadic content hurts your algorithm reach and audience engagement",
    },
    {
      icon: Scissors,
      title: "No Editing Workflow",
      description: "Raw footage sits unused while competitors dominate your space",
    },
    {
      icon: Filter,
      title: "No Sales Filter",
      description: "Great content with no way to convert viewers into paying customers",
    },
    {
      icon: Turtle,
      title: "Slow Website",
      description: "Poor site performance kills conversions before they start",
    },
  ];

  return (
    <section className="py-20 bg-surface-100">
      <div className="container-speedom">
        <div className="text-center mb-16">
          <h2 className="font-space-grotesk font-bold text-4xl lg:text-5xl mb-6">
            Stop Struggling With <span className="text-accent">These Problems</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {problems.map((problem, index) => {
            const IconComponent = problem.icon;
            return (
              <div 
                key={index}
                className="bg-surface-200 rounded-2xl p-6 text-center border border-white/10"
                data-testid={`problem-card-${index}`}
              >
                <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <IconComponent className="w-8 h-8 text-accent" />
                </div>
                <h3 className="font-space-grotesk font-bold text-lg mb-2">{problem.title}</h3>
                <p className="text-text-secondary text-sm">{problem.description}</p>
              </div>
            );
          })}
        </div>
        
        <div className="text-center">
          <Link href="/services" data-testid="link-services-solutions">
            <Button className="bg-primary text-black px-8 py-4 rounded-2xl font-medium text-lg hover:bg-primary/90 transition-all transform hover:scale-105">
              See Our Solutions
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProblemsSection;
