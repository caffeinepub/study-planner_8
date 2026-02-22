import Map "mo:core/Map";
import List "mo:core/List";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";

actor {
  // Types
  type TimePeriod = {
    startTime : Text;
    endTime : Text;
  };

  type TimetableEntry = {
    activity : Text;
    dayOfWeek : Text;
    period : TimePeriod;
  };

  public type Homework = {
    id : Nat;
    description : Text;
    isDone : Bool;
  };

  public type ActivityLog = {
    description : Text;
    timestamp : Time.Time;
  };

  // Storage
  let timetableEntries = Map.empty<Principal, List.List<TimetableEntry>>();
  let schoolHomeworkEntries = Map.empty<Principal, List.List<Homework>>();
  let tuitionHomeworkEntries = Map.empty<Principal, List.List<Homework>>();
  let activityLogs = Map.empty<Principal, List.List<ActivityLog>>();
  var nextHomeworkId = 0;

  // Timetable Functions
  public shared ({ caller }) func addTimetableEntry(activity : Text, dayOfWeek : Text, startTime : Text, endTime : Text) : async () {
    let entry : TimetableEntry = {
      activity;
      dayOfWeek;
      period = { startTime; endTime };
    };
    let entries = switch (timetableEntries.get(caller)) {
      case (null) { List.empty<TimetableEntry>() };
      case (?existingEntries) { existingEntries };
    };
    entries.add(entry);
    timetableEntries.add(caller, entries);
  };

  public query ({ caller }) func getTimetable() : async [TimetableEntry] {
    switch (timetableEntries.get(caller)) {
      case (null) { [] };
      case (?entries) { entries.toArray() };
    };
  };

  public shared ({ caller }) func deleteTimetableEntry(activity : Text, dayOfWeek : Text) : async () {
    let entries = switch (timetableEntries.get(caller)) {
      case (null) { List.empty<TimetableEntry>() };
      case (?existingEntries) { existingEntries };
    };
    let filteredEntries = entries.filter(
      func(entry) {
        not (Text.equal(entry.activity, activity) and Text.equal(entry.dayOfWeek, dayOfWeek))
      }
    );
    timetableEntries.add(caller, filteredEntries);
  };

  // School Homework Functions
  public shared ({ caller }) func addSchoolHomework(description : Text) : async () {
    let homework : Homework = {
      id = nextHomeworkId;
      description;
      isDone = false;
    };
    nextHomeworkId += 1;
    let entries = switch (schoolHomeworkEntries.get(caller)) {
      case (null) { List.empty<Homework>() };
      case (?existingEntries) { existingEntries };
    };
    entries.add(homework);
    schoolHomeworkEntries.add(caller, entries);
  };

  public query ({ caller }) func getSchoolHomework() : async [Homework] {
    switch (schoolHomeworkEntries.get(caller)) {
      case (null) { [] };
      case (?entries) { entries.toArray() };
    };
  };

  public shared ({ caller }) func markSchoolHomeworkAsDone(hwid : Nat) : async () {
    let entries = switch (schoolHomeworkEntries.get(caller)) {
      case (null) { List.empty<Homework>() };
      case (?existingEntries) { existingEntries };
    };
    var found = false;
    let updatedEntries = entries.map<Homework, Homework>(
      func(entry) {
        if (entry.id == hwid) {
          found := true;
          { id = entry.id; description = entry.description; isDone = true };
        } else {
          entry;
        };
      }
    );
    if (not found) { Runtime.trap("Homework not found") };
    schoolHomeworkEntries.add(caller, updatedEntries);
  };

  // Tuition Homework Functions
  public shared ({ caller }) func addTuitionHomework(description : Text) : async () {
    let homework : Homework = {
      id = nextHomeworkId;
      description;
      isDone = false;
    };
    nextHomeworkId += 1;
    let entries = switch (tuitionHomeworkEntries.get(caller)) {
      case (null) { List.empty<Homework>() };
      case (?existingEntries) { existingEntries };
    };
    entries.add(homework);
    tuitionHomeworkEntries.add(caller, entries);
  };

  public query ({ caller }) func getTuitionHomework() : async [Homework] {
    switch (tuitionHomeworkEntries.get(caller)) {
      case (null) { [] };
      case (?entries) { entries.toArray() };
    };
  };

  public shared ({ caller }) func markTuitionHomeworkAsDone(hwid : Nat) : async () {
    let entries = switch (tuitionHomeworkEntries.get(caller)) {
      case (null) { List.empty<Homework>() };
      case (?existingEntries) { existingEntries };
    };
    var found = false;
    let updatedEntries = entries.map<Homework, Homework>(
      func(entry) {
        if (entry.id == hwid) {
          found := true;
          { id = entry.id; description = entry.description; isDone = true };
        } else {
          entry;
        };
      }
    );
    if (not found) { Runtime.trap("Homework not found") };
    tuitionHomeworkEntries.add(caller, updatedEntries);
  };

  // Activity Log Functions
  public shared ({ caller }) func addActivityLog(description : Text) : async () {
    let log : ActivityLog = {
      description;
      timestamp = Time.now();
    };
    let entries = switch (activityLogs.get(caller)) {
      case (null) { List.empty<ActivityLog>() };
      case (?existingEntries) { existingEntries };
    };
    entries.add(log);
    activityLogs.add(caller, entries);
  };

  public query ({ caller }) func getActivityLogs() : async [ActivityLog] {
    switch (activityLogs.get(caller)) {
      case (null) { [] };
      case (?entries) { entries.toArray() };
    };
  };
};
