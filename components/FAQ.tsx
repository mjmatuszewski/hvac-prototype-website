import { FAQ_ITEMS } from "@/lib/constants";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <section
      id="faq"
      data-reveal
      className="w-full py-20 px-4 sm:px-6"
      style={{
        background: "var(--color-bg)",
        scrollMarginTop: "calc(var(--header-height) + 16px)",
      }}
    >
      <div className="mx-auto max-w-3xl">
        <h2
          className="text-4xl sm:text-5xl font-black text-center mb-4"
          style={{ color: "var(--color-text-primary)" }}
        >
          Common Questions
        </h2>
        <p
          className="text-center text-lg mb-12"
          style={{ color: "var(--color-text-secondary)" }}
        >
          Straight answers, no runaround.
        </p>

        <Accordion
          className="rounded-[20px] overflow-hidden"
          style={{
            background: "var(--color-glass-bg)",
            backdropFilter: "blur(16px) saturate(140%)",
            border: "1px solid var(--color-glass-border)",
          }}
        >
          {FAQ_ITEMS.map(({ question, answer }, i) => (
            <AccordionItem
              key={question}
              value={String(i)}
              className="px-6"
              style={{ borderColor: "var(--color-border)" }}
            >
              <AccordionTrigger
                className="text-sm font-medium py-4 hover:no-underline hover:opacity-80"
                style={{ color: "var(--color-text-primary)" }}
              >
                {question}
              </AccordionTrigger>
              <AccordionContent
                className="text-sm pb-4"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
