import React from "react";

function SectionWrapper({ children }: { children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl p-1 sm:p-6 lg:p-8">
      {children}
    </section>
  );
}

export default SectionWrapper;
