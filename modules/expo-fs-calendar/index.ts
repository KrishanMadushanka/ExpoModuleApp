// Reexport the native module. On web, it will be resolved to ExpoFsCalendarModule.web.ts
// and on native platforms to ExpoFsCalendarModule.ts
export { default } from './src/ExpoFsCalendarModule';
export { default as ExpoFsCalendarView } from './src/ExpoFsCalendarView';
export * from  './src/ExpoFsCalendar.types';
