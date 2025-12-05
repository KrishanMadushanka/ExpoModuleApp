import ExpoModulesCore

public class ExpoFsCalendarModule: Module {
    public func definition() -> ModuleDefinition {
        Name("ExpoFsCalendar")
        
        View(ExpoFSCalendarView.self) {
            // Prop: selectedDate (ISO string)
            Prop("selectedDate") { (view: ExpoFSCalendarView, prop: String?) in
                view.setSelectedDate(prop)
            }
            
            // Event: onDateSelected (no closure needed – dispatcher is a view property)
            Events("onDateSelected")
            Events("onMonthChanged")
            
            AsyncFunction("addEvent") { (view: ExpoFSCalendarView, dateString: String) in
                view.addEvent(date: dateString)
            }
            
            AsyncFunction("setCurrentPage") { (view: ExpoFSCalendarView, dateString: String) in
                view.setCurrentPage(date: dateString)
            }
            
        }
    }
}
