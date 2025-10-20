import React, { useState } from 'react'
import { ArrowLeft, ArrowRight } from '@tamagui/lucide-icons'
import { Button, H3, XStack, YStack, Text, ScrollView } from 'tamagui'

interface CalendarProps {
  onDateSelect?: (date: Date) => void
}

export function Calendar({ onDateSelect }: CalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const today = new Date()
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // 월의 첫 번째 날과 마지막 날
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)

  // 첫 번째 날의 요일 (0: 일요일, 1: 월요일, ...)
  const firstDayOfWeek = firstDay.getDay()
  const daysInMonth = lastDay.getDate()

  // 이전 달로 이동
  const goToPreviousMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  // 다음 달로 이동
  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  // 달력 날짜 생성
  const generateCalendarDays = () => {
    const days = []

    // 빈 칸 (이전 달의 날짜들)
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(null)
    }

    // 현재 달의 날짜들
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day)
    }

    return days
  }

  // 요일 헤더
  const weekDays = ['일', '월', '화', '수', '목', '금', '토']

  // 월 이름
  const monthNames = [
    '1월', '2월', '3월', '4월', '5월', '6월',
    '7월', '8월', '9월', '10월', '11월', '12월'
  ]

  const calendarDays = generateCalendarDays()

  return (
    <YStack flex={1} bg="$background" p="$4">
      {/* 헤더 */}
      <XStack
        items="center"
        justify="space-between"
        mb="$4"
        bg="$gray2"
        p="$3"
        borderRadius="$4"
      >
        <Button
          size="$3"
          circular
          icon={<ArrowLeft size="$1" />}
          onPress={goToPreviousMonth}
          bg="$blue8"
          color="white"
        />

        <H3 color="$gray12">
          {year}년 {monthNames[month]}
        </H3>

        <Button
          size="$3"
          circular
          icon={<ArrowRight size="$1" />}
          onPress={goToNextMonth}
          bg="$blue8"
          color="white"
        />
      </XStack>

      {/* 요일 헤더 */}
      <XStack mb="$2">
        {weekDays.map((day, index) => (
          <YStack key={index} flex={1} items="center" p="$2">
            <Text
              fontSize="$3"
              fontWeight="bold"
              color={index === 0 ? '$red10' : index === 6 ? '$blue10' : '$gray10'}
            >
              {day}
            </Text>
          </YStack>
        ))}
      </XStack>

      {/* 캘린더 그리드 */}
      <YStack flex={1}>
        {Array.from({ length: 6 }, (_, weekIndex) => (
          <XStack key={weekIndex} mb="$1">
            {Array.from({ length: 7 }, (_, dayIndex) => {
              const dayNumber = calendarDays[weekIndex * 7 + dayIndex]
              const isToday = dayNumber === today.getDate() &&
                month === today.getMonth() &&
                year === today.getFullYear()

              return (
                <YStack
                  key={dayIndex}
                  flex={1}
                  items="center"
                  justify="center"
                  p="$2"
                  m="$1"
                  borderRadius="$3"
                  bg={isToday ? '$blue8' : dayNumber ? '$gray2' : 'transparent'}
                  minHeight={40}
                  pressStyle={{
                    bg: dayNumber ? '$blue6' : 'transparent',
                    scale: 0.95
                  }}
                  onPress={() => {
                    if (dayNumber && onDateSelect) {
                      onDateSelect(new Date(year, month, dayNumber))
                    }
                  }}
                >
                  {dayNumber && (
                    <Text
                      fontSize="$3"
                      color={isToday ? 'white' : '$gray12'}
                      fontWeight={isToday ? 'bold' : 'normal'}
                    >
                      {dayNumber}
                    </Text>
                  )}
                </YStack>
              )
            })}
          </XStack>
        ))}
      </YStack>
    </YStack>
  )
}
