import { NativeModule, requireNativeModule } from 'expo';

import { ExpoFsCalendarModuleEvents } from './ExpoFsCalendar.types';

declare class ExpoFsCalendarModule extends NativeModule<ExpoFsCalendarModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoFsCalendarModule>('ExpoFsCalendar');
