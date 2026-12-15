// Minimal types for the React Native components used in this challenge.
// In the browser, Vite swaps 'react-native' for 'react-native-web'.
declare module 'react-native' {
  import type { ComponentType, ReactNode } from 'react';

  type Style = Record<string, unknown> | Array<Record<string, unknown> | false | null | undefined>;

  export const View: ComponentType<{ style?: Style; children?: ReactNode; testID?: string }>;
  export const Text: ComponentType<{ style?: Style; children?: ReactNode; testID?: string }>;
  export const ScrollView: ComponentType<{ style?: Style; contentContainerStyle?: Style; children?: ReactNode }>;
  export const Pressable: ComponentType<{
    onPress?: () => void;
    style?: Style;
    children?: ReactNode;
    disabled?: boolean;
    accessibilityRole?: 'button';
    testID?: string;
  }>;
  export const TextInput: ComponentType<{
    value?: string;
    onChangeText?: (text: string) => void;
    onSubmitEditing?: () => void;
    placeholder?: string;
    placeholderTextColor?: string;
    style?: Style;
    testID?: string;
  }>;
  export const StyleSheet: { create<T extends Record<string, Record<string, unknown>>>(styles: T): T };
}
