import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoFSCalendarViewProps } from './ExpoFsCalendar.types';

const NativeView: React.ComponentType<ExpoFSCalendarViewProps> =
  requireNativeView('ExpoFsCalendar');

export default function ExpoFsCalendarView(props: ExpoFSCalendarViewProps) {
  return <NativeView {...props} />;
}
