import React, { memo } from 'react';
import { Calendar } from "@marceloterreiro/flash-calendar";

interface PerfTestCalendarItemDayWithContainerProps {
  children: React.ReactNode;
  containerTheme?: any;
  dayHeight: number;
  daySpacing: number;
  isStartOfWeek?: boolean;
  metadata: any;
  onPress?: (dateId: string) => void;
}

export const PerfTestCalendarItemDayWithContainer = memo(
  ({
    children,
    containerTheme,
    dayHeight,
    daySpacing,
    isStartOfWeek,
    metadata,
    onPress,
  }: PerfTestCalendarItemDayWithContainerProps) => {
    return (
      <Calendar.Item.Day.Container
        dayHeight={dayHeight}
        daySpacing={daySpacing}
        isStartOfWeek={isStartOfWeek || false}
        theme={containerTheme}
      >
        <Calendar.Item.Day
          metadata={metadata}
          height={dayHeight}
          onPress={() => onPress?.(metadata.id)}
        >
          {children}
        </Calendar.Item.Day>
      </Calendar.Item.Day.Container>
    );
  }
);

PerfTestCalendarItemDayWithContainer.displayName = "PerfTestCalendarItemDayWithContainer";
