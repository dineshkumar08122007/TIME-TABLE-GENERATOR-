export default class Teacher {
  constructor({ id, name, subjects = [], availability = [] }) {
    this.id = id;
    this.name = name;
    this.subjects = subjects;
    this.availability = availability;
  }
}
