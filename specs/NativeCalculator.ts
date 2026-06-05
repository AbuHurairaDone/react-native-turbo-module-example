import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  // async turbo module
  add(a: number, b: number): Promise<number>;
  // sync turbo module
  sub(a: number, b:number): number;
}

export default TurboModuleRegistry.getEnforcing<Spec>('Calculator');