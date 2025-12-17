import { Link } from "react-router-dom";
import { useCourse } from "../context/CourseContext";

export default function DashboardPage() {
  const { getEnrolledCoursesData, getCourseProgress, unenrollCourse } =
    useCourse();
  const enrolledCourses = getEnrolledCoursesData();

  const totalCourses = enrolledCourses.length;
  const completedCourses = enrolledCourses.filter(
    (c) => getCourseProgress(c.id) === 100
  ).length;
  const inProgressCourses = totalCourses - completedCourses;
  const averageProgress =
    totalCourses > 0
      ? Math.round(
          enrolledCourses.reduce((acc, c) => acc + getCourseProgress(c.id), 0) /
            totalCourses
        )
      : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <span className="text-sm font-bold text-indigo-600 uppercase tracking-wider">
            Dashboard
          </span>
          <h1 className="mt-2 text-3xl lg:text-4xl font-extrabold text-gray-900">
            My Learning
          </h1>
          <p className="mt-3 text-lg text-gray-600">
            Track your progress and continue learning
          </p>
        </div>

        {enrolledCourses.length > 0 ? (
          <>
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-6 mb-10">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Enrolled Courses
                    </p>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2">
                      {totalCourses}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-indigo-100 to-indigo-50 rounded-2xl flex items-center justify-center">
                    <svg
                      className="w-7 h-7 text-indigo-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      In Progress
                    </p>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2">
                      {inProgressCourses}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl flex items-center justify-center">
                    <svg
                      className="w-7 h-7 text-amber-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Completed
                    </p>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2">
                      {completedCourses}
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center">
                    <svg
                      className="w-7 h-7 text-emerald-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      Avg. Progress
                    </p>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2">
                      {averageProgress}%
                    </p>
                  </div>
                  <div className="w-14 h-14 bg-gradient-to-br from-violet-100 to-violet-50 rounded-2xl flex items-center justify-center">
                    <svg
                      className="w-7 h-7 text-violet-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Course List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">
                  Your Courses
                </h2>
              </div>

              <div className="divide-y divide-gray-100">
                {enrolledCourses.map((course) => {
                  const progress = getCourseProgress(course.id);
                  return (
                    <div
                      key={course.id}
                      className="p-6 hover:bg-gray-50/50 transition-colors"
                    >
                      <div className="flex items-start gap-6">
                        <Link
                          to={`/course/${course.id}`}
                          className="flex-shrink-0"
                        >
                          <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-44 h-28 object-cover rounded-xl shadow-sm"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <Link
                                to={`/course/${course.id}`}
                                className="text-lg font-bold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1"
                              >
                                {course.title}
                              </Link>
                              <p className="text-sm text-gray-500 mt-1">
                                by {course.instructor}
                              </p>
                            </div>
                            <button
                              onClick={() => unenrollCourse(course.id)}
                              className="text-sm text-gray-400 hover:text-red-500 transition-colors flex-shrink-0 ml-4"
                            >
                              Unenroll
                            </button>
                          </div>

                          <div className="mt-4">
                            <div className="flex items-center justify-between text-sm mb-2">
                              <span
                                className={`font-medium ${
                                  progress === 100
                                    ? "text-emerald-600"
                                    : "text-gray-700"
                                }`}
                              >
                                {progress === 100
                                  ? "Completed!"
                                  : `${progress}% complete`}
                              </span>
                              <span className="text-gray-400">
                                {course.lessons.length} lessons
                              </span>
                            </div>
                            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                              <div
                                className={`h-2.5 rounded-full transition-all duration-500 ${
                                  progress === 100
                                    ? "bg-emerald-500"
                                    : "bg-gradient-to-r from-indigo-500 to-indigo-600"
                                }`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                          </div>

                          <div className="mt-5 flex gap-3">
                            <Link
                              to={`/lesson/${course.id}/1`}
                              className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm"
                            >
                              {progress > 0 ? "Continue" : "Start Learning"}
                            </Link>
                            <Link
                              to={`/course/${course.id}`}
                              className="px-5 py-2.5 border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:bg-gray-50 transition-colors"
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        ) : (
          /* Empty State */
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
            <div className="w-24 h-24 mx-auto mb-8 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl flex items-center justify-center">
              <svg
                className="w-12 h-12 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              No courses yet
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
              Start your learning journey by enrolling in one of our amazing
              courses.
            </p>
            <Link
              to="/courses"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white font-bold rounded-xl hover:from-indigo-700 hover:to-indigo-800 transition-all shadow-lg shadow-indigo-200"
            >
              Browse Courses
              <svg
                className="w-5 h-5 ml-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7l5 5m0 0l-5 5m5-5H6"
                />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
