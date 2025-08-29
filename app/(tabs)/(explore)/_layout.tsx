import { Stack } from 'expo-router';

export default function TabTwoScreen() {
  return (
    <Stack>
        <Stack.Screen name="index" options={{ title: 'Explore' }} />
        <Stack.Screen name="nested" options={{ 
          title: 'Nested',                
          
          presentation: 'formSheet',
          gestureDirection: 'vertical',
          animation: 'slide_from_bottom',
          sheetGrabberVisible: true,
          sheetInitialDetentIndex: 0,

          sheetAllowedDetents: "fitToContents",

 }} />
    </Stack>
  );
}

