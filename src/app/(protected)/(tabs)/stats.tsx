import React, { useContext, useMemo, useState } from 'react';
import { Dimensions, ScrollView, Text } from 'react-native';
import {
  Box,
  Button,
  ButtonText,
  Heading,
  HStack,
  VStack,
} from '@/components/ui';
import { SafeAreaView } from '@/components/ui/SafeAreaView';
import { View } from 'react-native';
import { SessionContext } from '@/provider/SessionProvider';
import { useClasses } from '@/hooks/useClass';
import { BarChart, LineChart, PieChart } from 'react-native-gifted-charts';
import { useBeltProgress } from '@/hooks/useBelt';
import BJJBeltProgression from '@/components/stats/BJJBeltPreogression';
import { BeltProgressForStats, SelectOption } from '@/types/shared';
import { Skeleton, SkeletonText } from '@/components/ui/skeleton';
import ScrollNavigator from '@/components/ScrollNavigator';
import { useUserSettingsStore } from '@/app/store/userSettingsStore';
import ProfileGymSwitch from '@/components/home/ProfileGymSwitch';
import { format, isAfter, Locale, parseISO, startOfMonth, subMonths } from 'date-fns';
import { enUS, fr, sv } from "date-fns/locale";
import { useCompetitions } from '@/hooks/useCompetitions';
import BJJCompetitionSummary from '@/components/stats/BJJCompetitionSummary';

// Types and helpers in module scope to avoid hook dependency warnings
interface AttendanceItem {
  date: string;
  status: string;
  checked_in: boolean | null;
}

interface BarDatum {
  value: number;
  label: string;
  frontColor: string;
}

type ClassEntry = {
  status: string;
  checked_in: boolean;
  date: string; // "2025-02-17"
};

enum Category {
  BeltProgression = 'Belt Progression',
  TrainingStats = 'Training Stats',
  Competitions = 'Competitions',
}

const StatsPage = () => {
  const { session } = useContext(SessionContext);
  const { data: classes } = useClasses(session?.user.id ?? '');
  const { userSettingsData } = useUserSettingsStore();

  const { data: beltProgress, isLoading: isLoadingBeltProgress } =
    useBeltProgress(session?.user.id ?? '');

  const { data: competitions, isLoading: isLoadingCompetitions } =
    useCompetitions(session?.user.id ?? '');

console.log("COMPETITIONS", competitions)

  const [timeFilter, setTimeFilter] = useState<number | 'this_month'>(
    'this_month',
  );
  const [activeTab, setActiveTab] = React.useState<Category>(
    Category.BeltProgression,
  );

  const options = useMemo<SelectOption[]>(() => {
    return Object.values(Category).map(category => ({
      label: category.charAt(0).toUpperCase() + category.slice(1),
      value: category,
    }));
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab as Category);
  };
  // Calculate total stats

  // Filter buttons
  const filterOptions: { value: number | 'this_month'; label: string }[] = [
    { value: 'this_month', label: '1 Month' },
    { value: 3, label: 'Last 3M' },
    { value: 6, label: 'Last 6M' },
    { value: 12, label: 'Last 12M' },
  ];

  function formatTrainingDataByMonth(
    classes: AttendanceItem[],
    timeFilter: number | 'this_month' = 'this_month',
  ): BarDatum[] {
    const now = new Date();
    let filteredData: AttendanceItem[] = [];
    if (!classes || !Array.isArray(classes)) {
      console.warn('Classes data is not provided or is not an array:', classes);
      return [];
    }

    let cutoffDate: Date | null = null;

    // Apply time filter
    if (timeFilter === 'this_month') {
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();
      cutoffDate = new Date(currentYear, currentMonth, 1);

      filteredData = classes.filter(item => {
        const itemDate = new Date(item.date);
        return (
          itemDate.getMonth() === currentMonth &&
          itemDate.getFullYear() === currentYear
        );
      });
    } else if (typeof timeFilter === 'number') {
      cutoffDate = new Date(
        now.getFullYear(),
        now.getMonth() - (timeFilter - 1),
        1,
      );

      filteredData = classes.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= cutoffDate;
      });
    }

    // Group by month and count classes
    const monthlyData: Record<string, number> = {};
    filteredData?.forEach(item => {
      const itemDate = new Date(item.date);
      const key = `${itemDate.getFullYear()}-${itemDate.getMonth()}`;
      if (item.status === 'attending' && item.checked_in) {
        monthlyData[key] = (monthlyData[key] || 0) + 1;
      }
    });

    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];

    // ✅ Fill missing months
    const barData: BarDatum[] = [];
    if (cutoffDate) {
      const cursor = new Date(cutoffDate);
      while (
        cursor.getFullYear() < now.getFullYear() ||
        (cursor.getFullYear() === now.getFullYear() &&
          cursor.getMonth() <= now.getMonth())
      ) {
        const key = `${cursor.getFullYear()}-${cursor.getMonth()}`;
        const count = monthlyData[key] || 0;

        barData.push({
          value: count,
          label: monthNames[cursor.getMonth()],
          frontColor: count > 0 ? '#177AD5' : '#CCCCCC',
        });

        // Move to next month
        cursor.setMonth(cursor.getMonth() + 1);
      }
    }

    return barData;
  }

  function formatTrainingDataByMonthComplete(
    classes: AttendanceItem[],
    timeFilter: number | 'this_month' = 'this_month',
  ): BarDatum[] {
    const now = new Date();
    let startDate: Date, endDate: Date;

    // Determine date range based on filter
    if (timeFilter === 'this_month') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      endDate = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    } else if (typeof timeFilter === 'number') {
      startDate = new Date(
        now.getFullYear(),
        now.getMonth() - (timeFilter - 1),
        1,
      );
      endDate = now;
    }

    // Filter training data within selected time range
    const filteredData = classes.filter((item: AttendanceItem) => {
      const itemDate = new Date(item.date);
      return itemDate >= startDate && itemDate <= endDate;
    });

    // Initialize all 12 months of the current year
    const monthNames = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const currentYear = now.getFullYear();
    const monthlyData: Record<
      string,
      { label: string; count: number; year: number; month: number }
    > = {};

    for (let i = 0; i < 12; i++) {
      const monthKey = `${currentYear}-${i}`;
      monthlyData[monthKey] = {
        label: monthNames[i],
        count: 0,
        year: currentYear,
        month: i,
      };
    }

    // Count classes per month
    filteredData?.forEach((item: AttendanceItem) => {
      const itemDate = new Date(item.date);
      const year = itemDate.getFullYear();
      const month = itemDate.getMonth();
      const key = `${year}-${month}`;

      // Only count if the month is in our initialized year
      if (
        year === currentYear &&
        monthlyData[key] &&
        item.status === 'attending' &&
        item.checked_in
      ) {
        monthlyData[key].count++;
      }
    });

    // Convert to chart format
    const barData = (
      Object.values(monthlyData) as Array<{
        label: string;
        count: number;
        year: number;
        month: number;
      }>
    )
      .sort((a, b) => a.month - b.month)
      .map(month => ({
        value: month.count,
        label: month.label,
        frontColor: month.count > 0 ? '#177AD5' : '#CCCCCC',
      }));

    return barData;
  }

  function getColor(type: string) {
    switch (type) {
      case 'BJJ':
        return '#8B5CF6';
      case 'NoGi/SW':
        return '#4F46E5';
      case 'MMA':
        return '#14B8A6';
      case 'Seminar':
        return '#EC4899';
      case 'Open Mat':
        return '#A78BFA';
      case 'BJJ/MMA':
        return '#F59E0B';
      default:
        return '#8b5cf6';
    }
  }

  function formatClassTypeData(classes: AttendanceItem[]): BarDatum[] {
    const classTypeData: Record<string, number> = {};
    classes?.forEach(item => {
      classTypeData[item.team_classes.type] =
        (classTypeData[item.team_classes.type] || 0) + 1;
    });

    const total = Object.values(classTypeData).reduce((sum, v) => sum + v, 0);

    return Object.entries(classTypeData).map(([label, value]) => ({
      value,
      label,
      percentage: total > 0 ? (value / total) * 100 : 0, // new field
      color: getColor(label),
    }));
  }

  const chartData = useMemo(() => {
    const safeClasses: AttendanceItem[] = (classes ?? []).map(c => {
      const obj = c as {
        date?: string;
        status?: string;
        checked_in?: boolean | null;
      };
      return {
        date: obj.date ?? '',
        status: obj.status ?? '',
        checked_in: obj.checked_in ?? false,
      };
    });
    if (timeFilter === 'this_month') {
      return formatTrainingDataByMonth(safeClasses, 'this_month');
    }
    if (typeof timeFilter === 'number') {
      if (timeFilter === 12) {
        return formatTrainingDataByMonthComplete(safeClasses, 12);
      }
      // Support 3M, 6M, etc. with the simple formatter
      return formatTrainingDataByMonth(safeClasses, timeFilter);
    }
    return [];
  }, [classes, timeFilter]);

  const classTypeData = useMemo(() => {
    return formatClassTypeData(classes);
  }, [classes]);

  const beltsMap = {};

  beltProgress?.forEach(d => {
    const date = new Date(d.promotion_date);
    if (!beltsMap[d.belt_rank] || date < new Date(beltsMap[d.belt_rank].date)) {
      beltsMap[d.belt_rank] = {
        belt: d.belt_rank,
        date: date.toISOString().split('T')[0], // YYYY-MM-DD
        stripes: d.stripes,
      };
    }
  });

  // Convert to sorted array
  const progression: BeltProgressForStats[] = Object.values(beltsMap).sort(
    (a, b) => new Date(a.date) - new Date(b.date),
  );

  // Add duration until next belt
  for (let i = 0; i < progression.length; i++) {
    const current = progression[i];
    const next = progression[i + 1];
    if (next) {
      const diffMs = new Date(next.date) - new Date(current.date);
      const years = (diffMs / (1000 * 60 * 60 * 24 * 365)).toFixed(1);
      current.duration = `${years} years`;
    } else {
      current.duration = 'current belt';
    }
  }

  const userLang = Intl.DateTimeFormat().resolvedOptions().locale.slice(0, 2); 
// e.g. "fr" | "sv" | "en"

const localeMap: Record<string, Locale> = {
  en: enUS,
  fr,
  sv,
};

function getLocale(code: string): Locale {
  return localeMap[code] || enUS; // fallback
}

const currentLocale = getLocale(userLang);

  const weekDays = Array.from({ length: 7 }).map((_, i) =>
    format(new Date(2021, 5, i + 6), "EEEEE", { locale: currentLocale })
  );



  const barData = useMemo(() => {
    if (!classes?.length) return [];

    // Determine date range
    const now = new Date();
    let startDate: Date;

    if (timeFilter === "this_month") {
      startDate = startOfMonth(now);
    } else {
      startDate = subMonths(now, timeFilter);
    }

    // Filter relevant data
    const filtered = classes.filter((d) => {
      const dDate = parseISO(d.date);
      return isAfter(dDate, startDate) && d.checked_in;
    });

    // Count per weekday
    const counts = Array(7).fill(0);
    filtered.forEach((d) => {
      const day = parseISO(d.date).getDay(); // 0=Sun ... 6=Sat
      counts[day] += 1;
    });

    // Convert to chart format
    return counts.map((count, i) => ({
      value: count,
      label: weekDays[i],
      frontColor: count > 0 ? "#177AD5" : "lightgray",
    }));
  }, [classes, timeFilter, weekDays]);

  function getNoShowRatio(
    data: ClassEntry[],
    months: number | 'this_month'
  ) {
    const now = new Date();
    let startDate: Date;
  
    if (months === 'this_month') {
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
    } else {
      startDate = new Date();
      startDate.setMonth(now.getMonth() - months);
    }
  
    // Filter only relevant data
    const filtered = data && Array.isArray(data) ? data.filter(d => new Date(d.date) >= startDate) : [];
  
    // Group by week number
    const grouped: Record<string, { total: number; noShow: number }> = {};
  
    filtered.forEach(d => {
      if (d.status === 'attending') {
        const weekKey = `${new Date(d.date).getFullYear()}-W${getWeekNumber(
          new Date(d.date)
        )}`;
  
        if (!grouped[weekKey]) grouped[weekKey] = { total: 0, noShow: 0 };
  
        grouped[weekKey].total++;
        if (!d.checked_in) grouped[weekKey].noShow++;
      }
    });
  
    // Format for chart
    return Object.entries(grouped).map(([key, val]) => ({
      value: val.total > 0 ? (val.noShow / val.total) * 100 : 0,
      label: key.split('-W')[1], // show week number
    }));
  }
  
  function getWeekNumber(date: Date) {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil(((d.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  }

  const lineData = getNoShowRatio(classes, timeFilter); // e.g. last 3 months


  function formatWinLossStacked(comps, months: number) {
    const now = new Date();
    const cutoff = new Date();
    cutoff.setMonth(now.getMonth() - months);
  
    const filtered = comps && Array.isArray(comps) ? comps.filter(c => new Date(c.date) >= cutoff) : []   ;
  
    // group by month
    const grouped: Record<string, {win: number; loss: number}> = {};
    filtered.forEach(c => {
      const label = format(new Date(c.date), "MMM");
  
      if (!grouped[label]) grouped[label] = {win: 0, loss: 0};
  
      c.fights.forEach(f => {
        if (f.result === "win") grouped[label].win++;
        else if (f.result === "loss") grouped[label].loss++;
      });
    });
  
    // convert into stacked chart format
    return Object.entries(grouped).map(([label, {win, loss}]) => ({
      label,
      stacks: [
        {value: win, color: "#4ABFF4"},   // wins
        {value: loss, color: "orange"},   // losses
      ],
    }));
  }

  const stackedData = formatWinLossStacked(competitions, 12);



  return (
    <SafeAreaView style={{ flex: 1 }}>
      <ProfileGymSwitch user={userSettingsData} showActionsheet={false} />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 24 }}
        showsVerticalScrollIndicator={false}>
        <Box className="flex-row items-center justify-center">
          <ScrollNavigator
            activeTab={activeTab}
            setActiveTab={handleTabChange}
            options={options}
          />
        </Box>

          
         { activeTab === Category.BeltProgression &&  <BJJBeltProgression beltProgress={progression || []}  isLoadingBeltProgress={isLoadingBeltProgress}/>}

       


{activeTab === Category.TrainingStats && <Box className=' my-4'>
        <HStack className="mt-6 space-x-2 px-4">
          {filterOptions.map(option => (
            <Button
              key={option.value}
              variant={timeFilter === option.value ? 'solid' : 'outline'}
              size="sm"
              onPress={() => setTimeFilter(option.value)}
              className={`flex-1 mr-1 ${timeFilter === option.value ? 'bg-medium-purple-200 border border-medium-purple-300' : 'bg-white' }`}>
              <ButtonText className={`${timeFilter === option.value ? 'text-medium-purple-800' : 'text-gray-600' }`}>{option.label}</ButtonText>
            </Button>
          ))}
        </HStack>

      

        {/* Bar Chart Container */}
        <Box className="mx-4 mt-6 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <VStack className="mb-4">
            <Heading className="text-xl font-bold text-gray-900 dark:text-white">
              Training Attendance
            </Heading>
            <Text className="text-sm text-gray-600 dark:text-gray-300">
             This chart shows the number of classes you&apos;ve attended by month.
            </Text>
          </VStack>

          <BarChart
            barWidth={22}
            frontColor={'#8b5cf6'}
            noOfSections={3}
            barBorderRadius={4}
            data={chartData}
            yAxisThickness={0}
            xAxisThickness={0}
            isAnimated
            animationDuration={1000}
          />
        </Box>

        <Box className="mx-4 mt-6 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <VStack className="mb-4">
            <Heading className="text-xl font-bold text-gray-900 dark:text-white">
              Training Attendance by Day
            </Heading>
            <Text className="text-sm text-gray-600 dark:text-gray-300">
              This chart shows the number of classes you&apos;ve attended by day of the week.
            </Text>
          </VStack>

          <BarChart
          barWidth={10}
          barBorderRadius={4}
          barBorderColor="red"
          color="pink"
          data={barData}
          yAxisThickness={0}
          xAxisThickness={0}
          />
        </Box>

        <Box className="mx-4 mt-6   rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <VStack className="mb-4">
            <Heading className="text-xl font-bold text-gray-900 dark:text-white">
              No Show Ratio by Week
            </Heading>
            <Text className="text-sm text-gray-600 dark:text-gray-300">
              Each time you attend a class, you get a check-in. 
            </Text>
            <Text className="text-sm text-gray-600 dark:text-gray-300">
              If you don&apos;t check-in, you&apos;re considered a no-show.
            </Text>
          </VStack>

          <LineChart
          width={Dimensions.get('window').width - 182}
          curved
        data={lineData}
        color={'#cbb5fd'}
        thickness={3}
        dataPointsColor={'#2a1065'}
      />
        </Box>

        <Box className="mx-4 mt-6 rounded-2xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <VStack className="mb-4">
            <Heading className="text-xl font-bold text-gray-900 dark:text-white">
              Class Type Breakdown
            </Heading>
            <Text className="text-sm text-gray-600 dark:text-gray-300">
              This chart shows the percentage of classes you&apos;ve attended vs. the percentage of classes you&apos;ve no-showed.
            </Text>
          </VStack>

          <View className="flex-row items-center justify-center">
            {/* Pie Chart Container */}
            <PieChart
              donut
              showText
              radius={150}
              textSize={20}
              isAnimated
              animationDuration={1000}
              textColor="#ffffff"
              data={classTypeData}
            />
          </View>

          <Box className="mt-4 flex-row flex-wrap">
            {classTypeData.map(item => (
              <Box
                key={item.label}
                className="w-1/3 flex-col items-center justify-center p-2" // w-1/3 makes 3 per row
              >
                <Box className="flex-row items-center justify-center">
                  <Box
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <Text className="ml-1 text-sm text-gray-600 dark:text-gray-300">
                    {item.label}
                  </Text>
                </Box>
                <Text className="ml-2 text-sm text-gray-600 dark:text-gray-300">
                  {item.percentage} %{' '}
                </Text>
              </Box>
            ))}
          </Box>

          
        </Box>

       

        </Box>
        }

        {activeTab === Category.Competitions && <BJJCompetitionSummary competitionData={competitions ?? []} />}
      </ScrollView>
    </SafeAreaView>
  );
};

export default StatsPage;
