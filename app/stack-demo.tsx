import { ArrowRight, Home } from '@tamagui/lucide-icons'
import { Button, H2, Paragraph, XStack, YStack } from 'tamagui'
import { useRouter } from 'expo-router'

export default function StackDemoScreen() {
  const router = useRouter()

  return (
    <YStack flex={1} items="center" justify="center" gap="$6" px="$6" bg="$background">
      <YStack items="center" gap="$4">
        <H2>Stack Navigator 데모</H2>
        <Paragraph textAlign="center" color="$gray10">
          이것은 Stack Navigator의 첫 번째 화면입니다.
          다른 화면으로 이동해보세요!
        </Paragraph>
      </YStack>

      <YStack gap="$3" width="100%" maxWidth={300}>
        <Button
          size="$4"
          theme="green"
          iconAfter={<ArrowRight size="$1" />}
          onPress={() => router.push('/stack-demo/second')}
        >
          두 번째 화면으로 이동
        </Button>

        <Button
          size="$4"
          theme="gray"
          icon={<Home size="$1" />}
          onPress={() => router.back()}
        >
          뒤로 가기
        </Button>
      </YStack>
    </YStack>
  )
}
