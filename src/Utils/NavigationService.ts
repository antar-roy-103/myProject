import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from '../Interface/navigation';



export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function navigate<RouteName extends keyof RootStackParamList>(
  ...args: undefined extends RootStackParamList[RouteName]
    ? [screen: RouteName] | [screen: RouteName, params: RootStackParamList[RouteName]]
    : [screen: RouteName, params: RootStackParamList[RouteName]]
) {
  if (navigationRef.isReady()) {
    // @ts-expect-error TS can't narrow correctly, but at runtime it's safe
    navigationRef.navigate(...args);
  }
}