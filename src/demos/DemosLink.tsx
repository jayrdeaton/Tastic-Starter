import { Button } from '@rific/feedback-press'
import { router } from 'expo-router'

/** Home's way to the package demos */
export function DemosLink() {
  return (
    <Button mode='text' compact icon='puzzle-outline' onPress={() => router.push('/demos')}>
      Package Demos
    </Button>
  )
}
