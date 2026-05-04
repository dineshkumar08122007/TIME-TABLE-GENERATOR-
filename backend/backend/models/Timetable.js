export default class Timetable {
  constructor({ id, classId, days, periodsPerDay, slots }) {
    this.id = id;
    this.classId = classId;
    this.days = days;
    this.periodsPerDay = periodsPerDay;
    this.slots = slots;
  }
}
