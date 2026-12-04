"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Medal,
  Award,
  Code,
  Cpu,
  Gamepad,
  Zap,
  BookOpen,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { achievements, achievementTags } from "@/data/achievements";

const iconMap: Record<string, LucideIcon> = {
  trophy: Trophy,
  medal: Medal,
  award: Award,
  code: Code,
  cpu: Cpu,
  gamepad: Gamepad,
  zap: Zap,
  "book-open": BookOpen,
};

export function Achievements() {
  return (
    <section className="relative overflow-hidden bg-muted/30 py-10 md:py-14">
      <div className="mx-auto max-w-5xl px-4 text-center md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Achievements</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base">
            Recognition and milestones from my technical journey
          </p>
        </motion.div>

        <ul className="mt-6 grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement, index) => {
            const Icon = iconMap[achievement.icon] ?? Code;
            return (
              <motion.li
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                  damping: 15,
                }}
                className="min-w-0"
              >
                <Card className="h-full gap-0 rounded-lg py-0 shadow-none transition-colors hover:border-primary/60">
                  <CardContent className="flex min-h-16 grow items-center gap-2.5 px-3 py-2.5 text-left">
                    <Icon
                      className={`size-4 shrink-0 ${achievement.colorClass}`}
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-snug font-medium">{achievement.title}</p>
                  </CardContent>
                </Card>
              </motion.li>
            );
          })}
        </ul>

        <div className="mt-4 inline-flex flex-wrap justify-center gap-1.5">
          {achievementTags.map((tag) => (
            <Badge key={tag} variant="secondary" className="px-2.5 py-0.5 text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}
