import React from 'react';
import { ScheduleItem, Committee } from '../types';
import { cn } from '../lib/utils';
import { MapPin } from 'lucide-react';

interface ScheduleCardProps {
  item: ScheduleItem;
  category?: Committee;
  index?: number;
  onCategoryClick?: () => void;
}

const ScheduleCard = React.memo(({ item, category, index = 0, onCategoryClick }: ScheduleCardProps) => {
  const isLive = item.status === 'live';
  const isCompleted = item.status === 'completed';

  return (
    <div
      onClick={onCategoryClick}
      className={cn(
        "grid grid-cols-[80px_1fr] md:grid-cols-[120px_1fr] gap-0 items-start relative group",
        onCategoryClick && "cursor-pointer",
        isLive ? "st-live" : isCompleted ? "st-completed" : "st-upcoming"
      )}
    >
      {/* Time Column */}
      <div className="pt-7 pr-4 md:pr-8 text-right flex-shrink-0 tabular-nums">
        <div className="font-display text-lg md:text-2xl tracking-wider text-text leading-none">
          {item.time_start}
        </div>
        {item.time_end && (
          <div className="font-ui text-[10px] font-bold text-muted uppercase tracking-widest mt-1">
            — {item.time_end}
          </div>
        )}
      </div>

      {/* Body Column */}
      <div className="relative pl-8 md:pl-12 pb-10 border-l border-border group-last:pb-0">
        {/* Node Dot */}
        <div className={cn(
          "absolute left-[-6px] top-7 w-3 h-3 rounded-full border-2 border-bg z-10 transition-all duration-300",
          isLive ? "bg-danger shadow-[0_0_15px_rgba(230,57,70,0.8)] scale-125" :
          isCompleted ? "bg-success" : "bg-bg3 ring-1 ring-border"
        )} />

        {/* Card */}
        <div className={cn(
          "card-glass p-6 transition-all duration-200 hover:translate-x-1 group-hover:border-white/20",
          isLive ? "bg-danger/5 border-danger/30" :
          isCompleted ? "bg-success/5 border-success/20" :
          ""
        )}>
          <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
            <div className="flex-1 min-w-[200px]">
              <div className="flex items-center gap-3 mb-1">
                {item.day_label && (
                  <span className="font-ui text-[10px] font-bold uppercase tracking-widest text-accent">
                    {item.day_label}
                  </span>
                )}
                {category && (
                  <span className="font-ui text-[10px] font-bold uppercase tracking-widest text-muted">
                    · {category.name}
                  </span>
                )}
              </div>
              <h4 className="text-xl md:text-2xl text-text tracking-wide uppercase">
                {item.title}
              </h4>
              {item.subtitle && (
                <p className="font-sans text-xs text-muted leading-relaxed mt-1">
                  {item.subtitle}
                </p>
              )}
            </div>

            <div className={cn(
              "font-ui text-[10px] font-bold uppercase tracking-[2px]",
              isLive ? "text-danger" : isCompleted ? "text-success" : "text-muted"
            )}>
              {isLive ? "Live Now" : isCompleted ? "Completed" : "Upcoming"}
            </div>
          </div>

          {item.venue && (
            <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2 font-ui text-[10px] text-muted font-bold uppercase tracking-widest">
                <MapPin size={14} className="text-accent" />
                {item.venue}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

export default ScheduleCard;
