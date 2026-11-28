import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "../../data/content";
import { Section } from "./Section";

export function Faq() {
  return (
    <Section id="faq" label="FAQ" title="Frequently asked questions" band>
      <Accordion
        type="single"
        collapsible
        defaultValue="faq-0"
        className="max-w-3xl border-t border-border"
        data-ocid="faq.panel"
      >
        {FAQS.map((item, i) => (
          <AccordionItem
            key={item.q}
            value={`faq-${i}`}
            className="border-b border-border"
          >
            <AccordionTrigger
              data-ocid={`faq.toggle.${i + 1}`}
              className="py-5 text-left font-display text-lg font-semibold tracking-tight transition-smooth hover:text-primary hover:no-underline"
            >
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}
