import { ArrowLeft, Home, RotateCcw } from '@tamagui/lucide-icons'
import { Button, H2, Paragraph, XStack, YStack } from 'tamagui'
import { useRouter } from 'expo-router'

export default function ThirdScreen() {
  const router = useRouter()

  return (
    <YStack flex={1} items="center" justify="center" gap="$6" px="$6" bg="$background">
      <YStack items="center" gap="$4">
        <H2>세 번째 화면</H2>
        <Paragraph textAlign="center" color="$gray10">
          마지막 화면입니다! 🎉
          Stack Navigator를 사용해서 여러 화면을 성공적으로 탐색했습니다.
        </Paragraph>
      </YStack>

      <YStack gap="$3" width="100%" maxWidth={300}>
        <Button
          size="$4"
          theme="red"
          icon={<ArrowLeft size="$1" />}
          onPress={() => router.back()}
        >
          이전 화면으로
        </Button>

        <Button
          size="$4"
          theme="blue"
          icon={<RotateCcw size="$1" />}
          onPress={() => router.push('/stack-demo')}
        >
          처음부터 다시 시작
        </Button>

        <Button
          size="$4"
          theme="gray"
          icon={<Home size="$1" />}
          onPress={() => router.push('/(tabs)')}
        >
          홈으로 돌아가기
        </Button>
      </YStack>
    </YStack>
  )
}
