import { useState } from 'react'
import { View, Text, Pressable } from 'react-native'

export default function TaskCard() {
  const [done, setDone] = useState(false)

  return (
    <View className="w-full max-w-sm self-center rounded-2xl
                     border border-gray-200 p-5">
      <Text className="self-start rounded bg-blue-100 px-2 py-1
                       text-sm text-blue-800">
        POS
      </Text>
      <Text className="mt-3 text-xl font-semibold">
        Finish Technical Paper
      </Text>
      <Text className="text-sm text-slate-600">Due 31 December 2026</Text>

      <Pressable
        accessibilityRole="button"
        onPress={() => setDone(!done)}
        className="mt-4 rounded-full bg-blue-700 py-2 active:bg-blue-800">
        <Text className="text-center text-white">
          {done ? 'Reopen task' : 'Mark as done'}
        </Text>
      </Pressable>
    </View>
  )
}
