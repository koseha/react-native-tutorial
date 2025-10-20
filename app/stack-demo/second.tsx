import { ArrowLeft, ArrowRight, Home } from '@tamagui/lucide-icons'
import { Button, H2, Paragraph, XStack, YStack } from 'tamagui'
import { useRouter } from 'expo-router'

export default function SecondScreen() {
  const router = useRouter()

  return (
    <YStack flex={1} items="center" justify="center" gap="$6" px="$6" bg="$background">
      <YStack items="center" gap="$4">
        <H2>두 번째 화면</H2>
        <Paragraph textAlign="center" color="$gray10">
          축하합니다! 두 번째 화면에 도착했습니다.
          계속해서 세 번째 화면으로 이동하거나 이전 화면으로 돌아갈 수 있습니다.
        </Paragraph>
      </YStack>

      <YStack gap="$3" width="100%" maxWidth={300}>
        <Button
          size="$4"
          theme="purple"
          iconAfter={<ArrowRight size="$1" />}
          onPress={() => router.push('/stack-demo/third')}
        >
          세 번째 화면으로 이동
        </Button>

        <Button
          size="$4"
          theme="orange"
          icon={<ArrowLeft size="$1" />}
          onPress={() => router.back()}
        >
          이전 화면으로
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
