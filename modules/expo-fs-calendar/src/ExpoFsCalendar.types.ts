import { ViewProps } from 'react-native';

export type SelectedDate = {
  date: string;  // Now required (no ?), matching the native emission
};

export interface ExpoFSCalendarViewProps extends ViewProps {
  ref?: React.Ref<any>;
  selectedDate?: string;  // This prop is optional, as before
  onDateSelected?: (event: ExpoFSCalendarEvent) => void;  // Handler now matches exactly
  onMonthChanged?: (event: ExpoFSCalendarMonthEvent) => void;
}

export interface ExpoFSCalendarEvent {
  nativeEvent: {
    date: string;
  };
}

export interface ExpoFSCalendarMonthEvent {
  nativeEvent: {
    month: string;
  };
}

export interface FSCalendarRef {
  selectDate: (date: string) => void;
  setCurrentPage: (date: string) => void;
  addEvent: (date: string) => void;
  removeEvent: (date: string) => void;
}