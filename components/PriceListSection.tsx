"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const routes = [
  {
    from: "Jakarta",
    to: "Bandung",
    price: "Rp 85.000",
    duration: "3 jam",
    type: "Executive",
    popular: true,
  },
  {
    from: "Jakarta",
    to: "Semarang",
    price: "Rp 180.000",
    duration: "7 jam",
    type: "VIP",
    popular: false,
  },
  {
    from: "Jakarta",
    to: "Surabaya",
    price: "Rp 280.000",
    duration: "12 jam",
    type: "Executive",
    popular: true,
  },
  {
    from: "Bandung",
    to: "Yogyakarta",
    price: "Rp 200.000",
    duration: "8 jam",
    type: "VIP",
    popular: false,
  },
  {
    from: "Semarang",
    to: "Surabaya",
    price: "Rp 120.000",
    duration: "5 jam",
    type: "Ekonomi",
    popular: false,
  },
  {
    from: "Jakarta",
    to: "Yogyakarta",
    price: "Rp 220.000",
    duration: "9 jam",
    type: "Executive",
    popular: true,
  },
];

function PriceCard({
  route,
  index,
}: {
  route: (typeof routes)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
      className={`group relative rounded-2xl bg-card border border-border p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
        index % 2 !== 0 ? "lg:translate-y-4" : ""
      }`}
    >
      {route.popular && (
        <div className="absolute -top-3 right-4 flex items-center gap-1 rounded-full bg-primary px-3 py-1">
          <Star className="h-3 w-3 fill-primary-foreground text-primary-foreground" />
          <span className="text-xs font-semibold text-primary-foreground">
            Populer
          </span>
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <span className="text-sm font-semibold text-foreground">
          {route.from}
        </span>
        <ArrowRight className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-semibold text-foreground">
          {route.to}
        </span>
      </div>

      <div className="mb-4">
        <span className="text-2xl font-bold text-primary">{route.price}</span>
        <span className="text-sm text-muted-foreground ml-1">/ orang</span>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{route.duration}</span>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
          {route.type}
        </span>
      </div>

      <a
        href="#pesan"
        className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-2.5 text-sm font-medium text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        Pesan
        <ArrowRight className="h-3.5 w-3.5" />
      </a>
    </motion.div>
  );
}

export default function PriceListSection() {
  return (
    <section id="harga" className="py-24 px-6 bg-secondary/50">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-sm font-semibold text-primary uppercase tracking-wider"
          >
            Daftar Harga
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 text-3xl sm:text-4xl font-bold text-foreground text-balance"
          >
            Rute Populer & Harga Terjangkau
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-muted-foreground max-w-lg mx-auto leading-relaxed"
          >
            Temukan rute perjalanan dengan harga terbaik. Kami menawarkan
            berbagai kelas bus sesuai kebutuhan Anda.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {routes.map((route, i) => (
            <PriceCard
              key={`${route.from}-${route.to}`}
              route={route}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
