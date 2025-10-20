import React, { useState, useRef } from 'react'
import { ArrowLeft, ArrowRight } from '@tamagui/lucide-icons'
import { Button, H3, XStack, YStack, Text } from 'tamagui'

interface GestureCalendarProps {
  onDateSelect?: (date: Date) => void
}

export function GestureCalendar({ onDateSelect }: GestureCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const touchStartX = useRef<number>(0)
  const touchStartY = useRef<number>(0)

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

  // 터치 시작 핸들러
  const handleTouchStart = (event: any) => {
    const touch = event.nativeEvent.touches[0]
    touchStartX.current = touch.pageX
    touchStartY.current = touch.pageY
  }

  // 터치 종료 핸들러 (스와이프 감지)
  const handleTouchEnd = (event: any) => {
    const touch = event.nativeEvent.changedTouches[0]
    const deltaX = touch.pageX - touchStartX.current
    const deltaY = touch.pageY - touchStartY.current

    // 수평 스와이프가 수직 스와이프보다 클 때만 동작
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
      if (deltaX > 0) {
        // 오른쪽으로 스와이프 (이전 달)
        goToPreviousMonth()
      } else {
        // 왼쪽으로 스와이프 (다음 달)
        goToNextMonth()
      }
    }
  }


  // 달력 날짜 생성
  const generateCalendarDays = () => {
    const days: (number | null)[] = []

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
    <YStack
      flex={1}
      bg="$background"
      p="$4"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* 헤더 */}
      <XStack
        items="center"
        justify="space-between"
        mb="$4"
        bg="gray"
        p="$3"
      >
        <Button
          size="$3"
          circular
          icon={<ArrowLeft size="$1" />}
          onPress={goToPreviousMonth}
          bg="$blue8"
          color="white"
        />

        <H3 color="black">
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

      {/* 안내 메시지 */}
      <Text
        color="gray"
        fontSize="$2"
        mb="$3"
      >
        좌우 스와이프 또는 화살표 버튼으로 달을 변경할 수 있습니다
      </Text>

      {/* 요일 헤더 */}
      <XStack mb="$2">
        {weekDays.map((day, index) => (
          <YStack key={index} flex={1} items="center" p="$2">
            <Text
              fontSize="$3"
              fontWeight="bold"
              color={index === 0 ? 'red' : index === 6 ? 'blue' : 'gray'}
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
                  bg={isToday ? '$blue8' : dayNumber ? 'lightgray' : 'transparent'}
                  height={40}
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
                      color={isToday ? 'white' : 'black'}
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
