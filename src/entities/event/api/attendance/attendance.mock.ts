import { type EventAttendanceItemDto, EventAttendanceItemType } from "./attendance.dto";

export const MOCK_ATTENDANCE_ITEMS: EventAttendanceItemDto[] = [
  { day: 1, type: EventAttendanceItemType.DAILY, objectId: 1001, objectAmount: 1, sortOrder: 1 },
  { day: 1, type: EventAttendanceItemType.DAILY, objectId: 1002, objectAmount: 2, sortOrder: 2 },
  { day: 2, type: EventAttendanceItemType.DAILY, objectId: 1003, objectAmount: 1, sortOrder: 1 },
  { day: 2, type: EventAttendanceItemType.ACC, objectId: 2001, objectAmount: 5, sortOrder: 1 },
  { day: 3, type: EventAttendanceItemType.DAILY, objectId: 1004, objectAmount: 1, sortOrder: 1 },
  { day: 3, type: EventAttendanceItemType.DAILY, objectId: 1005, objectAmount: 3, sortOrder: 2 },
  { day: 3, type: EventAttendanceItemType.ACC, objectId: 2002, objectAmount: 10, sortOrder: 1 },
  { day: 7, type: EventAttendanceItemType.ACC, objectId: 3001, objectAmount: 1, sortOrder: 1 },
];
