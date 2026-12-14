"use client";

import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../retro-style-accordion";

export default function MultipleExample() {
  return (
    <div className="flex w-full justify-center p-6">
      <Accordion type="multiple" defaultValue={["a", "b"]} accent="pink" className="max-w-lg">
        <AccordionItem value="a">
          <AccordionTrigger>Several can stay open</AccordionTrigger>
          <AccordionContent>With type=&quot;multiple&quot;, opening one does not close the others.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Pick a colour</AccordionTrigger>
          <AccordionContent>accent takes a preset such as pink, or any CSS colour.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="c" disabled>
          <AccordionTrigger>A disabled item</AccordionTrigger>
          <AccordionContent>You cannot open this.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
