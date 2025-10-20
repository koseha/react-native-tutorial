import { YStack, Text, H2 } from 'tamagui'
import { GestureCalendar } from 'components/GestureCalendar'

export default function TabTwoScreen() {
  const handleDateSelect = (date: Date) => {
    console.log('선택된 날짜:', date.toLocaleDateString('ko-KR'))
  }

  return (
    <YStack flex={1} bg="$background">
      <YStack items="center" p="$4" bg="$blue2">
        <H2 color="$blue10">📅 캘린더</H2>
        <Text color="$blue9" fontSize="$3">
          좌우 스와이프 또는 화살표 버튼으로 달을 변경하세요
        </Text>
      </YStack>

      <GestureCalendar onDateSelect={handleDateSelect} />
    </YStack>
  )
}
