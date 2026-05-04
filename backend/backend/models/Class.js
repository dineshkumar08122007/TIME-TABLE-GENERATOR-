export default class SchoolClass {
  constructor({ id, name, section, subjects = [] }) {
    this.id = id;
    this.name = name;
    this.section = section;
    this.subjects = subjects;
  }
}
