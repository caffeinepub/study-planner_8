import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface TimetableEntry {
    period: TimePeriod;
    dayOfWeek: string;
    activity: string;
}
export type Time = bigint;
export interface TimePeriod {
    startTime: string;
    endTime: string;
}
export interface Homework {
    id: bigint;
    description: string;
    isDone: boolean;
}
export interface ActivityLog {
    description: string;
    timestamp: Time;
}
export interface backendInterface {
    addActivityLog(description: string): Promise<void>;
    addSchoolHomework(description: string): Promise<void>;
    addTimetableEntry(activity: string, dayOfWeek: string, startTime: string, endTime: string): Promise<void>;
    addTuitionHomework(description: string): Promise<void>;
    deleteTimetableEntry(activity: string, dayOfWeek: string): Promise<void>;
    getActivityLogs(): Promise<Array<ActivityLog>>;
    getSchoolHomework(): Promise<Array<Homework>>;
    getTimetable(): Promise<Array<TimetableEntry>>;
    getTuitionHomework(): Promise<Array<Homework>>;
    markSchoolHomeworkAsDone(hwid: bigint): Promise<void>;
    markTuitionHomeworkAsDone(hwid: bigint): Promise<void>;
}
