function attendanceTracker() {
    let attendanceCount = 0; // Private variable

    return {
        markAttendance: function() {
            attendanceCount++;
            console.log("Attendance Marked.");
        },

        displayAttendance: function() {
            console.log("Total Attended Classes:", attendanceCount);
        }
    };
}

const student = attendanceTracker();

student.markAttendance();
student.markAttendance();
student.markAttendance();
student.displayAttendance();