const DEFAULT_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const DEFAULT_PERIODS = 6;

export function generateTimetable({ schoolClass, subjects, teachers, days = DEFAULT_DAYS, periodsPerDay = DEFAULT_PERIODS }) {
  const timetable = [];
  const remaining = new Map();
  const teacherLoad = new Map();

  subjects.forEach((subject) => {
    remaining.set(subject.id, subject.weeklyPeriods);
  });

  for (const day of days) {
    for (let period = 1; period <= periodsPerDay; period += 1) {
      const slotKey = `${day}-${period}`;
      const usedTeachersToday = new Set(
        timetable.filter((entry) => entry.day === day).map((entry) => entry.teacherId)
      );

      const candidates = subjects
        .filter((subject) => (remaining.get(subject.id) || 0) > 0)
        .map((subject) => {
          const teacher = teachers.find((item) => item.id === subject.teacherId);
          const count = teacherLoad.get(subject.teacherId) || 0;
          const available = teacher?.availability?.length
            ? teacher.availability.includes(slotKey)
            : true;

          return { subject, teacher, count, available };
        })
        .filter((item) => item.teacher && item.available && !usedTeachersToday.has(item.teacher.id))
        .sort((a, b) => {
          const leftRemaining = remaining.get(b.subject.id) - remaining.get(a.subject.id);
          if (leftRemaining !== 0) {
            return leftRemaining;
          }
          return a.count - b.count;
        });

      const chosen = candidates[0];

      if (!chosen) {
        timetable.push({
          day,
          period,
          subjectId: null,
          subjectName: "Free",
          teacherId: null,
          teacherName: "-",
          classId: schoolClass.id
        });
        continue;
      }

      remaining.set(chosen.subject.id, remaining.get(chosen.subject.id) - 1);
      teacherLoad.set(chosen.teacher.id, (teacherLoad.get(chosen.teacher.id) || 0) + 1);

      timetable.push({
        day,
        period,
        subjectId: chosen.subject.id,
        subjectName: chosen.subject.name,
        teacherId: chosen.teacher.id,
        teacherName: chosen.teacher.name,
        classId: schoolClass.id
      });
    }
  }

  return {
    classId: schoolClass.id,
    className: `${schoolClass.name} ${schoolClass.section}`,
    days,
    periodsPerDay,
    slots: timetable
  };
}
