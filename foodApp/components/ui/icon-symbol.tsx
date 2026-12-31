
// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import type { SFSymbol, SymbolWeight } from 'expo-symbols';
import type { ComponentProps } from 'react';
import type {
  OpaqueColorValue,
  StyleProp,
  TextStyle,
} from 'react-native';

type IconMapping = Partial<
    Record<
        SFSymbol,
        ComponentProps<typeof MaterialIcons>['name']
    >
>;

/**
 * Add your SF Symbols to Material Icons mappings here.
 *
 * Material Icons:
 * https://icons.expo.fyi
 *
 * SF Symbols:
 * https://developer.apple.com/sf-symbols/
 */
const MAPPING = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'clock.fill': 'history',
  'person.crop.circle.fill': 'account-circle',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
} as const satisfies IconMapping;

type IconSymbolName = keyof typeof MAPPING;

/**
 * An icon component that uses native SF Symbols on iOS,
 * and Material Icons on Android and web.
 */
export function IconSymbol({
                             name,
                             size = 24,
                             color,
                             style,
                             weight,
                           }: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return (
      <MaterialIcons
          color={color}
          size={size}
          name={MAPPING[name]}
          style={style}
      />
  );
}
