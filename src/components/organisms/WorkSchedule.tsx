import React, { useState } from "react";
import { Upload, Calendar, Clock, User } from "lucide-react";

const EXAMPLE = `{
  "weekOf": "2024-03-18",
  "employees": [
    {
      "id": 1,
      "name": "Your Name",
      "position": "Your Position",
      "schedule": {
      "Monday": { "start": "09:00", "end": "17:00", "break": "12:00-13:00", "notes": "Optional note" },
      "Tuesday": { "start": "09:00", "end": "17:00", "break": "12:00-13:00" },
      "Wednesday": null,
      "Thursday": { "start": "09:00", "end": "17:00", "break": "12:00-13:00" },
      "Friday": { "start": "09:00", "end": "17:00", "break": "12:00-13:00" },
      "Saturday": null,
      "Sunday": null
    }
  ]
}`;

const MOCK = {
  weekOf: "2024-03-18",
  employees: [
    {
      id: 1,
      name: "My Work Schedule",
      position: "Personal Schedule",
      schedule: {
        Monday: {
          start: "09:00",
          end: "17:00",
          break: "12:00-13:00",
          notes: "Regular workday",
        },
        Tuesday: { start: "09:00", end: "17:00", break: "12:00-13:00" },
        Wednesday: { start: "09:00", end: "17:00", break: "12:00-13:00" },
        Thursday: { start: "09:00", end: "17:00", break: "12:00-13:00" },
        Friday: {
          start: "09:00",
          end: "15:00",
          break: "12:00-13:00",
          notes: "Early Friday finish",
        },
        Saturday: null,
        Sunday: null,
      },
    },
  ],
};

export function WorkSchedule() {
  const [scheduleData, setScheduleData] = useState(null);
  const [error, setError] = useState("");
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.type !== "application/json") {
      setError("Please upload a JSON file");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData = JSON.parse(e.target.result);
        setScheduleData(jsonData);
        setError("");
      } catch (err) {
        setError("Invalid JSON file format");
      }
    };
    reader.readAsText(file);
  };

  const loadSampleData = () => {
    setScheduleData(MOCK);
    setError("");
  };

  const formatTime = (time) => {
    if (!time) return "";
    const [hours, minutes] = time.split(":");
    const hour12 =
      parseInt(hours) > 12 ? parseInt(hours) - 12 : parseInt(hours);
    const ampm = parseInt(hours) >= 12 ? "PM" : "AM";
    return `${hour12 === 0 ? 12 : hour12}:${minutes} ${ampm}`;
  };

  const calculateHours = (start, end) => {
    if (!start || !end) return 0;
    const startTime = new Date(`2000-01-01T${start}:00`);
    const endTime = new Date(`2000-01-01T${end}:00`);
    return (endTime - startTime) / (1000 * 60 * 60);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const daysOfWeek = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const data = scheduleData || MOCK;
  const employee = data.employees[0]; // Get the single employee

  // Calculate total weekly hours
  const totalWeeklyHours = daysOfWeek.reduce((total, day) => {
    const shift = employee.schedule[day];
    return total + (shift ? calculateHours(shift.start, shift.end) : 0);
  }, 0);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-100 p-3 rounded-full">
                <User className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  {employee.name}
                </h1>
                <p className="text-gray-600">{employee.position}</p>
                <p className="text-sm text-gray-500">
                  Week of {formatDate(data.weekOf)}
                </p>
              </div>
            </div>

            <div className="text-right">
              <div className="text-3xl font-bold text-blue-600">
                {totalWeeklyHours}h
              </div>
              <div className="text-sm text-gray-600">Total Hours</div>
            </div>
          </div>

          <div className="flex space-x-3 mt-4">
            <button
              onClick={loadSampleData}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Clock className="w-4 h-4" />
              <span>Load Sample</span>
            </button>

            <label className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors cursor-pointer flex items-center space-x-2">
              <Upload className="w-4 h-4" />
              <span>Upload JSON</span>
              <input
                type="file"
                accept=".json"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
              {error}
            </div>
          )}
        </div>

        {/* Weekly Schedule Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
          {daysOfWeek.map((day) => {
            const shift = employee.schedule[day];
            const dayHours = shift ? calculateHours(shift.start, shift.end) : 0;

            return (
              <div
                key={day}
                className={`bg-white rounded-lg shadow-md p-4 ${shift ? "border-l-4 border-blue-500" : "border-l-4 border-gray-300"}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-gray-800">{day}</h3>
                  <Calendar className="w-4 h-4 text-gray-400" />
                </div>

                {shift ? (
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium">
                        {formatTime(shift.start)} - {formatTime(shift.end)}
                      </span>
                    </div>

                    {shift.break && (
                      <div className="text-xs text-gray-600 ml-6">
                        Break: {shift.break}
                      </div>
                    )}

                    <div className="flex items-center justify-between mt-3">
                      <span className="text-lg font-bold text-blue-600">
                        {dayHours}h
                      </span>
                      {shift.notes && (
                        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                          {shift.notes}
                        </span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <span className="text-gray-400 text-lg">Day Off</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Summary Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gray-800 text-white p-4">
            <h2 className="text-xl font-semibold flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Weekly Summary</span>
            </h2>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {totalWeeklyHours}
                </div>
                <div className="text-sm text-gray-600">Total Hours</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {daysOfWeek.filter((day) => employee.schedule[day]).length}
                </div>
                <div className="text-sm text-gray-600">Work Days</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {daysOfWeek.filter((day) => !employee.schedule[day]).length}
                </div>
                <div className="text-sm text-gray-600">Days Off</div>
              </div>

              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {totalWeeklyHours > 0
                    ? (
                        totalWeeklyHours /
                        daysOfWeek.filter((day) => employee.schedule[day])
                          .length
                      ).toFixed(1)
                    : 0}
                </div>
                <div className="text-sm text-gray-600">Avg Hours/Day</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
