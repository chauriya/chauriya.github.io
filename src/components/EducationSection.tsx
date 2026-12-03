import { Card } from "@/components/ui/card";

const education = [
  { degree: "Master of Computer Applications (MCA)", period: "August 2010 – May 2013" },
  { degree: "Bachelor of Computer Applications (BCA)", period: "August 2007 – 2010" }
];

const EducationSection = () => (
  <section className="bg-gradient-accent py-16">
    <div className="container mx-auto max-w-4xl px-4">
      <h2 className="mb-8 text-center text-3xl font-bold text-primary">Education</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {education.map(({ degree, period }) => (
          <Card key={degree} className="p-6 shadow-soft">
            <h3 className="text-lg font-semibold text-primary">{degree}</h3>
            <p className="font-medium text-foreground">Nagpur University</p>
            <p className="mt-2 text-sm text-muted-foreground">{period}</p>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default EducationSection;
