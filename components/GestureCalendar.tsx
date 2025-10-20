import React, { useState, useRef } from 'react'
import { ArrowLeft, ArrowRight } from '@tamagui/lucide-icons'
import { Button, H3, XStack, YStack, Text } from 'tamagui'
import { PanGestureHandler, State } from 'react-native-gesture-handler'
import LottieView from 'lottie-react-native'

interface GestureCalendarProps {
  onDateSelect?: (date: Date) => void
}

export function GestureCalendar({ onDateSelect }: GestureCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [isAnimating, setIsAnimating] = useState(false)
  const lottieRef = useRef<LottieView>(null)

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
    if (isAnimating) return
    setIsAnimating(true)
    lottieRef.current?.play()
    setTimeout(() => {
      setCurrentDate(new Date(year, month - 1, 1))
      setIsAnimating(false)
    }, 300)
  }

  // 다음 달로 이동
  const goToNextMonth = () => {
    if (isAnimating) return
    setIsAnimating(true)
    lottieRef.current?.play()
    setTimeout(() => {
      setCurrentDate(new Date(year, month + 1, 1))
      setIsAnimating(false)
    }, 300)
  }

  // 제스처 핸들러
  const gestureHandler = (event: any) => {
    if (event.nativeEvent.state === State.END && !isAnimating) {
      const { translationX, velocityX } = event.nativeEvent

      // 스와이프 임계값
      const threshold = 50
      const shouldSwipe = Math.abs(translationX) > threshold || Math.abs(velocityX) > 300

      if (shouldSwipe) {
        if (translationX > 0) {
          // 오른쪽으로 스와이프 (이전 달)
          goToPreviousMonth()
        } else {
          // 왼쪽으로 스와이프 (다음 달)
          goToNextMonth()
        }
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
    <PanGestureHandler onHandlerStateChange={gestureHandler}>
      <YStack
        flex={1}
        bg="$background"
        p="$4"
        position="relative"
      >
        {/* Lottie 애니메이션 오버레이 */}
        {isAnimating && (
          <YStack
            position="absolute"
            t={0}
            l={0}
            r={0}
            b={0}
            elevation={1000}
            bg="rgba(255, 255, 255, 0.8)"
            items="center"
            justify="center"
            zIndex={1000}
          >
            <LottieView
              ref={lottieRef}
              source={require('../assets/animations/page-swipe.json')}
              autoPlay={false}
              loop={false}
              style={{ width: 120, height: 120 }}
            />
          </YStack>
        )}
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
            disabled={isAnimating}
            opacity={isAnimating ? 0.5 : 1}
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
            disabled={isAnimating}
            opacity={isAnimating ? 0.5 : 1}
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
        <YStack flex={1} opacity={isAnimating ? 0.7 : 1}>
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
                    bg={isToday ? '$blue8' : dayNumber ? '$gray3' : 'transparent'}
                    height={40}
                    borderRadius="$3"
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
                        color={isToday ? 'white' : '$gray11'}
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
    </PanGestureHandler>
  )
}
