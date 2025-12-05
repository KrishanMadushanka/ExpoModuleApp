import ExpoModulesCore
import FSCalendar

class ExpoFSCalendarView: ExpoView, FSCalendarDelegate, FSCalendarDataSource {
    private let calendar = FSCalendar(frame: .zero)
    
    let onDateSelected = EventDispatcher()
    let onMonthChanged = EventDispatcher()
    private var eventDates: Set<Date> = []
    
    required init(appContext: AppContext? = nil) {
        super.init(appContext: appContext)
        addSubview(calendar)
        
        // Configure calendar appearance
        calendar.delegate = self
        calendar.dataSource = self
        calendar.appearance.headerMinimumDissolvedAlpha = 0.0
        calendar.appearance.todayColor = .darkGray
    }
    
    override func layoutSubviews() {
        super.layoutSubviews()
        calendar.frame = bounds
    }
    
    // Prop: Set selected date
    func setSelectedDate(_ dateString: String?) {
        guard let dateString else { return }
        
        let formatter = ISO8601DateFormatter()
        
        formatter.formatOptions = [.withFullDate]
        if let date = formatter.date(from: dateString) {
            calendar.select(date, scrollToDate: true)
            return
        }
    }
    
    // add event for today
    func addEvent(date: String){
        let formatter = ISO8601DateFormatter()
        formatter.formatOptions = [.withFullDate]
        
        if let date = formatter.date(from: date) {
            let startOfDay = Calendar.current.startOfDay(for: date)
            eventDates.insert(startOfDay)
            calendar.reloadData()
        }
    }
    
    //move to current month
    func setCurrentPage(date: String){
        let formatter = ISO8601DateFormatter()
        formatter.formatOptions = [.withFullDate]
        
        if let date = formatter.date(from: date) {
            calendar.setCurrentPage(date, animated: true)
        }
        
    }
    
    // Event: Called when a date is selected – emit directly
    func calendar(_ calendar: FSCalendar, didSelect date: Date, at monthPosition: FSCalendarMonthPosition) {
        let formatter = ISO8601DateFormatter()
        formatter.timeZone = TimeZone.current
        formatter.formatOptions = [.withFullDate]
        
        let dateString = formatter.string(from: date)
        onDateSelected(["date": dateString])  // Emit payload
    }
    
    // Event: Called when the month changes
    func calendarCurrentPageDidChange(_ calendar: FSCalendar) {
        let formatter = ISO8601DateFormatter()
        formatter.timeZone = TimeZone.current
        formatter.formatOptions = [.withFullDate]
        
        let currentPage = calendar.currentPage
        let dateString = formatter.string(from: currentPage)
        
        onMonthChanged(["month": dateString])
    }
    
    
    // DataSource: Optional, for custom content (e.g., dots for events)
    func calendar(_ calendar: FSCalendar, numberOfEventsFor date: Date) -> Int {
        let startOfDay = Calendar.current.startOfDay(for: date)
        return eventDates.contains(startOfDay) ? 1 : 0
    }
}
